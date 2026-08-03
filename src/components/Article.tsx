import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import { useReveal } from '../hooks/useReveal';

export interface TocItem {
  id: string;
  label: string;
}

interface ArticleProps {
  crumb: string;
  /** Title supporting <em> highlights — pass JSX */
  title: ReactNode;
  lead: ReactNode;
  toc: TocItem[];
  children: ReactNode;
}

export default function Article({
  crumb,
  title,
  lead,
  toc,
  children,
}: ArticleProps) {
  const revealRef = useReveal();

  return (
    <div ref={revealRef}>
      <header className="article-header">
        <div className="wrap">
          <nav className="crumb" aria-label="面包屑">
            <Link to="/">首页</Link>
            <span className="sep">/</span>
            <span>{crumb}</span>
          </nav>
          <h1 className="article-title">{title}</h1>
          <p className="article-lead">{lead}</p>
        </div>
      </header>

      <main className="wrap article-body">
        <aside className="article-toc" aria-label="本页目录">
          <strong>本页目录</strong>
          <ul>
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.label}</a>
              </li>
            ))}
          </ul>
        </aside>

        <article className="prose">{children}</article>
      </main>

      <Footer />
    </div>
  );
}
