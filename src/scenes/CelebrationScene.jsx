import React, { useEffect } from "react";
import { motion } from "motion/react";
import Confetti from "../components/Confetti.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
export default function CelebrationScene({ onNext }) {
  return <section className="scene centered-scene celebration-scene"><Confetti count={50}/>
    <motion.div className="celebration-burst" initial={{ scale: .4, rotate: -12, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 160, damping: 10 }}>
      <span>✦</span><div>🎉</div><span>✦</span>
    </motion.div>
    <p className="eyebrow">And now, the big reveal</p><motion.h1 initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .2 }}>IT'S YOUR BIRTHDAY,<br/><em>YAY! 🎉</em></motion.h1>
    <p className="script-line">Today is all about you!</p><p className="muted">Get ready for a few more little things made to make you smile.</p>
    <PrimaryButton onClick={onNext}>Continue the Surprise <span>→</span></PrimaryButton>
  </section>;
}