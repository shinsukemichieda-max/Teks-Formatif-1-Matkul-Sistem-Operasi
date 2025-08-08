let currentQuestion = 0;
let score = 0;
let questions = [];

fetch("data/soal.json")
  .then(response => response.json())
  .then(data => {
    questions = data;
    showQuestion();
  });

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").textContent = q.pertanyaan;
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  q.pilihan.forEach(pilihan => {
    const btn = document.createElement("button");
    btn.textContent = pilihan;
    btn.onclick = () => checkAnswer(pilihan);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(jawaban) {
  const benar = questions[currentQuestion].jawaban === jawaban;
  if (benar) score++;
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const container = document.getElementById("quiz-container");
  const scorePercent = (score / questions.length) * 100;
  let emoji = "";
  let message = "";

  if (scorePercent >= 80) {
    emoji = "🎉😄";
    message = "Hebat! Kamu luar biasa!";
  } else if (scorePercent >= 50) {
    emoji = "🙂👍";
    message = "Lumayan! Masih bisa ditingkatkan.";
  } else {
    emoji = "😢💔";
    message = "Yah, jangan sedih. Coba lagi ya!";
  }

  container.innerHTML = `
    <div class="result-box ${scorePercent >= 80 ? 'good' : scorePercent >= 50 ? 'medium' : 'bad'}">
      <div class="emoji">${emoji}</div>
      <h2>Skor Akhir: ${score} dari ${questions.length}</h2>
      <p>${message}</p>
      <button onclick="location.href='index.html'">Coba Lagi</button>
    </div>
  `;
}

function toggleTheme() {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
}

window.onload = () => {
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
  }
};
