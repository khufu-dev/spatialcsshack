import { Chess } from "./vendor/chess.mjs";
import { createPreview } from "./preview.js";

const game = new Chess();
const files = "abcdefgh";
const ranks = "87654321";
const names = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const symbols = { p: "♟", n: "♞", b: "♝", r: "♜", q: "♛", k: "♚" };
const colors = { w: "White", b: "Black" };
const grid = document.querySelector("#board");
const status = document.querySelector("#status");
const moves = document.querySelector("#moves");
const undo = document.querySelector("#undo");
const promotion = document.querySelector("#promotion");
const buttons = new Map();
const history = [];
const preview = createPreview(document.querySelector("#scene"));
let focused = "e2";
let selected;
let legal = [];
let position = initialPosition();

function modelName(color, type) {
  return `piece_${names[type]}_${colors[color].toLowerCase()}`;
}

function initialPosition() {
  return new Map(game.board().flat().filter(Boolean).map(({ square, color, type }) =>
    [square, { id: square, name: modelName(color, type) }]));
}

function moveModel(move) {
  const next = new Map(position);
  const { from, to, color, promotion } = move;
  const piece = next.get(from);
  next.set(to, promotion ? { ...piece, name: modelName(color, promotion) } : piece);
  next.delete(from);

  if (move.isEnPassant()) next.delete(to[0] + from[1]);
  if (move.isKingsideCastle() || move.isQueensideCastle()) {
    const rank = from[1];
    const [rookFrom, rookTo] = move.isKingsideCastle() ? [`h${rank}`, `f${rank}`] : [`a${rank}`, `d${rank}`];
    next.set(rookTo, next.get(rookFrom));
    next.delete(rookFrom);
  }
  position = next;
}

function createBoard() {
  for (const rank of ranks) {
    const row = document.createElement("div");
    row.setAttribute("role", "row");
    for (const [index, file] of Array.from(files).entries()) {
      const square = file + rank;
      const cell = document.createElement("div");
      const button = document.createElement("button");
      const piece = document.createElement("span");
      cell.setAttribute("role", "gridcell");
      button.type = "button";
      button.dataset.square = square;
      button.tabIndex = square === focused ? 0 : -1;
      button.classList.toggle("dark", (index + Number(rank)) % 2 === 1);
      piece.className = "piece";
      piece.setAttribute("aria-hidden", "true");
      button.append(piece);
      if (rank === "1") button.append(coordinate("file", file));
      if (file === "a") button.append(coordinate("rank", rank));
      cell.append(button);
      row.append(cell);
      buttons.set(square, { button, piece });
    }
    grid.append(row);
  }
}

function coordinate(className, value) {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = value;
  span.setAttribute("aria-hidden", "true");
  return span;
}

function focusSquare(square, moveFocus = false) {
  buttons.get(focused).button.tabIndex = -1;
  focused = square;
  const { button } = buttons.get(focused);
  button.tabIndex = 0;
  if (moveFocus) button.focus();
}

function renderBoard() {
  const last = history.at(-1)?.move;
  const destinations = new Set(legal.map(move => move.to));
  const check = game.isCheck();

  for (const [square, { button, piece }] of buttons) {
    const value = game.get(square);
    const label = value ? `${colors[value.color]} ${names[value.type]}` : "empty";
    const destination = destinations.has(square);
    piece.textContent = value ? `${symbols[value.type]}\uFE0E` : "";
    piece.classList.toggle("white", value?.color === "w");
    button.setAttribute("aria-label", `${square}, ${label}${destination ? ", legal move" : ""}`);
    button.setAttribute("aria-pressed", square === selected);
    button.classList.toggle("legal", destination);
    button.classList.toggle("last", square === last?.from || square === last?.to);
    button.classList.toggle("check", check && value?.color === game.turn() && value.type === "k");
  }
}

function gameStatus() {
  const turn = game.turn();
  if (game.isCheckmate()) return `Checkmate. ${colors[turn === "w" ? "b" : "w"]} wins.`;
  if (game.isStalemate()) return "Draw by stalemate.";
  if (game.isInsufficientMaterial()) return "Draw by insufficient material.";
  if (game.isThreefoldRepetition()) return "Draw by threefold repetition.";
  if (game.isDrawByFiftyMoves()) return "Draw by the fifty-move rule.";
  return `${colors[turn]} to move.${game.isCheck() ? " Check." : ""}`;
}

function renderGame(animate = false) {
  selected = undefined;
  legal = [];
  renderBoard();
  status.textContent = gameStatus();
  undo.disabled = !history.length;
  document.querySelector("#no-moves").hidden = Boolean(history.length);
  moves.replaceChildren();
  for (let i = 0; i < history.length; i += 2) {
    const item = document.createElement("li");
    item.textContent = [history[i], history[i + 1]].filter(Boolean).map(({ move }) => move.san).join("    ");
    moves.append(item);
  }
  moves.scrollTop = moves.scrollHeight;
  preview.show(position, animate);
}

function choosePromotion() {
  return new Promise(resolve => {
    promotion.returnValue = "";
    promotion.addEventListener("close", () => resolve(promotion.returnValue), { once: true });
    promotion.showModal();
  });
}

grid.addEventListener("click", async event => {
  const button = event.target.closest("button[data-square]");
  if (!button || game.isGameOver()) return;
  const square = button.dataset.square;
  focusSquare(square);
  const destination = legal.find(move => move.to === square);

  if (destination) {
    const upgrade = destination.promotion ? await choosePromotion() : undefined;
    if (destination.promotion && !upgrade) return;
    const move = game.move({ from: selected, to: square, promotion: upgrade });
    history.push({ move, position });
    moveModel(move);
    renderGame(true);
    return;
  }

  selected = square !== selected && game.get(square)?.color === game.turn() ? square : undefined;
  legal = selected ? game.moves({ square: selected, verbose: true }) : [];
  renderBoard();
});

grid.addEventListener("keydown", event => {
  const square = event.target.closest("button")?.dataset.square;
  if (!square) return;
  const directions = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  const direction = directions[event.key];
  if (direction) {
    event.preventDefault();
    const file = files[files.indexOf(square[0]) + direction[0]];
    const rank = ranks[ranks.indexOf(square[1]) + direction[1]];
    if (file && rank) focusSquare(file + rank, true);
  } else if (event.key === "Escape" && selected) {
    selected = undefined;
    legal = [];
    renderBoard();
  }
});

undo.addEventListener("click", () => {
  if (!history.length) return;
  const { move, position: previous } = history.pop();
  game.undo();
  position = previous;
  focusSquare(move.from, history.length === 0);
  renderGame(true);
});

document.querySelector("#reset").addEventListener("click", () => {
  game.reset();
  position = initialPosition();
  history.length = 0;
  focusSquare("e2");
  renderGame();
});

createBoard();
renderGame();
