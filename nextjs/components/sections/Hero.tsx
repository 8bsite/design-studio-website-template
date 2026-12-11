import type { CSSProperties } from 'react';
import OffscreenSection from '@/components/ui/OffscreenSection';

/** hero: first screen: a one-word greeting whose full stop is a giant round photo (demo: "Hello") (animation: scene:hero) */
export default function Hero() {
  return (
    <OffscreenSection id="hero" data-8b-section="hero" aria-labelledby="hero-title">
      <div className="hero__intro">
        <p className="m-text-5 hero__lead">We're Onda, an independent brand, product and AI studio. We make things people come back to, and we'd love to hear what you're making.</p>
        {" "}
        <a className="m-link hero__link" href="#work">
          <span className="m-link__label">See the work</span>
          <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
          </svg>
        </a>
      </div>
      <h1 className="m-text-2 hero__title" id="hero-title" style={{ '--len': "5" } as CSSProperties}>
        <span className="hero__word">
          <span className="hero__mask">
            <span className="hero__glyphs">Hello</span>
          </span>
        </span>
        <span className="hero__period" aria-hidden="true">
          <span className="hero__stage">
            <span className="hero__orbit">
              <span className="hero__moon" />
            </span>
            <span className="hero__aperture">
              <img className="hero__img" src="https://images.unsplash.com/photo-1754738381783-f9a2847bfef2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cHVycGxlJTIwYWJzdHJhY3QlMjAzZCUyMHNoYXBlfGVufDF8Mnx8fDE3OTEyMDk2Mjd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;h=470&amp;q=60" width="1200" height="1200" alt="" fetchPriority="high" />
              <span className="hero__tint" />
            </span>
          </span>
        </span>
      </h1>
    </OffscreenSection>
  );
}
