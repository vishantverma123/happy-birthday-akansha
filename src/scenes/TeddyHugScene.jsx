import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import Confetti from "../components/Confetti.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";

function Teddy({ hugKey }) {
  return <motion.svg key={hugKey} className="teddy-svg" viewBox="0 0 300 300" role="img" aria-label="A cute caramel teddy bear giving a hug">
    <motion.g animate={{ rotate: [0, -2, 2, 0], y: [0, -3, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
      <circle cx="85" cy="72" r="34" fill="#b9784d" /><circle cx="215" cy="72" r="34" fill="#b9784d" /><circle cx="85" cy="72" r="19" fill="#e7b08b" /><circle cx="215" cy="72" r="19" fill="#e7b08b" />
      <ellipse cx="150" cy="94" rx="83" ry="76" fill="#c88a5e" /><ellipse cx="150" cy="110" rx="51" ry="43" fill="#f1cfaa" />
      <circle cx="121" cy="88" r="6" fill="#3d2925" /><circle cx="179" cy="88" r="6" fill="#3d2925" /><ellipse cx="150" cy="106" rx="12" ry="9" fill="#4b2e29" /><path d="M138 119 Q150 133 162 119" fill="none" stroke="#4b2e29" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="150" cy="218" rx="72" ry="69" fill="#b9784d" /><ellipse cx="150" cy="216" rx="42" ry="42" fill="#e7b08b" />
      <ellipse cx="96" cy="259" rx="34" ry="22" fill="#b9784d" /><ellipse cx="204" cy="259" rx="34" ry="22" fill="#b9784d" />
      <motion.ellipse cx="89" cy="171" rx="28" ry="48" fill="#c88a5e" transform="rotate(28 89 171)" animate={{ cx: [84, 125, 84], cy: [171, 177, 171], rotate: [28, 62, 28] }} transition={{ duration: .85, repeat: 1, delay: .05 }} />
      <motion.ellipse cx="211" cy="171" rx="28" ry="48" fill="#c88a5e" transform="rotate(-28 211 171)" animate={{ cx: [216, 175, 216], cy: [171, 177, 171], rotate: [-28, -62, -28] }} transition={{ duration: .85, repeat: 1, delay: .05 }} />
      <path d="M139 184 Q150 173 161 184 Q150 201 139 184" fill="#d84e6b" />
    </motion.g>
  </motion.svg>;
}
export default function TeddyHugScene({ hugKey, onHug, onRestart }) {
  const [hugging, setHugging] = useState(false);
  const hug = () => { setHugging(true); onHug(); window.setTimeout(() => setHugging(false), 950); };
  return <section className="scene centered-scene teddy-scene"><Confetti count={32} /><p className="eyebrow">One final little surprise</p><h1>Happy Birthday,<br /><em>Akanksha! ❤️</em></h1>
    <div className={`teddy-stage ${hugging ? "hugging" : ""}`}><div className="teddy-halo" /><Teddy hugKey={hugKey} /><span className="floating-heart heart-a">♥</span><span className="floating-heart heart-b">♥</span><span className="floating-heart heart-c">♥</span></div>
    <p className="script-line">Sending you the biggest birthday hug ever!</p><p className="muted">Here's to a year full of good things, good people, and very good memories.</p>
    <div className="teddy-actions"><PrimaryButton onClick={hug}>Give Me Another Hug 🤗</PrimaryButton><PrimaryButton secondary onClick={onRestart}><RotateCcw size={16} /> Relive the Birthday Magic</PrimaryButton></div>
    <p className="tiny-help">Made with love, just for you.</p>
  </section>;
}