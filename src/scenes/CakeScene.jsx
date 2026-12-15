import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Cake as CakeIcon } from "lucide-react";
import Confetti from "../components/Confetti.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
export default function CakeScene({ cut, onCut, onNext }) {
  return <section className="scene centered-scene cake-scene">
    <p className="eyebrow">Make a wish</p><h1>Make a wish! <em>🎂</em></h1><p className="muted">Close your eyes for a second and wish for something wonderful.</p>
    <div className={`cake-stage ${cut ? "cake-is-cut" : ""}`}>
      {cut && <Confetti count={22}/>}
      <div className="cake-plate"/>
      <motion.div className="cake-whole" animate={cut ? { x: -12, rotate: -1 } : { y: [0, -3, 0] }} transition={cut ? { duration: .5 } : { duration: 2.8, repeat: Infinity }}>
        <div className="candle-row">{[0,1,2,3].map((n)=><span className="candle" key={n}><i/></span>)}</div>
        <div className="cake-top"><b>♥</b><i/><i/><i/><i/><i/></div><div className="cake-layer cake-layer-top"/><div className="icing-drips"><i/><i/><i/><i/><i/><i/><i/></div><div className="cake-layer cake-layer-bottom"/><div className="cake-sprinkles">{Array.from({length:16},(_,i)=><i key={i} style={{"--n":i}}/>)}</div>
      </motion.div>
      {cut && <motion.div className="cake-slice" initial={{ x: 0, y: 0, rotate: 0, opacity: .2 }} animate={{ x: 115, y: 18, rotate: 14, opacity: 1 }} transition={{ type: "spring", stiffness: 90, damping: 13 }}><div/><span/></motion.div>}
      {!cut && <div className="cake-knife" aria-hidden="true">╱</div>}
    </div>
    {!cut ? <button className="text-action" onClick={onCut}><CakeIcon size={18}/> Tap here to cut your slice!</button> : <><motion.p className="script-line" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>This is just for you ❤️</motion.p><PrimaryButton onClick={onNext}>Save Room for More Surprises <span>→</span></PrimaryButton></>}
  </section>;
}