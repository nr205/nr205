"use strict";

// hier komt de bke data, hieronder staat een voorbeeld
const fiches = ["", "", "", "", "", "", "", "", ""];

// wisselbeurt: wie is aan zet
let activeSymbol = "X";

// Score
let score1 = 0;
let score2 = 0;

// Game state
let gameOver = false;

function changeActiveSymbol() {
  if (activeSymbol === "X") {
    activeSymbol = "O";
  } else {
    activeSymbol = "X";
  }
}

function updateScore(winner) {
  if (winner === "X") {
    score1++;
    document.getElementById("score1").innerHTML = score1;
  } else {
    score2++;
    document.getElementById("score2").innerHTML = score2;
  }
}

function isWinner() {
  // Horizontale lijnen
  if(fiches[0] !== "" && fiches[0] === fiches[1] && fiches[1] === fiches[2]) return true;
  if(fiches[3] !== "" && fiches[3] === fiches[4] && fiches[4] === fiches[5]) return true;
  if(fiches[6] !== "" && fiches[6] === fiches[7] && fiches[7] === fiches[8]) return true;
  
  // Verticale lijnen
  if(fiches[0] !== "" && fiches[0] === fiches[3] && fiches[3] === fiches[6]) return true;
  if(fiches[1] !== "" && fiches[1] === fiches[4] && fiches[4] === fiches[7]) return true;
  if(fiches[2] !== "" && fiches[2] === fiches[5] && fiches[5] === fiches[8]) return true;
  
  // Diagonale lijnen
  if(fiches[0] !== "" && fiches[0] === fiches[4] && fiches[4] === fiches[8]) return true;
  if(fiches[2] !== "" && fiches[2] === fiches[4] && fiches[4] === fiches[6]) return true;
}


function isFicheAllowed(id) {
  return fiches[id] === "";
}

function isBoardFull() {
  for (let i = 0; i < fiches.length; i++) {
    if (fiches[i] === "") {
      return false;
    }
  }
  return true;
}

function isDraw() {
  return !isWinner() && isBoardFull();
}

function setFiche(id, fiche) {
  fiches[id] = fiche;
}

function resetGame() {
  // Reset het bord
  for (let i = 0; i < fiches.length; i++) {
    fiches[i] = "";
  }
  
  // Reset game state
  gameOver = false;
  activeSymbol = "X";
  
  // Verberg winbericht
  document.getElementById("winMessage").style.display = "none";
  
  // Ververs het bord
  showFiches();
  updateTurnMessage();
}
