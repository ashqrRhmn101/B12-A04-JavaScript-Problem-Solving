function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  const fine = fare + fare * (20 / 100) + 30;
  return fine;
}

function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  return str.split(" ").join("").toUpperCase();
}

function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }

  if (
    player1.foul + player1.cardY + player1.cardR ===
    player2.foul + player2.cardY + player2.cardR
  ) {
    return "Tie";
  }
  if (
    player1.foul + player1.cardY + player1.cardR <
    player2.foul + player2.cardY + player2.cardR
  ) {
    return player1.name;
  } else {
    return player2.name;
  }
}

function isSame(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

function resultReport(marks) {
  if (!Array.isArray(marks)) {
    return "Invalid";
  }
  if (marks.length === 0) {
    return { finalScore: 0, pass: 0, fail: 0 };
  }
  let finalScore = 0;
  let pass = 0;
  let fail = 0;

  for (let x = 0; x < marks.length; x++) {
    finalScore += marks[x] / marks.length;
    if (marks[x] >= 40) {
      pass++;
    } else {
      fail++;
    }
  }
  return { finalScore: Math.round(finalScore), pass: pass, fail: fail };
}
