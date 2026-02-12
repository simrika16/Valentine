const envelopePage = document.getElementById("envelopePage");
const questionPage = document.getElementById("questionPage");
const resultPage = document.getElementById("resultPage");

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

function openEnvelope() {
  envelopePage.classList.remove("active");
  questionPage.classList.add("active");
}

yesBtn.addEventListener("click", () => {
  questionPage.classList.remove("active");
  resultPage.classList.add("active");
});

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});
