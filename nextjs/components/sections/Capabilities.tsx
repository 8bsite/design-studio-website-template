/** capabilities: services: five cards that stack as you scroll, each with deliverable badges and a photo (animation: scene:capabilities) */
export default function Capabilities() {
  return (
    <section id="capabilities" data-8b-section="capabilities" aria-labelledby="capabilities-title">
      <div className="capabilities__head">
        <h2 className="m-text-3" id="capabilities-title" data-8b-motion="rise">What we do<span className="m-dot" aria-hidden="true" /></h2>
        <p className="m-text-5 capabilities__lead">Five practices and one team in the room, from the first workshop to the last release.</p>
      </div>
      <ol className="capabilities__deck" data-8b-items=":scope > .service" data-8b-fixed="5">
        <li className="service m-surface">
          <div className="service__text">
            <h3 className="m-text-4">Brand and identity</h3>
            <p className="m-text-5 service__line">Positioning, naming and identity systems with enough range to stay interesting in year five.</p>
            <ul className="service__tags" data-8b-items=":scope > li">
              <li className="m-badge">Strategy</li>
              <li className="m-badge">Naming</li>
              <li className="m-badge">Identity systems</li>
              <li className="m-badge">Guidelines</li>
            </ul>
          </div>
          <div className="service__media" data-8b-motion="iris" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1617825295690-28ae56c56135?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGFja2FnaW5nJTIwZGVzaWduJTIwbW9ja3VwJTIwYm94ZXN8ZW58MXwwfHx8MTc5MTIwOTc1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;h=540&amp;q=60" width="1200" height="900" alt="Pink and green printed boxes stacked together" loading="lazy" />
          </div>
          {" "}
          <span className="service__shade" aria-hidden="true" />
        </li>
        <li className="service m-surface">
          <div className="service__text">
            <h3 className="m-text-4">Products and apps</h3>
            <p className="m-text-5 service__line">Apps and platforms designed, engineered and measured by the same people who first sketched them.</p>
            <ul className="service__tags" data-8b-items=":scope > li">
              <li className="m-badge">Product strategy</li>
              <li className="m-badge">UX and UI</li>
              <li className="m-badge">Engineering</li>
              <li className="m-badge">Design systems</li>
            </ul>
          </div>
          <div className="service__media" data-8b-motion="iris" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1601972599720-36938d4ecd31?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aGFuZCUyMGhvbGRpbmclMjBzbWFydHBob25lJTIwYXBwJTIwc2NyZWVufGVufDF8MXx8fDE3OTEyMDk3NzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;h=540&amp;q=60" width="1200" height="900" alt="A hand holding a phone that shows a food ordering app" loading="lazy" />
          </div>
          {" "}
          <span className="service__shade" aria-hidden="true" />
        </li>
        <li className="service m-surface">
          <div className="service__text">
            <h3 className="m-text-4">Campaigns and content</h3>
            <p className="m-text-5 service__line">Ideas sized for culture and planned like a product roadmap, so the second month is better than the first.</p>
            <ul className="service__tags" data-8b-items=":scope > li">
              <li className="m-badge">Campaigns</li>
              <li className="m-badge">Social</li>
              <li className="m-badge">Film and photo</li>
              <li className="m-badge">Media planning</li>
            </ul>
          </div>
          <div className="service__media" data-8b-motion="iris" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1720175646447-e37d994007fc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YmlsbGJvYXJkJTIwY2l0eSUyMHN0cmVldCUyMHBvc3RlcnxlbnwxfDF8fHwxNzkxMjA5NzUxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;h=540&amp;q=60" width="1200" height="900" alt="A large advertisement on the side of a city building" loading="lazy" />
          </div>
          {" "}
          <span className="service__shade" aria-hidden="true" />
        </li>
        <li className="service m-surface">
          <div className="service__text">
            <h3 className="m-text-4">Service design</h3>
            <p className="m-text-5 service__line">Every moment between a person and your company, mapped, prototyped and made a little easier.</p>
            <ul className="service__tags" data-8b-items=":scope > li">
              <li className="m-badge">Research</li>
              <li className="m-badge">Journey mapping</li>
              <li className="m-badge">Blueprints</li>
              <li className="m-badge">Prototyping</li>
            </ul>
          </div>
          <div className="service__media" data-8b-motion="iris" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d29ya3Nob3AlMjBzdGlja3klMjBub3RlcyUyMHdhbGx8ZW58MXwwfHx8MTc5MTIwOTc1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;h=540&amp;q=60" width="1200" height="900" alt="A wall of printed sticky notes from a research workshop" loading="lazy" />
          </div>
          {" "}
          <span className="service__shade" aria-hidden="true" />
        </li>
        <li className="service m-surface">
          <div className="service__text">
            <h3 className="m-text-4">Applied AI</h3>
            <p className="m-text-5 service__line">Tools your teams use on Monday morning, not a demo for the board.</p>
            <ul className="service__tags" data-8b-items=":scope > li">
              <li className="m-badge">Opportunity mapping</li>
              <li className="m-badge">Prototypes</li>
              <li className="m-badge">Assistants</li>
              <li className="m-badge">Team training</li>
            </ul>
          </div>
          <div className="service__media" data-8b-motion="iris" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1769675353367-e581059c7c43?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YWJzdHJhY3QlMjBsaWdodCUyMHRyYWlscyUyMGRhcmslMjB2aW9sZXR8ZW58MXwwfHx8MTc5MTIwOTc3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;h=540&amp;q=60" width="1200" height="900" alt="Violet light trails curving across a dark background" loading="lazy" />
          </div>
          {" "}
          <span className="service__shade" aria-hidden="true" />
        </li>
      </ol>
    </section>
  );
}
