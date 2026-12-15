import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Gift } from "lucide-react";
import PrimaryButton from "../components/PrimaryButton.jsx";
import Confetti from "../components/Confetti.jsx";

export default function CurtainScene({ opened, giftOpen, onOpenCurtains, onOpenGift, onNext }) {
  return <section className="scene curtain-scene">
    <div className="curtain-stage">
      <div className={`curtain curtain-left ${opened ? "curtain-open" : ""}`} />
      <div className={`curtain curtain-right ${opened ? "curtain-open" : ""}`} />
      {!opened && <div className="curtain-content">
        <p className="eyebrow light">A tiny little surprise</p>
        <h1>Something lovely<br /><em>is waiting for you…</em></h1>
        <p className="muted-light">Go on, open it. This one's made just for you.</p>
        <PrimaryButton onClick={onOpenCurtains}>Open Your Surprise <span>✦</span></PrimaryButton>
      </div>}
      {opened && <div className="reveal-content">
        <Confetti count={30} />
        <p className="eyebrow">A day made brighter</p>
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .25 }}>Happy Birthday,<br /><em>Akanksha!</em></motion.h1>
        <p className="script-line">A little birthday adventure, just for you.</p>
        <motion.button className={`gift-illustration ${giftOpen ? "gift-open" : ""}`} onClick={onOpenGift} aria-label="Open birthday gift" whileHover={{ y: -5, rotate: -2 }} whileTap={{ scale: .94 }}>
          <span className="gift-bow bow-one" /><span className="gift-bow bow-two" /><span className="gift-lid" /><span className="gift-box"><i /></span><span className="gift-spark">✧</span>
        </motion.button>
        {!giftOpen ? <p className="gift-hint">There's something special waiting for you <span>↑</span></p> :
          <PrimaryButton onClick={onNext}>Open the next surprise <span>→</span></PrimaryButton>}
        <div className="small-note"><Gift size={15} /> Made with a little extra love</div>
      </div>}
    </div>
  </section>;
}