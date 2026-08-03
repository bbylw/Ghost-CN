import { Link } from 'react-router-dom';

interface PageNavProps {
  prev?: { to: string; label: string };
  next?: { to: string; label: string };
}

export default function PageNav({ prev, next }: PageNavProps) {
  return (
    <div className="page-nav">
      {prev ? (
        <Link to={prev.to} viewTransition>
          <small>← 上一章</small>
          <strong>{prev.label}</strong>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link to={next.to} className="next" viewTransition>
          <small>下一章 →</small>
          <strong>{next.label}</strong>
        </Link>
      ) : (
        <span />
      )}
    </div>
  );
}
