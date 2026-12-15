export function Sparkles() {
  return <div className="sparkles" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <span key={i} style={{ "--i": i }}>✦</span>)}</div>;
}
export function HeartMark() { return <span className="heart-mark" aria-hidden="true">♥</span>; }