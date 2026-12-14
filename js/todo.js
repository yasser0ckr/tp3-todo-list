// Protection de la page : sans connexion, retour à la page de connexion
const utilisateur = sessionStorage.getItem("utilisateur");
if (!utilisateur) {
  window.location.href = "login.html";
}

const CLE_STOCKAGE = "taches_" + utilisateur;

const formulaire = document.getElementById("form-tache");
const champTexte = document.getElementById("texte-tache");
const liste = document.getElementById("liste-taches");
const compteur = document.getElementById("compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");

document.getElementById("nom-utilisateur").textContent = utilisateur;

let taches = chargerTaches();
let filtreActif = "toutes";

// ---------- Stockage (localStorage) ----------
function chargerTaches() {
  try {
    return JSON.parse(localStorage.getItem(CLE_STOCKAGE)) || [];
  } catch (e) {
    return [];
  }
}

function sauvegarderTaches() {
  try {
    localStorage.setItem(CLE_STOCKAGE, JSON.stringify(taches));
  } catch (e) {
    // stockage indisponible : la liste reste en mémoire
  }
}

// ---------- Affichage ----------
function afficherTaches() {
  liste.innerHTML = "";

  const visibles = taches.filter(function (t) {
    if (filtreActif === "a-faire") return !t.terminee;
    if (filtreActif === "terminees") return t.terminee;
    return true;
  });

  if (visibles.length === 0) {
    const vide = document.createElement("li");
    vide.className = "vide";
    vide.textContent = "Aucune tâche à afficher.";
    liste.appendChild(vide);
  }

  visibles.forEach(function (tache) {
    const li = document.createElement("li");
    if (tache.terminee) li.classList.add("terminee");

    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    caseACocher.addEventListener("change", function () {
      tache.terminee = caseACocher.checked;
      sauvegarderTaches();
      afficherTaches();
    });

    const texte = document.createElement("span");
    texte.textContent = tache.texte; // textContent évite l'injection de HTML

    const btnSupprimer = document.createElement("button");
    btnSupprimer.className = "supprimer";
    btnSupprimer.title = "Supprimer";
    btnSupprimer.textContent = "✕";
    btnSupprimer.addEventListener("click", function () {
      taches = taches.filter(function (t) { return t.id !== tache.id; });
      sauvegarderTaches();
      afficherTaches();
    });

    li.append(caseACocher, texte, btnSupprimer);
    liste.appendChild(li);
  });

  const restantes = taches.filter(function (t) { return !t.terminee; }).length;
  compteur.textContent = restantes + (restantes > 1 ? " tâches restantes" : " tâche restante");
}

// ---------- Événements ----------
formulaire.addEventListener("submit", function (e) {
  e.preventDefault();
  const texte = champTexte.value.trim();
  if (texte === "") return;

  taches.push({ id: Date.now(), texte: texte, terminee: false });
  sauvegarderTaches();
  champTexte.value = "";
  afficherTaches();
});

boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    boutonsFiltre.forEach(function (b) { b.classList.remove("actif"); });
    bouton.classList.add("actif");
    filtreActif = bouton.dataset.filtre;
    afficherTaches();
  });
});

document.getElementById("btn-vider").addEventListener("click", function () {
  taches = taches.filter(function (t) { return !t.terminee; });
  sauvegarderTaches();
  afficherTaches();
});

document.getElementById("btn-deconnexion").addEventListener("click", function () {
  sessionStorage.removeItem("utilisateur");
  window.location.href = "login.html";
});

afficherTaches();
