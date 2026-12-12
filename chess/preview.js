const files = "abcdefgh";
const motionPreference = matchMedia("(prefers-reduced-motion: no-preference)");

function squareCoordinates(square) {
  return [files.indexOf(square[0]) - 3.5, 4.5 - Number(square[1])];
}

function modelUrl(name) {
  return new URL(`./spatial-models/${name}.glb`, import.meta.url).href;
}

function setCoordinates(model, end, square) {
  const [file, rank] = squareCoordinates(square);
  model.style.setProperty(`--${end}-file`, file);
  model.style.setProperty(`--${end}-rank`, rank);
}

function placeModel(model, square) {
  setCoordinates(model, "to", square);
  model.dataset.square = square;
}

function playMotion(piece, effect) {
  const { model } = piece;
  model.dataset.motion = effect;
  const finished = Promise.allSettled(model.getAnimations().map(animation => animation.finished));
  piece.motion = finished;
  void finished.then(() => {
    if (piece.motion !== finished) return;
    piece.motion = undefined;
    if (effect === "crushed") model.hidden = true;
    delete model.dataset.motion;
  });
}

function waitForModel(model) {
  const listener = new AbortController();
  return new Promise((resolve, reject) => {
    // The polyfill reports a load failure with an error event rather than rejecting ready.
    model.addEventListener("error", event => reject(event.detail ?? new Error(`Could not load ${model.src}`)),
      { once: true, signal: listener.signal });
    model.ready.then(resolve, reject);
  }).finally(() => listener.abort());
}

async function changeModel(piece, name) {
  const { model } = piece;
  piece.name = name;
  // Let the pawn finish moving before replacing it with the promoted mesh.
  await Promise.allSettled(model.getAnimations().map(animation => animation.finished));
  if (piece.name === name && model.src !== modelUrl(name)) {
    model.src = modelUrl(name);
    waitForModel(model).catch(error => console.warn("Could not load chess piece.", error));
  }
}

async function loadModels(scene, initialPosition) {
  if (!("HTMLModelElement" in window)) {
    await import("../scripts/model-element-polyfill.js");
    scene.dataset.polyfill = "";
  }

  const pieces = new Map();
  let previous = new Set();
  const board = document.createElement("model");
  board.src = modelUrl("board");
  scene.append(board);

  function show(position, animate = false) {
    const active = new Set([...position.values()].map(piece => piece.id));
    const motion = animate && motionPreference.matches;
    const captured = motion ? [...previous].find(id => !active.has(id)) : undefined;
    const victim = pieces.get(captured);

    for (const [id, piece] of pieces) {
      if (piece.motion) {
        piece.motion = undefined;
        delete piece.model.dataset.motion;
        // Reset the keyframe animation before the same piece can start another.
        piece.model.getAnimations();
      }
      piece.model.hidden = !active.has(id) && id !== captured;
    }

    for (const [square, { id, name }] of position) {
      const piece = pieces.get(id);
      if (piece) {
        const { model } = piece;
        if (model.dataset.square !== square) {
          setCoordinates(model, "from", model.dataset.square);
          placeModel(model, square);
          if (motion) {
            // En passant strikes the pawn on its own square before landing.
            setCoordinates(model, "impact", victim?.model.dataset.square ?? square);
            playMotion(piece, victim ? "strike" : "hop");
          }
        }
        if (piece.name !== name) void changeModel(piece, name);
      } else {
        const model = document.createElement("model");
        placeModel(model, square);
        model.src = modelUrl(name);
        scene.append(model);
        pieces.set(id, { model, name });
      }
    }
    if (victim) playMotion(victim, "crushed");
    previous = active;
  }

  show(initialPosition);
  try {
    await Promise.all([board, ...Array.from(pieces.values(), piece => piece.model)].map(waitForModel));
    return show;
  } catch (error) {
    for (const model of scene.querySelectorAll("model")) model.remove();
    throw error;
  }
}

export function createPreview(scene) {
  const message = scene.querySelector("p");
  let show;
  let loading;
  let latest;

  return {
    show(position, animate = false) {
      latest = position;
      if (show) {
        show(position, animate);
      } else if (!loading) {
        scene.dataset.loading = "";
        loading = loadModels(scene, position).then(update => {
          show = update;
          message.hidden = true;
          delete scene.dataset.loading;
          show(latest);
        }).catch(error => {
          delete scene.dataset.loading;
          message.textContent = "The 3D view is unavailable. You can still play below.";
          console.warn("Could not render the 3D chessboard.", error);
        });
      }
    },
  };
}
