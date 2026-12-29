const quiztitle = "Udupi Quiz";
console.log(quiztitle);

const testscores = [-1, 0, 49, 50, 74, 75, 100, 101]

function checkResult(score) {
    if (score < 0 || score > 100) {
        return "Invalid score. Please enter a score between 0 and 100.";
    } else if (score < 50) {
        return "Try again";
    } else if (score < 75) {
        return "Pass";
    }
    return "Distinction";
}

for (const score of testscores) {
    console.log(score + "->" +checkResult(score));
}