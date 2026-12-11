/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <h2 className="m-text-3 faq__title" id="faq-title" data-8b-motion="rise">Fair questions<span className="m-dot" aria-hidden="true" /></h2>
      <div className="faq__list" data-8b-items=":scope > details">
        <details className="faq__item">
          <summary className="m-text-7">What size of company do you work with?<span className="faq__mark" aria-hidden="true" /></summary>
          <p className="m-text faq__answer">Mostly companies between fifty and five thousand people, plus a few public bodies. Size matters less than whether the people who decide are in the room.</p>
        </details>
        <details className="faq__item">
          <summary className="m-text-7">How does a project usually start?<span className="faq__mark" aria-hidden="true" /></summary>
          <p className="m-text faq__answer">With a two-week listening sprint: interviews, data and a day on your front line. You get a short written point of view and a plan before any big commitment.</p>
        </details>
        <details className="faq__item">
          <summary className="m-text-7">Do you work alongside in-house teams?<span className="faq__mark" aria-hidden="true" /></summary>
          <p className="m-text faq__answer">Almost always. We pair with your designers, engineers and marketers, and we hand over every system we build so you are never stuck with us. Most partners keep us around anyway.</p>
        </details>
        <details className="faq__item">
          <summary className="m-text-7">How do you price the work?<span className="faq__mark" aria-hidden="true" /></summary>
          <p className="m-text faq__answer">Fixed fees for defined phases, then a monthly team for ongoing work. We are open about our rates on the first call.</p>
        </details>
        <details className="faq__item">
          <summary className="m-text-7">Where are you based?<span className="faq__mark" aria-hidden="true" /></summary>
          <p className="m-text faq__answer">Lisbon and Brooklyn, with people working remotely across Europe and the US east coast. We travel for workshops and launches.</p>
        </details>
      </div>
    </section>
  );
}
