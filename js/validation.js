function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

const formConnexion = document.querySelector("#connexion");
const formInscription = document.querySelector("#inscription");

/* Connexion */
if (formConnexion) {
  formConnexion.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = formConnexion.querySelector("#email");
    const mdp = formConnexion.querySelector("#mdp");

    const emailOk = verifier(
      email,
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
        ? ""
        : "Adresse e-mail invalide"
    );
    const mdpOk = verifier(
      mdp,
      mdp.value.length >= 8 && /\d/.test(mdp.value)
        ? ""
        : "8 caractères minimum, dont un chiffre"
    );

    if (emailOk && mdpOk) {
      window.location.href = "dashboard.html";
    }
  });
}

/* Inscription */
if (formInscription) {
  formInscription.addEventListener("submit", (e) => {
    e.preventDefault();

    const nom = formInscription.querySelector("#nom");
    const email = formInscription.querySelector("#email");
    const mdp = formInscription.querySelector("#mdp");
    const confirmation = formInscription.querySelector("#confirmation");

    const nomOk = verifier(
      nom,
      nom.value.trim().length >= 2
        ? ""
        : "Le nom doit contenir au moins 2 caractères"
    );
    const emailOk = verifier(
      email,
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
        ? ""
        : "Adresse e-mail invalide"
    );
    const mdpOk = verifier(
      mdp,
      mdp.value.length >= 8 && /\d/.test(mdp.value)
        ? ""
        : "8 caractères minimum, dont un chiffre"
    );
    const confirmationOk = verifier(
      confirmation,
      confirmation.value === mdp.value
        ? ""
        : "Les mots de passe ne correspondent pas"
    );

    if (nomOk && emailOk && mdpOk && confirmationOk) {
      window.location.href = "dashboard.html";
    }
  });
}
/* Bonus : validation dès que l'utilisateur quitte le champ */
const regles = {
  nom: (c) => c.value.trim().length >= 2 ? "" : "Le nom doit contenir au moins 2 caractères",
  email: (c) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.value.trim()) ? "" : "Adresse e-mail invalide",
  mdp: (c) => c.value.length >= 8 && /\d/.test(c.value) ? "" : "8 caractères minimum, dont un chiffre",
  confirmation: (c) => c.value === document.querySelector("#mdp").value ? "" : "Les mots de passe ne correspondent pas"
};

document.querySelectorAll("form input").forEach((champ) => {
  champ.addEventListener("blur", () => verifier(champ, regles[champ.id](champ)));
});