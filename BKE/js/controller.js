"use strict";

function handleCellClick(event) {
  console.log(event.target.id);

  // controleren of het spel al voorbij is
  if(gameOver) {
    return;
  }

  // eerst controleren of de zet mag
  if (isFicheAllowed(event.target.id)) {
    // eerst fiche bewaren in model
    setFiche(event.target.id, activeSymbol);
    //controlleren of we een winnaar hebben
    if(isWinner()){
      console.log("We have a winner: " +  activeSymbol);
      gameOver = true;
      updateScore(activeSymbol);
      showWinMessage(activeSymbol);
    } else if(isDraw()) {
      console.log("Draw!");
      gameOver = true;
      showDrawMessage();
    }
    // daarna fiches tonen op scherm
    showFiches();
    changeActiveSymbol();
    updateTurnMessage();
  } else {
    console.log("Fiche not allowed at: " + event.target.id);
  }

  console.log(fiches);
}
