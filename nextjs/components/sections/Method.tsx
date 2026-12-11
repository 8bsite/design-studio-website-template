import type { CSSProperties } from 'react';

/** method: process: four steps beside a ring the scroll draws round (demo: Listen, Make, Measure, Again) (animation: scene:method) */
export default function Method() {
  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <div className="method__head">
        <h2 className="m-text-3" id="method-title" data-8b-motion="rise">How we work<span className="m-dot" aria-hidden="true" /></h2>
        <p className="m-text-5 method__lead" data-8b-motion="ink" data-8b-split="words">Every project runs the same loop of four steps. The fourth is the one most studios skip, and it is where the best work happens.</p>
      </div>
      <div className="method__body">
        <div className="method__ring" aria-hidden="true" data-8b-items=":scope > .method__station" data-8b-fixed="4">
          <svg className="method__svg" viewBox="0 0 400 400">
            <circle className="method__track" cx="200" cy="200" r="170" />
            <circle className="method__arc" cx="200" cy="200" r="170" pathLength="1" strokeDasharray="1 1" strokeDashoffset="0" />
          </svg>
          {" "}
          <span className="method__station" style={{ '--x': "0", '--y': "-1" } as CSSProperties} />
          {" "}
          <span className="method__station" style={{ '--x': "1", '--y': "0" } as CSSProperties} />
          {" "}
          <span className="method__station" style={{ '--x': "0", '--y': "1" } as CSSProperties} />
          {" "}
          <span className="method__station" style={{ '--x': "-1", '--y': "0" } as CSSProperties} />
          {" "}
          <span className="method__arm">
            <span className="method__runner" />
          </span>
        </div>
        <ol className="method__steps" data-8b-items=":scope > .step" data-8b-fixed="4">
          <li className="step">
            <h3 className="m-text-4">Listen</h3>
            <p className="m-text-5 step__text">Two weeks with your customers, your data and your front line before we draw anything at all.</p>
          </li>
          <li className="step">
            <h3 className="m-text-4">Make</h3>
            <p className="m-text-5 step__text">Small mixed teams ship real, testable things early: in days, not quarters, and in front of real people.</p>
          </li>
          <li className="step">
            <h3 className="m-text-4">Measure</h3>
            <p className="m-text-5 step__text">We agree on what better looks like before we start, then report it honestly, good news or not.</p>
          </li>
          <li className="step">
            <h3 className="m-text-4">Again</h3>
            <p className="m-text-5 step__text">We take what we learned and go round once more. It is not the end of the project. It is the job.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
