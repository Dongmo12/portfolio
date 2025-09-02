window.addEventListener("load", function() {
  console.log("Bienvenue sur mon portfolio !");
});

function validateForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (name === "" || email === "" || message === "") {
    alert("Merci de remplir tous les champs !");
    return false;
  }
  alert("Formulaire envoyé avec succès !");
  return true;
}
