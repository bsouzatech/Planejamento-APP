function buscarProjeto() {
  const input = document.getElementById("searchInput").value.trim();
  const resultArea = document.getElementById("resultArea");

  if (!input) {
    resultArea.innerHTML = "<p style='color:red;'>Digite algo para buscar.</p>";
    return;
  }

  // Aqui futuramente faremos busca real no banco/API.
  resultArea.innerHTML = `
    <div class="result-card">
      <span>📂 Projeto Exemplo - ${input}</span>
      <button onclick="abrirProjeto('${input}')">Abrir</button>
    </div>
  `;
}

function abrirProjeto(id) {
  alert("Abrindo projeto: " + id);
  // Aqui futuramente você pode redirecionar para a tela do projeto
}
