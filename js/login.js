// Compte de démonstration (le TP n'a pas de serveur : la vérification se fait côté navigateur)
const COMPTE_DEMO = { email: "demo@tp3.ma", motDePasse: "123456" };

// Si l'utilisateur est déjà connecté, on l'envoie directement vers la to-do list
if (sessionStorage.getItem("utilisateur")) {
  window.location.href = "todo.html";
}

const formulaire = document.getElementById("form-login");
const champEmail = document.getElementById("email");
const champMdp = document.getElementById("mdp");
const messageErreur = document.getElementById("message-erreur");

formulaire.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = champEmail.value.trim().toLowerCase();
  const mdp = champMdp.value;

  // Vérifications du formulaire
  if (email === "" || mdp === "") {
    messageErreur.textContent = "Veuillez remplir tous les champs.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    messageErreur.textContent = "Adresse e-mail invalide.";
    return;
  }
  if (mdp.length < 6) {
    messageErreur.textContent = "Le mot de passe doit contenir au moins 6 caractères.";
    return;
  }
  if (email !== COMPTE_DEMO.email || mdp !== COMPTE_DEMO.motDePasse) {
    messageErreur.textContent = "E-mail ou mot de passe incorrect.";
    return;
  }

  // Connexion réussie
  sessionStorage.setItem("utilisateur", email);
  window.location.href = "todo.html";
});
