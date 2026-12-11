'use client';

import { useState, type FormEvent } from 'react';

const IDLE = 'No spam, one email a month, unsubscribe in one click.';
const SUCCESS = 'You are in. See you next month.';
const ERROR = 'Please enter a valid email address.';

/**
 * The newsletter form. It only checks the address and shows a line: nothing is sent anywhere yet.
 * To collect addresses, post the form data to your provider inside submit(), or remove the form.
 */
export default function NewsletterForm() {
  const [note, setNote] = useState(IDLE);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const ok = form.checkValidity();
    setNote(ok ? SUCCESS : ERROR);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="footer__news" noValidate onSubmit={submit}>
      <label className="m-text-7" htmlFor="news-email">Onda in your inbox, once a month<span className="m-dot" aria-hidden="true" /></label>
      {" "}
      <div className="footer__field">
        <input className="m-field" id="news-email" name="email" type="email" autoComplete="email" placeholder="Your email" required />
        {" "}
        <button className="m-icon" type="submit" aria-label="Subscribe">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
          </svg>
        </button>
      </div>
      <p className="m-text-6 footer__note" role="status" aria-live="polite" data-idle={IDLE} data-success={SUCCESS} data-error={ERROR}>{note}</p>
    </form>
  );
}
