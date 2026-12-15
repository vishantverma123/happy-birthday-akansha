import { useCallback, useState } from "react";

const initialState = {
  scene: 0,
  curtainsOpen: false,
  giftOpen: false,
  heartPopped: false,
  selectedFlower: null,
  cakeCut: false,
  poppedBalloons: [],
  photoIndex: null,
  letterOpen: false,
  hugKey: 0
};

export default function useBirthdayExperience() {
  const [state, setState] = useState(initialState);
  const update = useCallback((patch) => setState((current) => ({ ...current, ...patch })), []);
  const goTo = useCallback((scene) => update({ scene }), [update]);
  const restart = useCallback(() => setState({ ...initialState }), []);
  return { state, update, goTo, restart };
}