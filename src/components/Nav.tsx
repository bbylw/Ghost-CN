import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { NAV_ITEMS } from '../lib/site';

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Close menu on route change
  const handleClick = () => setOpen(false);

  // Close menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className="nav" aria-label="主导航">
      <div className="nav-row">
        <Link to="/" className="brand" onClick={handleClick} viewTransition>
          Ghost<span className="dot"></span>
          <small>中文文档</small>
        </Link>

        <ul id="site-menu" className={`nav-links ${open ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => (isActive ? 'active' : '')}
                onClick={handleClick}
                viewTransition
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <a
          href="https://ghost.org/pricing/"
          target="_blank"
          rel="noreferrer"
          className="nav-cta"
        >
          Ghost(Pro)
        </a>

        <button
          className="nav-burger"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          aria-controls="site-menu"
        >
          {open ? '关闭' : '菜单'}
        </button>
      </div>
    </nav>
  );
}
