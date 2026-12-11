/** work: case studies: five large cards on a horizontal track (demo: five client launches) (animation: scene:work) */
export default function Work() {
  return (
    <section id="work" data-8b-section="work" aria-labelledby="work-title">
      <div className="work__plate" aria-hidden="true" />
      <div className="work__stage">
        <div className="work__head">
          <h2 className="m-text-3" id="work-title">Selected work<span className="m-dot" aria-hidden="true" /></h2>
          <p className="m-text-5 work__lead">Five launches from the last two years. Every one of them is still growing.</p>
        </div>
        <div className="work__window">
          <ul className="work__track" data-8b-items=":scope > .case" data-8b-fixed="5">
            <li className="case">
              <div className="case__media">
                <img className="case__img" src="https://images.unsplash.com/photo-1620802090791-fd9420668913?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZWxlY3RyaWMlMjBiaWtlJTIwY2l0eSUyMHJpZGVyfGVufDF8MHx8fDE3OTEyMDk3MDZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1140&amp;h=713&amp;q=60" width="1600" height="1000" alt="A rider on an electric bike on a seaside promenade under a wide blue sky" loading="lazy" />
              </div>
              {" "}
              <span className="m-badge case__tag">Brand, launch</span>
              {" "}
              <div className="case__text">
                <h3 className="m-text-4 case__name">Northwind Bikes</h3>
                <p className="m-text-5 case__line">An e-bike brand launched in eleven cities in a single spring.</p>
              </div>
            </li>
            <li className="case">
              <div className="case__media">
                <img className="case__img" src="https://images.unsplash.com/photo-1713371690087-baafaf440240?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d29tYW4lMjBzbWlsaW5nJTIwaG9sZGluZyUyMHBob25lJTIwY29sb3JmdWx8ZW58MXwwfHx8MTc5MTIwOTcwN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1140&amp;h=713&amp;q=60" width="1600" height="1000" alt="A smiling woman in an orange sweater against a lilac wall" loading="lazy" />
              </div>
              {" "}
              <span className="m-badge case__tag">Product, app</span>
              {" "}
              <div className="case__text">
                <h3 className="m-text-4 case__name">Halden Bank</h3>
                <p className="m-text-5 case__line">A 120-year-old bank, rebuilt as the app its customers open first.</p>
              </div>
            </li>
            <li className="case">
              <div className="case__media">
                <img className="case__img" src="https://images.unsplash.com/photo-1587241321921-91a834d6d191?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YXJ0aXNhbiUyMGJha2VyeSUyMGJyZWFkJTIwY291bnRlcnxlbnwxfDB8fHwxNzkxMjA5NzA3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1140&amp;h=713&amp;q=60" width="1600" height="1000" alt="A baker in front of warmly lit wooden shelves of bread" loading="lazy" />
              </div>
              {" "}
              <span className="m-badge case__tag">Commerce</span>
              {" "}
              <div className="case__text">
                <h3 className="m-text-4 case__name">Copper &amp; Oat</h3>
                <p className="m-text-5 case__line">A neighbourhood bakery that now sells more by phone than by window.</p>
              </div>
            </li>
            <li className="case">
              <div className="case__media">
                <img className="case__img" src="https://images.unsplash.com/photo-1544213456-bc37cb97df74?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bXVzZXVtJTIwZ2FsbGVyeSUyMHZpc2l0b3JzfGVufDF8MHx8fDE3OTEyMDk3MDd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1140&amp;h=713&amp;q=60" width="1600" height="1000" alt="Visitors walking among white statues in a gallery with blue walls" loading="lazy" />
              </div>
              {" "}
              <span className="m-badge case__tag">Service, content</span>
              {" "}
              <div className="case__text">
                <h3 className="m-text-4 case__name">Atlas Museum</h3>
                <p className="m-text-5 case__line">A quiet collection turned into a weekly night out.</p>
              </div>
            </li>
            <li className="case">
              <div className="case__media">
                <img className="case__img" src="https://images.unsplash.com/photo-1614149162883-504ce4d13909?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aGVhZHBob25lcyUyMGNvbG9yZnVsJTIwYmFja2dyb3VuZHxlbnwxfDB8fHwxNzkxMjA5NzA4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1360&amp;h=850&amp;q=60" width="1600" height="1000" alt="Black wireless headphones lit in red and blue" loading="lazy" />
              </div>
              {" "}
              <span className="m-badge case__tag">Campaign</span>
              {" "}
              <div className="case__text">
                <h3 className="m-text-4 case__name">Sola Sound</h3>
                <p className="m-text-5 case__line">A headphone launch that sold out its first run in nine days.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
