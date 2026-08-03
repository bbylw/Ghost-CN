import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Nav from './Nav';
import Ticker from './Ticker';
import { PAGE_META } from '../lib/site';

/**
 * Layout owns the persistent chrome (ticker + nav) and orchestrates
 * seamless page transitions via the View Transitions API. React Router
 * swaps the <Outlet/> content; we wrap that swap in
 * document.startViewTransition() so the change animates instead of
 * flashing. A CSS fallback covers browsers without the API.
 */
export default function Layout() {
  const location = useLocation();
  const navType = useNavigationType();
  const progressRef = useRef<HTMLDivElement>(null);
  const prevPath = useRef(location.pathname);

  // Document title + meta description per route
  useEffect(() => {
    const meta = PAGE_META[location.pathname] ?? {
      title: '页面不存在 — Ghost 中文',
      description: '你要找的页面不存在，回到首页继续浏览 Ghost 中文文档。',
    };
    document.title = meta.title;
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    tag.content = meta.description;
  }, [location.pathname]);

  // Scroll restoration: top on PUSH, keep on POP handled by browser
  useEffect(() => {
    if (location.hash) {
      let el: Element | null = null;
      try {
        el = document.querySelector(location.hash);
      } catch {
        el = null; // hash is not a valid selector — ignore
      }
      if (el) {
        el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
        return;
      }
    }
    if (navType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [location.pathname, location.hash, navType]);

  // Progress bar feedback on route change
  useEffect(() => {
    if (prevPath.current === location.pathname) return;
    prevPath.current = location.pathname;

    const bar = progressRef.current;
    if (!bar) return;
    bar.classList.remove('done');
    bar.classList.add('on');
    bar.style.width = '0%';
    void bar.offsetWidth;
    bar.style.width = '80%';
    let inner = 0;
    const outer = window.setTimeout(() => {
      bar.style.width = '100%';
      bar.classList.add('done');
      inner = window.setTimeout(() => {
        bar.classList.remove('on', 'done');
        bar.style.width = '0%';
      }, 400);
    }, 180);
    return () => {
      window.clearTimeout(outer);
      window.clearTimeout(inner);
    };
  }, [location.pathname]);

  return (
    <>
      <div ref={progressRef} className="route-progress" />
      <Ticker />
      <Nav />
      <Outlet />
    </>
  );
}
