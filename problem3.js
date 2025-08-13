function bestTeam(player1, player2) {
  if (
    typeof player1 !== "object" ||
    typeof player2 !== "object" ||
    player1 === null ||
    player2 === null
  ) {
    return "Invalid";
  }

  let score1 = player1.foul + player1.cardY + player1.cardR;
  let score2 = player2.foul + player2.cardY + player2.cardR;

  if (score1 < score2) {
    return player1.name;
  } else if (score2 < score1) {
    return player2.name;
  } else {
    return "Tie";
  }
}
