const scene = document.querySelector(".orbit-scene");
const controls = document.querySelector(".controls");
const pause = controls.querySelector("button");
const speed = controls.querySelector("select");
const orbits = [...scene.querySelectorAll(".orbiter")]
  .flatMap(orbiter => orbiter.getAnimations?.() ?? [])
  .filter(animation => animation.animationName === "revolve");

if (orbits.length) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function setPaused(paused) {
    scene.dataset.motion = paused ? "paused" : "running";
    pause.textContent = paused ? "Resume" : "Pause";
  }

  function setSpeed() {
    for (const orbit of orbits) orbit.updatePlaybackRate(Number(speed.value));
  }

  setPaused(reducedMotion.matches);
  setSpeed();
  reducedMotion.addEventListener("change", event => setPaused(event.matches));
  pause.addEventListener("click", () => setPaused(scene.dataset.motion !== "paused"));
  speed.addEventListener("change", setSpeed);
  controls.hidden = false;
}

if (!("HTMLModelElement" in window)) {
  await import("../scripts/model-element-polyfill.js");
}
