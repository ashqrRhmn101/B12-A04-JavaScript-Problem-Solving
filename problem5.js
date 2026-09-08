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
//   return { finalScore, pass, fail };
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log(resultReport([99, 87, 67, 12, 87]));
console.log(resultReport([99]));
console.log(resultReport(100));
console.log(resultReport([0]));
