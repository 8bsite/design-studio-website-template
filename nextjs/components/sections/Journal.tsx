/** journal: news and articles: four stories beside a sticky photo frame (animation: scene:journal) */
export default function Journal() {
  return (
    <section id="journal" data-8b-section="journal" aria-labelledby="journal-title">
      <div className="journal__head">
        <h2 className="m-text-3" id="journal-title" data-8b-motion="rise">Ideas and news<span className="m-dot" aria-hidden="true" /></h2>
      </div>
      <div className="journal__body">
        <div className="journal__frame" data-8b-items=":scope > img" data-8b-fixed="4">
          <img className="journal__shot" src="https://images.unsplash.com/photo-1769755409781-9e8924c57362?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29uZmVyZW5jZSUyMHN0YWdlJTIwYXVkaWVuY2UlMjBsaWdodHN8ZW58MXwwfHx8MTc5MTIwOTc3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;h=713&amp;q=60" width="1000" height="1250" alt="A speaker on a stage addressing a large audience in a dim hall" loading="lazy" />
          {" "}
          <img className="journal__shot" src="https://images.unsplash.com/photo-1783094269325-4ba186e8e01b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2VydmljZSUyMGRlc2slMjBjdXN0b21lciUyMHNtaWxpbmd8ZW58MXwwfHx8MTc5MTIwOTc3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;h=713&amp;q=60" width="1000" height="1250" alt="A smiling woman working on a laptop at a bright desk" loading="lazy" />
          {" "}
          <img className="journal__shot" src="https://images.unsplash.com/photo-1581080247486-57989c1f14ab?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cHJpbnRlZCUyMG1hZ2F6aW5lJTIwcGFnZXMlMjB0eXBvZ3JhcGh5fGVufDF8MHx8fDE3OTEyMDk3NzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;h=713&amp;q=60" width="1000" height="1250" alt="Bold yellow and blue type printed on a box" loading="lazy" />
          {" "}
          <img className="journal__shot" src="https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29ya3Nob3AlMjBzdGlja3klMjBub3RlcyUyMHdhbGx8ZW58MXwwfHx8MTc5MTIwOTc1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;h=713&amp;q=60" width="1000" height="1250" alt="Handwritten sticky notes pinned to a corkboard after a research session" loading="lazy" />
        </div>
        <ol className="journal__list" data-8b-items=":scope > .story" data-8b-fixed="4">
          <li className="story">
            <p className="m-text-6 story__meta"><span>Event</span> · <time dateTime="2026-10-01">1 October 2026</time> · 2 min read</p>
            <h3 className="m-text-7">Open Studio Night returns to Lisbon on 14 November</h3>
            <p className="m-text story__text">Talks, half-built prototypes and a long table in the old print hall. Bring a friend who makes things.</p>
          </li>
          <li className="story">
            <p className="m-text-6 story__meta"><span>Essay</span> · <time dateTime="2026-09-18">18 September 2026</time> · 6 min read</p>
            <h3 className="m-text-7">The second visit: why we design for the return, not the launch</h3>
            <p className="m-text story__text">Most products are judged on day one and lost on day thirty. Notes on designing for the ordinary Tuesday.</p>
          </li>
          <li className="story">
            <p className="m-text-6 story__meta"><span>Notes</span> · <time dateTime="2026-08-30">30 August 2026</time> · 8 min read</p>
            <h3 className="m-text-7">Type, tested: a variable identity that holds up at twelve pixels</h3>
            <p className="m-text story__text">How one variable family carried a bank from a forty-metre billboard to its banking app.</p>
          </li>
          <li className="story">
            <p className="m-text-6 story__meta"><span>Research</span> · <time dateTime="2026-08-04">4 August 2026</time> · 5 min read</p>
            <h3 className="m-text-7">What three hundred nurses told us about the night shift</h3>
            <p className="m-text story__text">Six weeks of field research for a health partner, and the three things we changed because of it.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
