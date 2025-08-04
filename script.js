let pacientes = [];

document.getElementById("pacienteForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const idade = parseInt(document.getElementById("idade").value);
  const telefone = document.getElementById("telefone").value;
  const email = document.getElementById("email").value;
  const endereco = document.getElementById("endereco").value;

  const imc = (peso / (altura * altura)).toFixed(2);
  const classificacao = classificarIMC(imc);

  // Calcula peso ideal (IMC mínimo 18.5 e máximo 24.9)
  const pesoIdealMin = (18.5 * altura * altura).toFixed(2);
  const pesoIdealMax = (24.9 * altura * altura).toFixed(2);

  pacientes.push({ nome, idade, imc, classificacao, telefone, email, endereco });

  let mensagemExtra = "";

  if (classificacao === "Abaixo do peso") {
    mensagemExtra = `Você está abaixo do peso ideal. Podemos ajudar você a ganhar peso de forma saudável.`;
  } else if (
    classificacao === "Sobrepeso" ||
    classificacao.startsWith("Obesidade")
  ) {
    mensagemExtra = `Você está acima do peso ideal. Podemos ajudar você a perder peso com saúde.`;
  }

  document.getElementById("valorIMC").innerHTML = 
    `IMC: <strong>${imc}</strong><br>` +
    `Peso ideal: entre <strong>${pesoIdealMin} kg</strong> e <strong>${pesoIdealMax} kg</strong>.`;

  document.getElementById("classificacaoIMC").innerHTML = 
    `${classificacao}<br><em>${mensagemExtra}</em><br><br>` +
    `Para mais detalhes, entre em contato com a Márcia Nutricionista.`;

  // Esconde o formulário e mensagem de apresentação
  document.getElementById("formulario").classList.add("hidden");
  document.getElementById("resultado").classList.remove("hidden");
  document.getElementById("apresentacao").classList.add("hidden");

  atualizarTabela();
  this.reset();
});

function classificarIMC(imc) {
  imc = parseFloat(imc);
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 24.9) return "Peso normal";
  if (imc < 29.9) return "Sobrepeso";
  if (imc < 34.9) return "Obesidade grau 1";
  if (imc < 39.9) return "Obesidade grau 2";
  return "Obesidade grau 3";
}

function voltar() {
  document.getElementById("resultado").classList.add("hidden");
  document.getElementById("formulario").classList.remove("hidden");
  document.getElementById("apresentacao").classList.remove("hidden");
}

function atualizarTabela() {
  const tbody = document.getElementById("tabelaPacientes");
  tbody.innerHTML = "";
  pacientes.forEach((p, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.nome}</td>
      <td>${p.idade}</td>
      <td>${p.imc}</td>
      <td>${p.classificacao}</td>
      <td>
        <button onclick="editarPaciente(${i})">Editar</button>
        <button onclick="excluirPaciente(${i})">Excluir</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function excluirPaciente(index) {
  pacientes.splice(index, 1);
  atualizarTabela();
}

function editarPaciente(index) {
  const p = pacientes[index];

  document.getElementById("nome").value = p.nome;
  document.getElementById("idade").value = p.idade;
  document.getElementById("peso").value = "";
  document.getElementById("altura").value = "";
  document.getElementById("telefone").value = p.telefone || "";
  document.getElementById("email").value = p.email || "";
  document.getElementById("endereco").value = p.endereco || "";

  pacientes.splice(index, 1);
  atualizarTabela();

  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById("formulario").classList.remove("hidden");
  document.getElementById("resultado").classList.add("hidden");
  document.getElementById("apresentacao").classList.remove("hidden");
}

function rolarParaFormulario() {
  document.getElementById("formulario").scrollIntoView({ behavior: 'smooth' });
}

document.getElementById("toggleTabela").addEventListener("click", () => {
  const tabela = document.getElementById("tabelaContainer");
  const botao = document.getElementById("toggleTabela");

  tabela.classList.toggle("hidden");
  botao.innerText = tabela.classList.contains("hidden")
    ? "📋 Mostrar Lista de Pacientes"
    : "📂 Ocultar Lista de Pacientes";
});
