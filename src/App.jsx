import React, { useEffect } from "react";
import useBirthdayExperience from "./hooks/useBirthdayExperience.js";
import SceneTransition from "./components/SceneTransition.jsx";
import ProgressIndicator from "./components/ProgressIndicator.jsx";
import CurtainScene from "./scenes/CurtainScene.jsx";
import GiftScene from "./scenes/GiftScene.jsx";
import HeartArrowScene from "./scenes/HeartArrowScene.jsx";
import CelebrationScene from "./scenes/CelebrationScene.jsx";
import BouquetScene from "./scenes/BouquetScene.jsx";
import CakeScene from "./scenes/CakeScene.jsx";
import BalloonScene from "./scenes/BalloonScene.jsx";
import PhotoGalleryScene from "./scenes/PhotoGalleryScene.jsx";
import BirthdayLetterScene from "./scenes/BirthdayLetterScene.jsx";
import TeddyHugScene from "./scenes/TeddyHugScene.jsx";

export default function App() {
  const { state, update, goTo, restart } = useBirthdayExperience();
  useEffect(() => {
    const continueAfterHeart = () => goTo(3);
    window.addEventListener("birthday-heart-complete", continueAfterHeart);
    return () => window.removeEventListener("birthday-heart-complete", continueAfterHeart);
  }, [goTo]);
  const scenes = [
    <CurtainScene opened={state.curtainsOpen} giftOpen={state.giftOpen} onOpenCurtains={() => update({ curtainsOpen: true })} onOpenGift={() => update({ giftOpen: true })} onNext={() => goTo(1)} />,
    <GiftScene onNext={() => goTo(2)} />,
    <HeartArrowScene popped={state.heartPopped} onPop={() => update({ heartPopped: true })} />,
    <CelebrationScene onNext={() => goTo(4)} />,
    <BouquetScene selected={state.selectedFlower} onSelect={(selectedFlower) => update({ selectedFlower })} onNext={() => goTo(5)} />,
    <CakeScene cut={state.cakeCut} onCut={() => update({ cakeCut: true })} onNext={() => goTo(6)} />,
    <BalloonScene popped={state.poppedBalloons} onPop={(index) => update({ poppedBalloons: state.poppedBalloons.includes(index) ? state.poppedBalloons : [...state.poppedBalloons, index] })} onNext={() => goTo(7)} />,
    <PhotoGalleryScene photoIndex={state.photoIndex} setPhotoIndex={(photoIndex) => update({ photoIndex: typeof photoIndex === "function" ? photoIndex(state.photoIndex) : photoIndex })} onNext={() => goTo(8)} />,
    <BirthdayLetterScene opened={state.letterOpen} onOpen={() => update({ letterOpen: true })} onNext={() => goTo(9)} />,
    <TeddyHugScene hugKey={state.hugKey} onHug={() => update({ hugKey: state.hugKey + 1 })} onRestart={restart} />
  ];
  return <div className="app-root">
    {state.scene > 0 && <ProgressIndicator scene={state.scene} />}
    <SceneTransition sceneKey={state.scene}>{scenes[state.scene]}</SceneTransition>
    {state.scene > 0 && state.scene < 9 && <button className="restart-link" onClick={restart} aria-label="Restart birthday experience">↻ Start over</button>}
    <footer className="site-footer">A little birthday magic <span>♥</span></footer>
  </div>;
}