// Contact form and the free audit form (/dorean-audit/): client-side validation, then POST to
// SITE.formEndpoint (build-time `action`). Without an endpoint the markup's action is a mailto: URL
// (so the form still works without JS); here the visitor's email app opens with the message
// pre-filled, so no lead is lost. The audit form also carries hidden page/UTM fields, its own mail
// subject (data-subject) and, on a confirmed submission, the GA4 / Pixel lead events (data-lead).
// Errors: each invalid field gets an inline message (aria-describedby, text from the form's
// data-err-* attributes) and stays red until it is valid; the status line under the button sums up
// and clears itself once everything is fixed. The helpers (statusLine, marker, showProblem) are
// shared with the creators form (creators-form.js).
// Status line under the button: `say(text, ok)` and `clearStatus()` (clears an error summary).
export function statusLine(form) {
  const status = form.querySelector('.form__status');
  const say = (msg, ok) => {
    status.textContent = msg;
    status.className = `form__status ${ok ? 'is-ok' : 'is-err'}`;
  };
  const clearStatus = () => {
    if (!status.classList.contains('is-err')) return;
    status.textContent = '';
    status.className = 'form__status';
  };
  return { say, clearStatus };
}

// Inline field errors. `message(kind)` reads the form's data-err-<kind>; `mark(el, kind, text)`
// flags a control (or a whole fieldset: chip groups, the channel block of the creators form) with
// `.is-invalid` on its .field / .check wrapper and a `.field__err` message (aria-describedby), or
// clears it when `kind` is empty. Shared by form.js and creators-form.js.
export function marker(form) {
  const message = (kind) => form.dataset[`err${kind[0].toUpperCase()}${kind.slice(1)}`] || form.dataset.errRequired || '';
  const mark = (el, kind, text = kind ? message(kind) : '') => {
    const wrap = el.closest('.field, .check');
    if (!wrap) return;
    const group = el.tagName === 'FIELDSET';
    const id = `${el.name || el.id || 'field'}-err`;
    let err = wrap.querySelector(':scope > .field__err');
    wrap.classList.toggle('is-invalid', !!kind);
    if (kind) {
      if (!group) el.setAttribute('aria-invalid', 'true');
      if (!err) {
        err = document.createElement('span');
        err.className = 'field__err';
        err.id = id;
        wrap.append(err);
      }
      err.textContent = text;
      const ids = new Set((el.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
      ids.add(id);
      el.setAttribute('aria-describedby', [...ids].join(' '));
    } else {
      el.removeAttribute('aria-invalid');
      err?.remove();
      const ids = (el.getAttribute('aria-describedby') || '').split(' ').filter((x) => x && x !== id);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    }
  };
  return { mark, message };
}

// Brings the first problem into view, with room above it for the label (the header is fixed).
export function showProblem(first) {
  const target = first.closest('.field, .check') ?? first;
  const top = target.getBoundingClientRect().top;
  const header = document.querySelector('[data-header]')?.offsetHeight ?? 72;
  if (top < header + 16 || top > innerHeight * 0.7) {
    window.scrollTo({ top: Math.max(0, scrollY + top - header - 32), behavior: 'auto' });
  }
}

// Hidden tracking fields (the free audit form): the page path, and the visit's UTM parameters
// ([data-utm]). They are read from the address the visitor landed on and kept for the session,
// so a visitor who arrives from the Instagram link, reads another page and comes back still
// carries them.
const UTM_KEY = 'grow-utm';
function fillTracking(form) {
  const page = form.querySelector('input[type="hidden"][name="page"]');
  if (page) page.value = location.pathname;
  const fields = [...form.querySelectorAll('input[data-utm]')];
  if (!fields.length) return;
  const params = new URLSearchParams(location.search);
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}'); } catch {}
  const fresh = Object.fromEntries(fields.map((f) => [f.name, params.get(f.name) || '']).filter(([, v]) => v));
  if (Object.keys(fresh).length) {
    saved = fresh;
    try { sessionStorage.setItem(UTM_KEY, JSON.stringify(saved)); } catch {}
  }
  for (const f of fields) f.value = saved[f.name] || '';
}

// A confirmed submission of a form with data-lead: GA4 generate_lead and Meta Pixel Lead, each
// only if it is loaded (GA4 after the visitor allows statistics cookies; the Pixel is not
// installed on this site today). Sent only when the endpoint confirms the request, never for
// the email-app fallback, where nothing is known to have been sent.
function trackLead(form, data) {
  const params = { form_id: form.dataset.lead };
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign']) if (data.get(k)) params[k] = data.get(k);
  try { window.gtag?.('event', 'generate_lead', params); } catch {}
  try { window.fbq?.('track', 'Lead', { content_name: form.dataset.lead }); } catch {}
}

// Mail body for the email-app fallback. Forms whose controls carry data-label (the audit form)
// list every labelled field, hidden ones included; the contact form keeps its own layout.
function mailBody(form, data) {
  const labelled = [...form.querySelectorAll('[data-label]')];
  if (labelled.length) {
    return labelled.map((el) => `${el.dataset.label}: ${(data.get(el.name) || '').toString().trim() || '-'}`).join('\n');
  }
  const services = data.getAll('service').join(', ');
  return [
    `Όνομα: ${data.get('name')}`, `Τηλέφωνο: ${data.get('phone')}`, `Email: ${data.get('email')}`,
    `Υπηρεσία: ${services || '-'}`, '', data.get('message'),
  ].join('\n');
}

export function initForm(form) {
  if (!form) return;
  fillTracking(form);
  form.noValidate = true; // our own messages replace the browser's bubbles (set here, so no-JS keeps native checks)
  const { say, clearStatus } = statusLine(form);
  const { mark } = marker(form);

  const problem = (el) => {
    if (el.type === 'checkbox') return el.checked ? '' : 'consent';
    if (!el.value.trim()) return 'required';
    if (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value.trim())) return 'email';
    return '';
  };

  const required = () => [...form.querySelectorAll('[required]')];
  const validate = () => {
    let first = null;
    for (const el of required()) {
      const kind = problem(el);
      mark(el, kind);
      if (kind && !first) first = el;
    }
    return first;
  };

  // While correcting: a field that was flagged is re-checked as the visitor types, and the summary
  // goes away once nothing is flagged any more.
  const recheck = (e) => {
    const el = e.target;
    if (!(el instanceof HTMLElement) || !el.hasAttribute('required')) return;
    if (!el.closest('.is-invalid')) return;
    mark(el, problem(el));
    if (!form.querySelector('.is-invalid')) clearStatus();
  };
  form.addEventListener('input', recheck);
  form.addEventListener('change', recheck);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const first = validate();
    if (first) {
      say('Συμπληρώστε τα πεδία που λείπουν.', false);
      first.focus({ preventScroll: true });
      showProblem(first);
      return;
    }
    clearStatus();
    fillTracking(form);
    // Formspree's notification subject (_subject): the same "<stem> – <name>" as the mail fallback.
    const subj = form.querySelector('input[name="_subject"]');
    const name = form.elements.namedItem('name')?.value.trim();
    if (subj) subj.value = `${form.dataset.subject || 'Αίτημα προσφοράς'}${name ? ` – ${name}` : ''}`;
    const data = new FormData(form);
    if (data.get('_gotcha')) return;
    const action = form.getAttribute('action') || '';
    const endpoint = /^https?:|^\//.test(action) ? action : '';

    if (!endpoint) {
      const subject = `${form.dataset.subject || 'Αίτημα προσφοράς'} – ${data.get('name')}`;
      location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody(form, data))}`;
      // We can't know whether the email app opened, so don't claim the message was sent.
      say(`Ανοίγει το email σας με το μήνυμα έτοιμο. Αν δεν άνοιξε, γράψτε μας στο ${form.dataset.mailto} ή καλέστε στο 210 9713335.`, true);
      return;
    }

    form.classList.add('is-sending');
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      if (form.dataset.lead) trackLead(form, data);
      form.reset();
      fillTracking(form);
      say(form.dataset.success, true);
    } catch {
      say(form.dataset.error, false);
    } finally {
      form.classList.remove('is-sending');
    }
  });
}
