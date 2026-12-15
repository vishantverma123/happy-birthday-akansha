import React, { useEffect } from "react";

export default function Confetti({ count = 24 }) {
  return <div className="confetti-layer" aria-hidden="true">{Array.from({ length: count }, (_, i) =>
    <i key={i} style={{ "--i": i, "--left": `${(i * 37 + 9) % 100}%`, "--delay": `${(i % 9) * -0.31}s`, "--hue": `${(i * 43) % 360}` }} />
  )}</div>;
}