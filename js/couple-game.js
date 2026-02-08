const questions = [
  {
    q: "หนังเรื่องแรกที่เราดูด้วยกันคือเรื่องอะไร",
    c: ["1.Harry Potter ", "2.Jurassic ", "3.Mononoke"],
    correct: 1,
  },
  {
    q: "เวลาที่คิดถึงกันมากสุดคือเมื่อไหร่",
    c: ["1.ก่อนนอน", "2.ตอนเหนื่อย", "3.ทุกเวลา"],
    correct: 2,
  },
  {
    q: "ถ้าเป็นวันที่ไม่สมบูรณ์ทุกอย่างวุ่นวาย สิ่งไหนที่ทำแล้วฮีลใจเราได้",
    c: ["1.กอดแน่นๆ และไปกินของอร่อย", "2.พาไปกินของอร่อย", "3.ข้อความให้กำลังใจ"],
    correct: 0,
  },
  {
    q: "อะไรคือความสบายใจในทุกวัน",
    c: ["1.การได้คุย", "2.การได้เจอ", "3.การมีเรา"],
    correct: 2,
  },
  {
    q: "อยากตื่นมาแล้วเจออะไรมากที่สุด",
    c: ["1.ข้อความอรุณสวัสดิ์", "2.รอยยิ้ม", "3.เธอ"],
    correct: 2,
  }
];

let index = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const choicesBox = document.getElementById("choices");
const answerHint = document.getElementById("answerHint");
const gameCard = document.getElementById("gameCard");

function renderQuestion() {
  const q = questions[index];
  questionText.textContent = `${index + 1}. ${q.q}`;
  answerHint.textContent = "";
  choicesBox.innerHTML = "";

  q.c.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = choice;
    btn.onclick = () => selectAnswer(i);
    choicesBox.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const q = questions[index];

  if (selected === q.correct) {
    score++;
    answerHint.textContent = " ตอบได้ตรงใจ";
  } else {
    answerHint.textContent = " ไม่เป็นไรนะ";
  }

  answerHint.textContent += " — " + q.explain;

  index++;

  setTimeout(() => {
    if (index < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

function showResult() {
  gameCard.innerHTML = `
    <h2>เล่นจบแล้ว </h2>
    <p class="subtle">คุณได้</p>
    <h6>${score} / ${questions.length} คะแนน</h6>
    <p class="subtle">${resultMessage()}</p>
  `;
}

function resultMessage() {
  if (score === 5) return "เข้ากันได้ดีมาก เหมือนเกิดมาเพื่อกันเลย ";
  if (score >= 3) return "หวานกำลังดี น่ารักมาก ";
  return "ความรักไม่ได้วัดที่คะแนน แต่หัวใจ ";
}

renderQuestion();
