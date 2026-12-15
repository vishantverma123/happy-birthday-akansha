import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Heart, MailOpen } from "lucide-react";
import { birthdayLetter } from "../data/messages.js";
import PrimaryButton from "../components/PrimaryButton.jsx";
export default function BirthdayLetterScene({ opened, onOpen, onNext }) {
  return <section className="scene letter-scene"><p className="eyebrow">A few words from the heart</p><h1>A little note, <em>for you.</em></h1>
    {!opened ? <motion.div className="envelope" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}><div className="envelope-paper"><Heart fill="currentColor" size={24}/><p>To Akanksha, on your special day</p></div><div className="envelope-flap"/><div className="envelope-front"/></motion.div> :
      <motion.article className="letter-paper" initial={{ opacity: 0, y: 18, rotate: 1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .5 }}>
        <div className="letter-stamp">with<br/>love ♥</div><p className="script-line">Dear Akanksha,</p>{birthdayLetter.split("\n\n").map((paragraph, i) => <p key={i}>{paragraph}</p>)}<p className="letter-signoff">Always cheering for you, <span>♥</span></p>
      </motion.article>}
    {!opened ? <><p className="muted">There's something I wanted to tell you properly.</p><PrimaryButton onClick={onOpen}><MailOpen size={17}/> Read My Birthday Message 💌</PrimaryButton></> :
      <PrimaryButton onClick={onNext}>Ready for Your Birthday Hug? 🧸</PrimaryButton>}
  </section>;
}