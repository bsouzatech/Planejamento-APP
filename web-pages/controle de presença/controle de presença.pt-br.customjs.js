// 1️⃣ Mostrar tabela só após selecionar OS
document.getElementById("carregarProjeto").addEventListener("click", () => {
  const select = document.getElementById("projetoSelect");
  const controle = document.getElementById("controlePresenca");

  if (select.value) {
    controle.style.display = "block";
  } else {
    alert("Selecione uma OS primeiro!");
  }
});

// 2️⃣ Adicionar colaborador
document.getElementById("addColaborador").addEventListener("click", () => {
  const tabela = document.getElementById("tabelaPresencas").querySelector("tbody");
  const colunas = document.getElementById("cabecalho").children.length;
  const novaLinha = tabela.insertRow();

  for (let i = 0; i < colunas; i++) {
    const celula = novaLinha.insertCell();

    if (i === 0)
      celula.innerHTML = `<input type="text" placeholder="Nome">`;
    else if (i === 1)
      celula.innerHTML = `<input type="text" placeholder="Função">`;
    else
      celula.innerHTML = `<select><option>E</option><option>F</option><option>A</option></select>`;
  }
});

// 3️⃣ Remover colaborador
document.getElementById("removerColaborador").addEventListener("click", () => {
  const tabela = document.getElementById("tabelaPresencas").querySelector("tbody");
  if (tabela.rows.length > 0) tabela.deleteRow(tabela.rows.length - 1);
});

// 4️⃣ Adicionar nova data (coluna)
document.getElementById("addData").addEventListener("click", () => {
  const cabecalho = document.getElementById("cabecalho");
  const novaData = prompt("Digite a nova data (ex: 06/out):");
  if (!novaData) return;

  const th = document.createElement("th");
  th.textContent = novaData;
  cabecalho.appendChild(th);

  const linhas = document.querySelectorAll("#tabelaPresencas tbody tr");
  linhas.forEach(linha => {
    const celula = linha.insertCell();
    celula.innerHTML = `<select><option>E</option><option>F</option><option>A</option></select>`;
  });
});

// 5️⃣ Remover última coluna (data)
document.getElementById("removerData").addEventListener("click", () => {
  const cabecalho = document.getElementById("cabecalho");
  if (cabecalho.children.length > 2) {
    cabecalho.deleteCell(cabecalho.children.length - 1);
    const linhas = document.querySelectorAll("#tabelaPresencas tbody tr");
    linhas.forEach(linha => linha.deleteCell(linha.cells.length - 1));
  }
});
