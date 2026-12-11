import NavMenu from '@/components/ui/NavMenu';

/** navigation: fixed top bar: wordmark, section links, Start a project button; phone menu overlay */
export default function Navigation() {
  return (
    <header id="navigation" className="nav" data-8b-section="navigation">
      <a className="nav__brand" href="#hero" aria-label="Onda, back to the top">Onda<span className="m-dot" aria-hidden="true" /></a>
      {" "}
      <nav className="nav__links" aria-label="Main">
        <ul data-8b-items=":scope > li">
          <li>
            <a className="m-link-2" href="#work">Work</a>
          </li>
          <li>
            <a className="m-link-2" href="#capabilities">Services</a>
          </li>
          <li>
            <a className="m-link-2" href="#method">Approach</a>
          </li>
          <li>
            <a className="m-link-2" href="#studio">Studio</a>
          </li>
          <li>
            <a className="m-link-2" href="#journal">Journal</a>
          </li>
        </ul>
      </nav>
      {" "}
      <a className="m-btn nav__cta" href="#contact">
        <span className="m-btn__label">Start a project</span>
      </a>
      {" "}
      <NavMenu />
    </header>
  );
}
