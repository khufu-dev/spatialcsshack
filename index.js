let raisedCard = null;

document.addEventListener("click", (event) => {
  const card = event.target.closest(".exhibits > button");

  if (card === raisedCard) return;

  raisedCard?.setAttribute("aria-pressed", "false");
  card?.setAttribute("aria-pressed", "true");
  raisedCard = card;
});
