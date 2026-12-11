const scene = document.querySelector(".orbit-scene");
const controls = document.querySelector(".controls");
const pause = controls.querySelector("button");
const speed = controls.querySelector("select");
await showModels();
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

async function showModels() {
  const models = [...scene.querySelectorAll("model")];
  if (typeof HTMLModelElement === "function") return;

  try {
    await import("./vendor/model-viewer.min.js");
  } catch {
    return;
  }

  for (const model of models) {
    const viewer = document.createElement("model-viewer");
    viewer.className = model.className;
    viewer.alt = model.getAttribute("aria-label");
    viewer.setAttribute("interaction-prompt", "none");
    viewer.setAttribute("loading", "eager");
    viewer.src = model.getAttribute("src");
    model.replaceWith(viewer);
  }
}
