import React,{ useRef, useState } from "react";
import { motion } from "motion/react";
import PrimaryButton from "../components/PrimaryButton.jsx";
import Confetti from "../components/Confetti.jsx";

export default function HeartArrowScene({ popped, onPop }) {
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [flying, setFlying] = useState(false);
  const svgRef = useRef(null);
  const start = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const pointFromEvent = (e) => {
    const rect = svgRef.current.getBoundingClientRect();
    return { x: (e.clientX - rect.left) * 440 / rect.width, y: (e.clientY - rect.top) * 250 / rect.height };
  };
  const down = (e) => {
    if (popped || flying) return;
    const p = pointFromEvent(e);
    if (p.x > 40 && p.x < 200 && p.y > 60 && p.y < 220) {
      e.currentTarget.setPointerCapture(e.pointerId);
      start.current = { x: 160, y: 143 }; current.current = p; setDragging(true); setPull({ x: Math.max(-90, Math.min(0, p.x - 160)), y: Math.max(-55, Math.min(55, p.y - 143)) });
    }
  };
  const move = (e) => {
    if (!dragging) return;
    const p = pointFromEvent(e); current.current = p;
    setPull({ x: Math.max(-105, Math.min(0, p.x - 160)), y: Math.max(-58, Math.min(58, p.y - 143)) });
  };
  const up = () => {
    if (!dragging) return;
    setDragging(false);
    if (Math.abs(pull.x) > 35) {
      setFlying(true);
      window.setTimeout(() => { onPop(); }, 650);
    } else setPull({ x: 0, y: 0 });
  };
  return <section className="scene centered-scene blush-scene">
    <p className="eyebrow">A tiny challenge</p><h1>Pull back, then <em>let go</em></h1>
    <p className="muted">Drag the arrow back from the bow, then release to send it toward the heart.</p>
    <div className={`archery-board ${popped ? "heart-popped" : ""}`}>
      {popped && <Confetti count={28} />}
      <motion.div className="target-heart" animate={popped ? { scale: [1, 1.5, 0], opacity: [1, 1, 0], rotate: [0, 15, -15] } : { scale: [1, 1.05, 1] }} transition={popped ? { duration: .55 } : { duration: 1.2, repeat: Infinity }}><span>♥</span></motion.div>
      <svg ref={svgRef} viewBox="0 0 440 250" className="bow-svg" aria-label="Drag the arrow backwards to launch it" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <path d={`M 90 50 Q ${25 + pull.x * .25} 143 90 236`} fill="none" stroke="#9a5d50" strokeWidth="7" strokeLinecap="round"/>
        <path d={`M 90 50 L ${160 + pull.x} ${143 + pull.y} L 90 236`} fill="none" stroke="#d7a99b" strokeWidth="2.5" />
        {!popped && <g className={dragging ? "arrow-dragging" : ""} transform={`translate(${160 + (flying ? 220 : pull.x)},${143 + (flying ? -5 : pull.y)}) rotate(${flying ? -8 : pull.y * -.12})`}>
          <line x1="-5" y1="0" x2="73" y2="0" stroke="#6d243d" strokeWidth="4" strokeLinecap="round"/>
          <path d="M 73 0 L 58 -8 L 58 8 Z" fill="#6d243d"/>
          <path d="M 0 0 L -13 -8 L -8 0 L -13 8 Z" fill="#dca84f"/>
        </g>}
        <rect x="40" y="60" width="165" height="165" fill="transparent" style={{ cursor: "grab", touchAction: "none" }} />
      </svg>
    </div>
    {!popped ? <p className="drag-hint">↙ Pull the arrow backwards</p> : <p className="script-line">You hit the sweetest target! 💗</p>}
    {popped && <PrimaryButton onClick={() => window.dispatchEvent(new Event("birthday-heart-complete"))}>Continue the magic <span>→</span></PrimaryButton>}
    <p className="tiny-help">Tip: pull at least a little way back before releasing.</p>
  </section>;
}