import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: violet contact field: big "Let's talk", email, two offices with phones, and a form (placeholders) (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <h2 className="m-text-3 contact__title" id="contact-title" style={{ '--len': "10" } as CSSProperties}>
        <span className="contact__voice">Let's talk</span>
        <span className="m-dot" aria-hidden="true" />
      </h2>
      <div className="contact__grid">
        <div className="contact__info">
          <p className="m-text-5 contact__lead">Tell us what you are making. A real person reads every message and replies within two working days.</p>
          {" "}
          <a data-8b-placeholder="email" className="contact__mail" href="mailto:hello@onda.example">
            <span>hello@onda.example</span>
          </a>
          {" "}
          <dl className="contact__places">
            <div>
              <dt className="m-text-7">Lisbon</dt>
              <dd className="m-text">Rua do Exemplo 1<br />1200-000 Lisbon</dd>
              <dd className="m-text">
                <a data-8b-placeholder="phone" href="tel:+351210000000">+351 210 000 000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-7">Brooklyn</dt>
              <dd className="m-text">100 Example Street<br />Brooklyn, NY 11200</dd>
              <dd className="m-text">
                <a data-8b-placeholder="phone" href="tel:+17180000000">+1 718 000 0000</a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
