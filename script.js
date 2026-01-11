const questions = [
  {
    question: "Quelle est la capitale du Maroc ?",
    answers: ["Casablanca", "Rabat", "Fès", "Marrakech"],
    correctQuestion: 1,
  },
  {
    question: "Combien font 2 + 2 ?",
    answers: ["3", "4", "5", "6"],
    correctQuestion: 1,
  },
  {
    question: "Quelle couleur a le ciel ?",
    answers: ["Vert", "Bleu", "Rouge", "Jaune"],
    correctQuestion: 1,
  },
  {
    question: "Quel animal est le roi de la jungle ?",
    answers: ["Tigre", "Lion", "Éléphant", "Zèbre"],
    correctQuestion: 1,
  },
  {
    question: "Combien de jours dans une semaine ?",
    answers: ["5", "6", "7", "8"],
    correctQuestion: 2,
  },
  {
    question: "Quelle est la première lettre de l’alphabet ?",
    answers: ["B", "C", "A", "D"],
    correctQuestion: 2,
  },
  {
    question: "Quel fruit est jaune ?",
    answers: ["Pomme", "Fraise", "Banane", "Orange"],
    correctQuestion: 2,
  },
  {
    question: "Combien de minutes dans une heure ?",
    answers: ["30", "45", "60", "90"],
    correctQuestion: 2,
  },
  {
    question: "Quel jour vient après lundi ?",
    answers: ["Dimanche", "Mardi", "Vendredi", "Samedi"],
    correctQuestion: 1,
  },
  {
    question: "Quelle planète est la plus proche du Soleil ?",
    answers: ["Mars", "Vénus", "Mercure", "Jupiter"],
    correctQuestion: 2,
  },
];
let counter = 0;
let compteur = 0;
const questionDiv = document.querySelector(".Newquestion");
const answers = Array.from(document.querySelectorAll(".answer"));
const answer = document.querySelectorAll(".answer");
const suivant = document.querySelector(".suivant");
const Recommence = document.querySelector(".Recommance");
const S = document.querySelector(".score");

// console.log(S);
suivant.addEventListener("click", () => {
  counter++;
  if (counter >= questions.length) {
    suivant.style.display = "none";
    Recommence.style.display = "block";
    S.style.display = "block";
    questionDiv.style.display = "none";
    Score();
  }
  afficherQuestion();
});
Recommence.addEventListener("click", () => {
  location.reload();
});
function afficherQuestion() {
  questionDiv.textContent = questions[counter].question;
  for (let i = 0; i < answers.length; i++) {
    answers[i].textContent = questions[counter].answers[i];
    answers[i].style.background = "";
    answers.forEach((element) => {
      element.disabled = false;
    });
  }
}
function Disabled() {
  answers.forEach((element) => {
    element.disabled = true;
  });
}
//verifier les reponses
answers.forEach((element) =>
  element.addEventListener("click", (ele) => {
    if (ele.target.dataset.index == questions[counter].correctQuestion) {
      ele.target.style.background = "green";
      compteur++;
      Disabled();
    } else {
      ele.target.style.background = "red";
      let correctEle = answers.find(
        (hr) => hr.dataset.index == questions[counter].correctQuestion
      );
      correctEle.style.background = "green";
      Disabled();
    }
  })
);

function Score() {
  S.textContent = `Score: ${compteur}/10`;
}
afficherQuestion();
// add progress and time if click about suivant
function ProgressWtimer() {
  const time = document.getElementById("time");
  const progress = document.querySelector(".progress-enner");
  // const btnStart = document.querySelector(".btn");
  suivant.addEventListener("click", () => {
    let interval = 10;
    countdown = setInterval(() => {
      interval--;
      // console.log(interval);
      let progressWidth = (interval / 10) * 100;
      if (interval >= 0) {
        progress.style.width = progressWidth + "%";
        time.innerHTML = interval + "s";
      } else {
        time.innerHTML = "time Over";
        time.style.color = "red";
        time.style.fontWeight = "bold";
      }
      // time.textContent = `${interval}s`;
    }, 1000);
  });
}
ProgressWtimer();
