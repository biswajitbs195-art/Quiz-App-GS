let score = localStorage.getItem("score");
let total = localStorage.getItem("total");

document.getElementById("total").innerText = "Total Questions: " + total;
document.getElementById("correct").innerText = "Correct Answers: " + score;
document.getElementById("score").innerText = "Score: " + score + "/" + total;

function restart() {
  window.location.href = "quiz.html";
}
