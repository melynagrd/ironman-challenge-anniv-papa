// --- DONNEES DU JEU ---
const personnages = [
  {
    id: 1,
    nom: "Le touriste",
    surnom: "Pascal Girod",
    citation: "« Pour mes 50 ans, j’ai décidé de m’inscrire à un Ironman » (Pascal Girod, quelques mois auparavant)",
    objectif: "Finir un Ironman sans jamais réaliser les distances réelles pendant les entraînements",
    photo: "assets/img/touriste.jpg",
    question: "Pourquoi Pascal s'est-il inscrit à un Ironman ?",
    reponses: ["Pour se lancer un challenge", "Parce que sur Insta / Facebook, ça n'a pas l'air si difficile", "Pour porter des cuissards de vélo", "Parce que y'avait plus de place pour l'UTMB"],
    bonne: 0
  },
  {
    id: 2,
    nom: "Le nageur",
    surnom: "La petite sirène",
    citation: "« J’ai oublié de m’entraîner en eau vive » (Pascal Girod, sur la ligne de départ)",
    objectif: "Nager 3,8 km sans se noyer",
    photo: "assets/img/nageur.jpeg",
    question: "Quelle nage Pascal a-t-il pratiqué pour parcourir cette distance ?",
    reponses: ["Le crawl comme quasiment tout le monde", "En s’accrochant à un bateau", "La brasse pour ne pas se noyer", "Toutes les nages existantes parce qu’il n’a pas arrêté de s’entraîner pendant 1 an"],
    bonne: 2
  },
  {
    id: 3,
    nom: "Le cycliste",
    surnom: "Flash McQueen",
    citation: "« Le parcours vélo était censé être plat… » (Pascal Girod, pendant une montée)",
    objectif: "Pédaler 180 km sans tomber",
    photo: "assets/img/cycliste.jpeg",
    question: "Par qui Pascal était-il escorté pendant son petit tour à vélo ?",
    reponses: ["Le peloton du Tour de France", "La police", "On ne sait pas, y’a pas de rétro sur un vélo", "Un groupe de papis pendant leur sortie du dimanche"],
    bonne: 1
  },
  {
    id: 4,
    nom: "Le coureur",
    surnom: "Usain Bolt",
    citation: "« J’ai mangé un peu trop de Twix » (Pascal Girod, le ventre plein)",
    objectif: "Courir un marathon, parce que c’était pas suffisant",
    photo: "assets/img/coureur.jpeg",
    question: "Qu’est-ce qui a motivé Pascal à finir son marathon avant le temps imparti ?",
    reponses: ["Le masseur prévu pour les finishers", "Les ravitos étaient fermés et il n'avait plus de collation", "La super nuit dans un hôtel 5 étoiles qui l’attendait", "Une dame qui lui a dit « allez allez, il reste plus que 2 minutes avant la fin » (c’était faux, il en restait plus)"],
    bonne: 3
  },
  {
    id: 5,
    nom: "Le finisher",
    surnom: "Ironman",
    citation: "Aucune phrase de la part de Pascal Girod parce que les derniers kilomètres étaient de trop",
    objectif: "Passer la ligne d’arrivée avant le temps imparti",
    photo: "assets/img/finisher.jpeg",
    question: "Quelle récompense Pascal a-t-il gagné après avoir parcouru autant de kilomètres, fait du sport pendant 16 heures et dépensé beaucoup d’argent ?",
    reponses: ["Un poster du super-héros Ironman, Tony Stark", "Une médaille de finisher", "Un voyage tous frais payé", "Un sponsor à vie"],
    bonne: 1
  }
];

let currentIndex = 0;
let selectedAnswer = null;
let completed = [];

// --- DOM ELEMENTS ---
const pages = document.querySelectorAll(".page");
const intro = document.getElementById("intro");
const choose = document.getElementById("choose");
const quiz = document.getElementById("quiz");
const finalPage = document.getElementById("final");
const navbar = document.querySelector(".navbar");

// --- INTRO -> CHOIX via bouton Go !
document.getElementById("btn-intro").onclick = () => {
  intro.style.display = "none";    // on cache complètement l'intro
  choose.classList.add("active");   // on affiche la page choix
  navbar.style.display = "block";   // afficher la navbar
  renderCharacters();
  window.scrollTo(0, 0); // ⬅️ retour en haut
};


// --- RENDER PERSONNAGES
function renderCharacters() {
  const container = document.querySelector(".characters");
  container.innerHTML = "";
  personnages.forEach((p, i) => {
    const div = document.createElement("div");
    div.classList.add("character");
    if (i === completed.length) div.classList.add("active");
    if (completed.includes(p.id)) div.classList.add("completed");
    let couleurTexte;
    if (completed.includes(p.id)) {
      couleurTexte = "#00798f";       // complétée
    } else if (i === completed.length) {
      couleurTexte = "#f69c26";       // active
    } else {
      couleurTexte = "#000000";       // locked / pas déverrouillée
    }

div.innerHTML = `<img src="${p.photo}" alt="${p.nom}"><p style="color: ${couleurTexte}; font-weight: bold;">${p.nom} ${completed.includes(p.id) ? "✅" : ""}</p>`;

    if (i === completed.length) {
      div.onclick = () => startQuiz(p);
    }
    container.appendChild(div);
  });
}

// --- LANCER UN QUIZ
function startQuiz(perso) {
  choose.classList.remove("active");
  quiz.classList.add("active");
  window.scrollTo(0, 0); // ⬅️ retour en haut
  document.getElementById("quiz-photo").src = perso.photo;
  document.getElementById("quiz-nom").innerText = perso.nom;
  document.getElementById("quiz-surnom").innerHTML = `<span class="label">Surnom = </span><span class="value">${perso.surnom}</span>`;
  document.getElementById("quiz-citation").innerHTML = `<span class="label">Citation = </span><span class="value">${perso.citation}</span>`;
  document.getElementById("quiz-objectif").innerHTML = `<span class="label">Objectif = </span><span class="value">${perso.objectif}</span>`;
  document.getElementById("quiz-question-text").innerText = perso.question;
  const answersDiv = document.getElementById("quiz-answers");
  answersDiv.innerHTML = "";
  perso.reponses.forEach((r, i) => {
    const ans = document.createElement("div");
    ans.innerText = r;
    ans.onclick = () => {
      document.querySelectorAll("#quiz-answers div").forEach(d => d.classList.remove("selected"));
      ans.classList.add("selected");
      selectedAnswer = i;
    };
    answersDiv.appendChild(ans);
  });

  document.getElementById("quiz-validate").onclick = () => validateAnswer(perso);
}

// --- VALIDER REPONSE
function validateAnswer(perso) {
  const feedback = document.getElementById("quiz-feedback");
  if (selectedAnswer === perso.bonne) {
    completed.push(perso.id);
    quiz.classList.remove("active");
    if (completed.length === personnages.length) {
      finalPage.classList.add("active");
      window.scrollTo(0, 0); // ⬅️ retour en haut
    } else {
      choose.classList.add("active");
      renderCharacters();
      window.scrollTo(0, 0); // ⬅️ retour en haut
    }
    feedback.innerText = "";
  } else {
    feedback.innerText = "❌ Mauvaise réponse, réessayez !";
    feedback.classList.add("error");
  }
}
