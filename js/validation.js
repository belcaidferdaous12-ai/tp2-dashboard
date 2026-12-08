function verifier(champ, message) {

 document.querySelector(`#err-${champ.id}`).textContent = message;

 champ.setAttribute("aria-invalid", message ? "true" : "false");

 return message === "";

}