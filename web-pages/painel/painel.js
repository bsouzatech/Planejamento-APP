// Carregar nome do usuário salvo no localStorage
const usuario = JSON.parse(localStorage.getItem("usuario"));
if (usuario && usuario.nome) {
  document.getElementById("userGreeting").textContent = usuario.nome;
  document.getElementById("userName").textContent = usuario.nome;
} else {
  document.getElementById("userGreeting").textContent = "Usuário";
  document.getElementById("userName").textContent = "Usuário";
}

// Função de logout
function logout() {
  localStorage.removeItem("usuario");
  localStorage.removeItem("token");
  alert("Você saiu da conta.");
  window.location.href = "../login/login.html";
}
