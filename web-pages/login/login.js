const API_URL = "http://localhost:3000/usuarios";

// LOGIN
async function validarLogin() {
  const email = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (!email || !senha) return alert("⚠️ Preencha todos os campos!");

  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha })
  });

  const data = await response.json();

  if (!response.ok) return alert("❌ " + (data.error || "Login inválido"));

  localStorage.setItem("token", data.token);
  localStorage.setItem("usuario", JSON.stringify(data.usuario));

  alert("✅ Login realizado com sucesso!");
  window.location.href = "/painel/index.html"; // Ajustar para o painel real
}

// CADASTRO
async function criarConta() {
  const nome = document.getElementById("novoUsuario").value.trim();
  const email = document.getElementById("novoEmail").value.trim();
  const senha = document.getElementById("novaSenha").value.trim();
  const confirmar = document.getElementById("confirmarSenha").value.trim();

  if (!nome || !email || !senha || !confirmar)
    return alert("⚠️ Preencha todos os campos!");

  if (senha !== confirmar) return alert("❌ As senhas não coincidem!");

  const response = await fetch(`${API_URL}/registro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, senha })
  });

  if (!response.ok) return alert("❌ Erro ao criar conta!");

  alert("✅ Conta criada com sucesso!");
  mostrarLogin();
}

// ALTERAÇÃO ENTRE TELA LOGIN/CADASTRO
function mostrarCadastro() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("cadastroForm").style.display = "block";
}

function mostrarLogin() {
  document.getElementById("cadastroForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
}
