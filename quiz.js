let index = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("progress").innerText =
    `Question ${index + 1} / ${quizData.length}`;

  document.getElementById("question").innerText = quizData[index].question;

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  quizData[index].options.forEach((option) => {
    let btn = document.createElement("button");
    btn.innerText = option;

    btn.onclick = function () {
      if (option === quizData[index].correct) {
        score++;
      }
      nextQuestion();
    };

    optionsDiv.appendChild(btn);
  });
}

function nextQuestion() {
  index++;
  if (index < quizData.length) {
    loadQuestion();
  } else {
    localStorage.setItem("score", score);
    localStorage.setItem("total", quizData.length);
    window.location.href = "result.html";
  }
}

loadQuestion();
