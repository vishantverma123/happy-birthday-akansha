import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";
import PrimaryButton from "../components/PrimaryButton.jsx";
export default function GiftScene({ onNext }) {
  return <section className="scene centered-scene blush-scene">
    <p className="eyebrow">Surprise number one</p><h1>Your birthday surprise<br /><em>starts here</em></h1>
    <motion.div className="big-heart" animate={{ scale: [1, 1.09, 1], rotate: [0, -3, 3, 0] }} transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}><Heart fill="currentColor" strokeWidth={0} /></motion.div>
    <p className="instruction">A little love, with a little aim.</p>
    <p className="muted">Next up: pull back, take aim, and pop the heart.</p>
    <PrimaryButton onClick={onNext}>I'm ready <span>→</span></PrimaryButton>
  </section>;
}