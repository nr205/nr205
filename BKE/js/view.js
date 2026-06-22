"use strict";

const cells = document.querySelectorAll(".cells div");

function bindCells() {
  for (let i = 0; i < cells.length; i++) {
    cells[i].addEventListener("click", handleCellClick);
  }
}

function showFiches() {
  for (let c = 0; c < cells.length; c++) {
    cells[c].innerHTML = fiches[c];
  }
}

function updateTurnMessage() {
  const turnMsg = document.getElementById("turnMessage");
  const symbol = activeSymbol === "X" ? "X" : "O";
  const player = activeSymbol === "X" ? "1" : "2";
  turnMsg.innerHTML = "Beurt: Player " + player + " (" + symbol + ")";
}

function showWinMessage(winner) {
  const winMsg = document.getElementById("winMessage");
  winMsg.innerHTML = "Speler " + winner + " heeft gewonnen! Klik hier om verder te spelen.";
  winMsg.style.display = "block";
  winMsg.style.cursor = "pointer";
}

function showDrawMessage() {
  const winMsg = document.getElementById("winMessage");
  winMsg.innerHTML = "Gelijkspel! Klik hier om verder te spelen.";
  winMsg.style.display = "block";
  winMsg.style.cursor = "pointer";
}
