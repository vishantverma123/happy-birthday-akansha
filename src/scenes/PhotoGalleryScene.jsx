
import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Camera } from "lucide-react";
import { photos } from "../data/photos.js";
import PrimaryButton from "../components/PrimaryButton.jsx";

function PhotoCard({ photo, index, onClick }) {
  return <motion.button type="button" className="photo-card" style={{ "--tilt": `${[-5, 3, -2, 5][index]}deg`, "--delay": `${index * .12}s` }} onClick={onClick} whileHover={{ y: -8, rotate: 0, scale: 1.03 }} aria-label={`Enlarge photo: ${photo.caption}`}>
    <span className="clothespin" /><span className="photo-frame"><img src={photo.src} alt={photo.caption} onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "flex"; }} />
    {/* <span className="photo-fallback">
      <Camera size={25} />
      <b>A memory goes here</b>
      <small>Add {photo.src.split("/").pop()}</small>
      </span> */}
      </span>
    <span className="photo-caption">{photo.caption}</span><span className="photo-date">{photo.date}</span>
  </motion.button>;
}
export default function PhotoGalleryScene({ photoIndex, setPhotoIndex, onNext }) {
  useEffect(() => {
    if (photoIndex === null) return;
    const onKey = (e) => { if (e.key === "Escape") setPhotoIndex(null); if (e.key === "ArrowRight") setPhotoIndex((photoIndex + 1) % photos.length); if (e.key === "ArrowLeft") setPhotoIndex((photoIndex + photos.length - 1) % photos.length); };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [photoIndex, setPhotoIndex]);
  return <section className="scene gallery-scene">
    <p className="eyebrow">A little trip down memory lane</p><h1>Moments that make us <em>smile.</em></h1><p className="muted">A few snapshots, a thousand stories, and plenty more to come.</p>
    <div className="memory-wall"><div className="memory-rope rope-one" /><div className="memory-rope rope-two" /><div className="photo-grid">{photos.map((photo, i) => <PhotoCard key={photo.id} photo={photo} index={i} onClick={() => setPhotoIndex(i)} />)}</div></div>
    <p className="gallery-tip">Tap a photo to take a closer look ✨</p><PrimaryButton onClick={onNext}>One Last Thing For You ❤️</PrimaryButton>
    <AnimatePresence>{photoIndex !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPhotoIndex(null)}>
      <button className="lightbox-close" onClick={() => setPhotoIndex(null)} aria-label="Close photo"><X /></button>
      <motion.div className="lightbox-card" initial={{ scale: .88, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: .9 }} onClick={(e) => e.stopPropagation()}>
        <img src={photos[photoIndex].src} alt={photos[photoIndex].caption} onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "flex"; }} />
        <span className="lightbox-fallback"><Camera size={34} /><b>Your photo will appear here</b><small>{photos[photoIndex].src}</small></span>
        <p>{photos[photoIndex].caption}</p><div className="lightbox-controls"><button onClick={() => setPhotoIndex((photoIndex + photos.length - 1) % photos.length)}>← Previous</button><button onClick={() => setPhotoIndex((photoIndex + 1) % photos.length)}>Next →</button></div>
      </motion.div>
    </motion.div>}</AnimatePresence>
  </section>;
}