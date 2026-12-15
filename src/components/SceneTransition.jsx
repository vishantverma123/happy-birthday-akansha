import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function SceneTransition({ sceneKey, children }) {
  return <AnimatePresence mode="wait" initial={false}>
    <motion.main key={sceneKey} className="scene-shell"
      initial={{ opacity: 0, y: 14, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.99 }}
      transition={{ duration: 0.42, ease: "easeOut" }}>
      {children}
    </motion.main>
  </AnimatePresence>;
}