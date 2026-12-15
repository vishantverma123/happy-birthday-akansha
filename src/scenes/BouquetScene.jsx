import React, { useEffect } from "react";
import { motion } from "motion/react";
import { flowerMessages } from "../data/messages.js";
import PrimaryButton from "../components/PrimaryButton.jsx";

function Flower({ flower, index, selected, onClick }) {
  const x = [72, 127, 180, 235, 290][index], y = [72, 38, 64, 30, 76][index];
  const petals = Array.from({ length: flower.id === "sunflower" ? 12 : 8 }, (_, i) => i);
  return <motion.button type="button" className={`flower-node flower-${flower.id} ${selected ? "flower-selected" : ""}`} style={{ left: `${x}px`, top: `${y}px`, "--flower": flower.color }} onClick={onClick} aria-label={`Choose ${flower.name}`} whileHover={{ scale: 1.12 }} whileTap={{ scale: .9 }} animate={{ rotate: [index % 2 ? -2 : 2, index % 2 ? 2 : -2] }} transition={{ duration: 2.8 + index * .2, repeat: Infinity, repeatType: "reverse" }}>
    <span className="flower-petals">{petals.map((p) => <i key={p} style={{ transform: `rotate(${p * (360 / petals.length)}deg) translateY(-14px)` }} />)}</span><span className="flower-center" />
  </motion.button>;
}
export default function BouquetScene({ selected, onSelect, onNext }) {
  const flower = flowerMessages.find((f) => f.id === selected);
  return <section className="scene bouquet-scene">
    <div className="bouquet-copy"><p className="eyebrow">A little something to make you bloom</p><h1>It's officially your day,<br/><em>Happy Birthday Akanksha.</em></h1>
      {/* <p className="bouquet-main">And somehow, you're 28 already.</p> */}
      <p className="muted">Here's a little something to make your day bloom.</p>
      <p className="pick-prompt">Pick a flower <span>🌸</span></p>
      {flower ? <motion.div key={flower.id} className="flower-message" initial={{ opacity: 0, y: 12, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }}><span className="flower-message-name">{flower.name} says…</span><p>{flower.line}</p></motion.div> : <p className="muted small">Each flower has a little wish tucked inside.</p>}
      <PrimaryButton onClick={onNext}>Time for cake <span>→</span></PrimaryButton>
    </div>
    <div className="bouquet-art" aria-label="Interactive bouquet of five flowers">
      <div className="bouquet-glow"/>
      <svg className="stems" viewBox="0 0 360 350" aria-hidden="true"><path d="M72 78 Q125 210 178 298 M127 45 Q160 190 178 298 M180 70 L178 298 M235 38 Q204 180 178 298 M290 82 Q224 202 178 298" fill="none" stroke="#648567" strokeWidth="5" strokeLinecap="round"/><path d="M110 175 Q64 145 76 125 Q110 132 110 175 M218 205 Q267 171 274 188 Q257 217 218 205 M150 225 Q110 195 112 181 Q150 190 150 225" fill="#88a780" stroke="#648567" strokeWidth="2"/></svg>
      {flowerMessages.map((f, i) => <Flower key={f.id} flower={f} index={i} selected={selected === f.id} onClick={() => onSelect(f.id)} />)}
      <div className="bouquet-wrap"><span/><i/></div><div className="bouquet-ribbon"/>
    </div>
  </section>;
}