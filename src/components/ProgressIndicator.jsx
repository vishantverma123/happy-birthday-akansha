import React, { useEffect } from "react";

const labels = ["Curtains", "Gift", "Heart", "Yay!", "Flowers", "Cake", "Balloons", "Memories", "Letter", "Hug"];
export default function ProgressIndicator({ scene }) {
  return <div className="progress-indicator" aria-label={`Scene ${scene + 1} of 10`}>
    <span>{String(scene + 1).padStart(2, "0")} / 10</span><span className="progress-name">{labels[scene]}</span>
    <div className="progress-track"><i style={{ width: `${((scene + 1) / 10) * 100}%` }} /></div>
  </div>;
}