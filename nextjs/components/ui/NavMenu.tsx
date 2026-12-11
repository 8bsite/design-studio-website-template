'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#capabilities', label: 'Services' },
  { href: '#method', label: 'Approach' },
  { href: '#studio', label: 'Studio' },
  { href: '#journal', label: 'Journal' },
  { href: '#contact', label: 'Contact' }
];

/** The Menu button and the phone menu overlay. */
export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const focusNext = useRef<'close' | 'toggle' | null>(null);

  // Focus moves after the menu is shown or hidden.
  useEffect(() => {
    if (focusNext.current === 'close') close.current?.focus();
    else if (focusNext.current === 'toggle') toggle.current?.focus();
    focusNext.current = null;
  }, [open]);

  const show = () => { focusNext.current = 'close'; window.motionKit?.wheel?.stop(); setOpen(true); };
  const hide = () => { focusNext.current = 'toggle'; window.motionKit?.wheel?.start(); setOpen(false); };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') hide();
    if (event.key !== 'Tab' || !menu.current) return;
    const items = [...menu.current.querySelectorAll<HTMLElement>('a, button')];
    const first = items[0], last = items[items.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  };

  return (
    <>
      <button className="m-btn-2 nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={show}>
        <span className="m-btn__label">Menu</span>
      </button>
      {" "}
      <div className="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open} ref={menu} onKeyDown={onKeyDown}>
        <div className="menu__top">
          <button className="m-icon menu__close" type="button" aria-label="Close the menu" ref={close} onClick={hide}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3l10 10M13 3 3 13" />
            </svg>
          </button>
        </div>
        <ul className="menu__list" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={() => { focusNext.current = null; window.motionKit?.wheel?.start(); setOpen(false); }}>{link.label}<span className="m-dot" aria-hidden="true" /></a>
            </li>
          ))}
        </ul>
        <p className="m-text menu__foot">hello@onda.example · Lisbon and Brooklyn</p>
      </div>
    </>
  );
}
