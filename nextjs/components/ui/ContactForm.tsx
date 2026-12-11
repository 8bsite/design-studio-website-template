'use client';

import { useState, type FormEvent } from 'react';

const SUCCESS = 'Thank you. We will reply within two working days.';
const ERROR = 'Please add your name, a valid email and a few words about the project.';

/**
 * The contact form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const ok = form.checkValidity();
    setStatus(ok ? SUCCESS : ERROR);
    if (ok) form.reset();
    else form.querySelector<HTMLElement>(':invalid')?.focus();
  };
  return (
    <form data-8b-placeholder="form" className="contact__form m-surface" noValidate onSubmit={submit}>
      <div className="contact__pair">
        <label className="m-text-6">Your name<input className="m-field" name="name" type="text" autoComplete="name" required /></label>
        {" "}
        <label className="m-text-6">Email<input className="m-field" name="email" type="email" autoComplete="email" required /></label>
      </div>
      <div className="contact__pair">
        <label className="m-text-6">Company<input className="m-field" name="company" type="text" autoComplete="organization" /></label>
        {" "}
        <label className="m-text-6">What can we help with?<select className="m-field" name="topic"><option>A new brand</option><option>A product or app</option><option>A campaign</option><option>Something else</option></select></label>
      </div>
      {" "}
      <label className="m-text-6">A few words about the project<textarea className="m-field" name="message" rows={3} required /></label>
      {" "}
      <div className="contact__actions">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send message</span>
        </button>
        {" "}
        <p className="m-text contact__status" role="status" aria-live="polite" data-success={SUCCESS} data-error={ERROR}>{status}</p>
      </div>
    </form>
  );
}
