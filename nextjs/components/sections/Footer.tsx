import type { CSSProperties } from 'react';
import OffscreenSection from '@/components/ui/OffscreenSection';
import NewsletterForm from '@/components/ui/NewsletterForm';

/** footer: closing greeting "Bye" with the round photo full stop, link columns, newsletter, copyright and the Design: 8B credit (animation: scene:footer) */
export default function Footer() {
  return (
    <OffscreenSection as="footer" id="footer" data-8b-section="footer">
      <p className="m-text-2 footer__bye" style={{ '--len': "3" } as CSSProperties}>
        <span className="footer__word">Bye</span>
        <span className="footer__period" aria-hidden="true">
          <span className="footer__aperture">
            <img className="footer__img" src="https://images.unsplash.com/photo-1754738381783-f9a2847bfef2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cHVycGxlJTIwYWJzdHJhY3QlMjAzZCUyMHNoYXBlfGVufDF8Mnx8fDE3OTEyMDk2Mjd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;h=470&amp;q=60" width="1200" height="1200" alt="" />
            <span className="footer__tint" />
          </span>
        </span>
      </p>
      <div className="footer__grid">
        <nav className="footer__col" aria-label="Footer">
          <p className="m-text-6 footer__label">Explore</p>
          {" "}
          <a className="m-link-2" href="#work">Work</a>
          {" "}
          <a className="m-link-2" href="#capabilities">Services</a>
          {" "}
          <a className="m-link-2" href="#method">Approach</a>
          {" "}
          <a className="m-link-2" href="#studio">Studio</a>
          {" "}
          <a className="m-link-2" href="#journal">Journal</a>
        </nav>
        <div className="footer__col">
          <p className="m-text-6 footer__label">Talk</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@onda.example">hello@onda.example</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link-2" href="mailto:careers@onda.example">careers@onda.example</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link-2" href="tel:+351210000000">+351 210 000 000</a>
        </div>
        <div className="footer__col">
          <p className="m-text-6 footer__label">Follow</p>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2" href="https://www.linkedin.com/">LinkedIn</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2" href="https://vimeo.com/">Vimeo</a>
        </div>
        <NewsletterForm />
      </div>
      <div className="footer__legal m-text-6">
        <p>© 2026 Onda Studio · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Made in Lisbon and Brooklyn</p>
      </div>
    </OffscreenSection>
  );
}
