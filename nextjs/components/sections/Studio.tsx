/** studio: team and careers: photo collage that deals out from a pile, with open roles (animation: scene:studio) */
export default function Studio() {
  return (
    <section id="studio" data-8b-section="studio" aria-labelledby="studio-title">
      <div className="studio__head">
        <h2 className="m-text-3" id="studio-title">Inside the studio<span className="m-dot" aria-hidden="true" /></h2>
        <p className="m-text-5 studio__lead" data-8b-motion="ink" data-8b-split="words">Ninety people between Lisbon and Brooklyn: strategists, designers, engineers and writers who would rather show you than tell you. We work in small mixed teams, sit with the people we build for, and keep Friday afternoons for our own experiments.</p>
      </div>
      <div className="studio__collage">
        <figure className="shot shot--wide">
          <img src="https://images.unsplash.com/photo-1787647559705-d2ad3322020e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y3JlYXRpdmUlMjB0ZWFtJTIwbWVldGluZyUyMHN0dWRpb3xlbnwxfDB8fHwxNzkxMjA5NzQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;h=300&amp;q=60" width="1400" height="933" alt="A team working together around a desk in a colourful studio" loading="lazy" />
        </figure>
        <figure className="shot shot--tall">
          <img src="https://images.unsplash.com/photo-1643373977342-73cfc7cc0c5e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGVvcGxlJTIwbGF1Z2hpbmclMjBvZmZpY2V8ZW58MXwxfHx8MTc5MTIwOTc1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;h=280&amp;q=60" width="900" height="1200" alt="Two colleagues laughing together on a blue chair" loading="lazy" />
        </figure>
        <figure className="shot shot--tall">
          <img src="https://images.unsplash.com/photo-1745434159123-4908d0b9df94?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGVvcGxlJTIwbGF1Z2hpbmclMjBvZmZpY2V8ZW58MXwxfHx8MTc5MTIwOTc1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;h=267&amp;q=60" width="900" height="1200" alt="A smiling designer standing in front of a warm wall" loading="lazy" />
        </figure>
        <figure className="shot shot--wide">
          <img src="https://images.unsplash.com/photo-1787647560262-ebfcf6c5f979?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y3JlYXRpdmUlMjB0ZWFtJTIwbWVldGluZyUyMHN0dWRpb3xlbnwxfDB8fHwxNzkxMjA5NzQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;h=307&amp;q=60" width="1400" height="933" alt="Four people collaborating around a table seen from above" loading="lazy" />
        </figure>
        <figure className="shot shot--wide">
          <img src="https://images.unsplash.com/photo-1623652653308-d49d335c92eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29ya3Nob3AlMjBzdGlja3klMjBub3RlcyUyMHdhbGx8ZW58MXwwfHx8MTc5MTIwOTc1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;h=293&amp;q=60" width="1400" height="933" alt="A team discussing ideas in front of a wall of notes" loading="lazy" />
        </figure>
        <div className="studio__roles">
          <h3 className="m-text-7" data-8b-motion="rise">Open roles<span className="m-dot" aria-hidden="true" /></h3>
          <ul data-8b-items=":scope > li">
            <li className="role">
              <span className="m-text-7">Senior product designer</span>
              <span className="m-text-6 role__place">Lisbon</span>
            </li>
            <li className="role">
              <span className="m-text-7">Creative technologist</span>
              <span className="m-text-6 role__place">Brooklyn</span>
            </li>
            <li className="role">
              <span className="m-text-7">Strategy director</span>
              <span className="m-text-6 role__place">Remote, Europe</span>
            </li>
          </ul>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:careers@onda.example">
            <span className="m-link__label">careers@onda.example</span>
            <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
