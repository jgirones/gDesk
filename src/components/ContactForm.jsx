import { useState } from 'react';
import { site } from '../site.js';

const empty = { name: '', company: '', email: '', phone: '', message: '', privacy: false, web: '' };

function check(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'required';
  if (!values.email.trim()) errors.email = 'required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'email';
  if (!values.message.trim()) errors.message = 'required';
  if (!values.privacy) errors.privacy = 'privacy';
  return errors;
}

export function ContactForm({ t, lang }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | sent | failed | rate

  const set = (name) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((v) => ({ ...v, [name]: undefined }));
  };

  async function submit(e) {
    e.preventDefault();
    const found = check(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setState('sending');
    try {
      const response = await fetch(site.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, lang }),
      });
      const reply = await response.json().catch(() => null);
      if (response.ok && reply && reply.ok) {
        setValues(empty);
        setState('sent');
      } else if (response.status === 422 && reply && reply.errors) {
        setErrors(reply.errors);
        setState('idle');
      } else {
        setState(response.status === 429 ? 'rate' : 'failed');
      }
    } catch {
      setState('failed');
    }
  }

  const field = (name, label, { type = 'text', optional = false, autoComplete, max } = {}) => (
    <div className="field">
      <label htmlFor={`c-${name}`}>{label}{optional && <span> ({t.optional})</span>}</label>
      <input id={`c-${name}`} name={name} type={type} autoComplete={autoComplete} maxLength={max}
        value={values[name]} onChange={set(name)} aria-invalid={errors[name] ? 'true' : undefined}
        aria-describedby={errors[name] ? `e-${name}` : undefined} />
      {errors[name] && <p className="error" id={`e-${name}`}>{t.errors[errors[name]] || t.errors.required}</p>}
    </div>
  );

  return (
    <form className="form reveal" onSubmit={submit} noValidate>
      <div className="form-row">
        {field('name', t.name, { autoComplete: 'name', max: 120 })}
        {field('company', t.company, { optional: true, autoComplete: 'organization', max: 120 })}
      </div>
      <div className="form-row">
        {field('email', t.email, { type: 'email', autoComplete: 'email', max: 255 })}
        {field('phone', t.phone, { type: 'tel', optional: true, autoComplete: 'tel', max: 40 })}
      </div>
      <div className="field">
        <label htmlFor="c-message">{t.message}</label>
        <textarea id="c-message" name="message" rows="5" maxLength="4000" value={values.message} onChange={set('message')}
          aria-invalid={errors.message ? 'true' : undefined} aria-describedby={errors.message ? 'e-message' : undefined} />
        {errors.message && <p className="error" id="e-message">{t.errors[errors.message] || t.errors.required}</p>}
      </div>
      {/* Left empty by people; filled in by programs that fill in every field. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-web">Web</label>
        <input id="c-web" name="web" type="text" tabIndex="-1" autoComplete="off" value={values.web} onChange={set('web')} />
      </div>
      <label className="consent">
        <input type="checkbox" name="privacy" checked={values.privacy} onChange={set('privacy')}
          aria-invalid={errors.privacy ? 'true' : undefined} />
        <span>{t.privacy}</span>
      </label>
      {errors.privacy && <p className="error">{t.errors.privacy}</p>}
      <button className="btn btn-primary btn-lg" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? t.sending : t.submit}
      </button>
      <p className={`form-status${state === 'sent' ? ' ok' : ''}`} role="status" aria-live="polite">
        {state === 'sent' && t.success}
        {state === 'failed' && t.errors.send}
        {state === 'rate' && t.errors.rate}
      </p>
    </form>
  );
}
