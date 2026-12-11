/** statement: two-line statement of what the studio does, a lead paragraph and an index of links into the page (animation: scene:statement) */
export default function Statement() {
  return (
    <section id="statement" data-8b-section="statement" aria-labelledby="statement-title">
      <h2 className="m-text-3 statement__title" id="statement-title">
        <span className="statement__line">We make the things</span>
        <span className="statement__line">people come back&nbsp;to<span className="m-dot statement__dot" aria-hidden="true" /></span>
      </h2>
      <div className="statement__body">
        <p className="m-text-5 statement__lead" data-8b-motion="ink" data-8b-split="words">Launching is easy. Being chosen again on an ordinary Tuesday is the hard part, whether you run a bank, a bakery or a museum. It takes strategy, craft, engineering and a lot of listening, and it is the only kind of work we do.</p>
        <nav className="statement__index" aria-label="On this page" data-8b-motion="arrive" data-8b-enter="85%">
          <ul data-8b-items=":scope > li">
            <li>
              <a className="m-link" href="#work">
                <span className="m-link__label">See the work</span>
                <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </a>
            </li>
            <li>
              <a className="m-link" href="#capabilities">
                <span className="m-link__label">What we do</span>
                <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </a>
            </li>
            <li>
              <a className="m-link" href="#method">
                <span className="m-link__label">How we work</span>
                <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </a>
            </li>
            <li>
              <a className="m-link" href="#studio">
                <span className="m-link__label">Inside the studio</span>
                <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </a>
            </li>
            <li>
              <a className="m-link" href="#journal">
                <span className="m-link__label">Ideas and news</span>
                <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </a>
            </li>
            <li>
              <a className="m-link" href="#contact">
                <span className="m-link__label">Start a project</span>
                <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                </svg>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
