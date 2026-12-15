import React, { useEffect } from "react";
import { motion } from "motion/react";
import { balloonMessages } from "../data/messages.js";
import Confetti from "../components/Confetti.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
const colors = ["#e66b82", "#8d83cb", "#e8b74e"];
export default function BalloonScene({ popped, onPop, onNext }) {
  const allPopped = popped.length === 3;
  return <section className="scene centered-scene balloons-scene">
    <p className="eyebrow">Little wishes, just for you</p><h1>Pop the balloons and<br/><em>unlock your birthday messages!</em></h1>
    <p className="muted">Tap each balloon to open a wish. Keep all three!</p>
    <div className="balloons-row">{balloonMessages.map((message, i) => <div className="balloon-slot" key={i}>
      {!popped.includes(i) ? <motion.button className="balloon-button" onClick={() => onPop(i)} aria-label={`Pop balloon ${i + 1}`} whileHover={{ scale: 1.08 }} whileTap={{ scale: .92 }} animate={{ y: [0, -12, 0], rotate: [0, 3, -3, 0] }} transition={{ duration: 3 + i * .4, repeat: Infinity, delay: i * .25 }} style={{ "--balloon": colors[i] }}><span className="balloon-shine"/><i className="balloon-knot"/><span className="balloon-string"/></motion.button> :
      <motion.div className="popped-mark" initial={{ scale: 0 }} animate={{ scale: 1 }}><span>✨</span><small>Wish unlocked</small></motion.div>}
    </div>)}</div>
    <p className="progress-copy">{popped.length} of 3 balloons popped</p><div className="balloon-progress"><i style={{ width: `${popped.length / 3 * 100}%` }}/></div>
    <div className="unlocked-messages">{popped.map((index) => <motion.article key={index} className="wish-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><span>Wish 0{index + 1}</span><p>{balloonMessages[index]}</p></motion.article>)}</div>
    {allPopped && <><Confetti count={25}/><motion.h2 className="all-wishes" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }}>You've unlocked every birthday wish! 🎉</motion.h2><PrimaryButton onClick={onNext}>Let's Look Back at the Memories <span>→</span></PrimaryButton></>}
  </section>;
}