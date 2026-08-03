import { TICKER_WORDS } from '../lib/site';

export default function Ticker() {
  const words = [...TICKER_WORDS, ...TICKER_WORDS];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {words.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}
