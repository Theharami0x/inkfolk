import React, {useEffect, useRef, useState} from 'react';
import Brand from './Brand';
import './Header.css';

export const navigation = [['Home','/'],['Our Work','/work/'],['Contact','/contact/']];

export default function Header({path}) {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current.focus();
      }
    }
    const mobile = window.matchMedia('(max-width: 700px)');
    function resize() { if (!mobile.matches) setOpen(false); }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    mobile.addEventListener('change', resize);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
      mobile.removeEventListener('change', resize);
    };
  }, [open]);

  return (
    <header className="site-head" ref={header}>
      <div className="frame header-inner">
        <Brand/>
        <button type="button" className="nav-toggle" ref={toggle}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="site-navigation"
          onClick={() => setOpen(value => !value)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'}/>
          </svg>
        </button>
        <nav id="site-navigation" className={open ? 'is-open' : ''} aria-label="Main navigation">
          {navigation.map(([name,href]) =>
            <a key={href} href={href} aria-current={path === href ? 'page' : undefined}
              onClick={() => setOpen(false)}>{name}</a>
          )}
        </nav>
        <a className="button quote" href="/contact/#enquiry">Get a quote</a>
      </div>
    </header>
  );
}
