
const produtos = carregarProdutos();
let indiceEdicao = -1;

const tabelaProdutos = document.getElementById("tabelaProdutos");
const tabelaAlertas = document.getElementById("tabelaAlertas");
const formProduto = document.getElementById("formProduto");
const pesquisaProduto = document.getElementById("pesquisaProduto");
const filtroStatus = document.getElementById("filtroStatus");
const cardAlertas = document.getElementById("cardAlertas");

function carregarProdutos() {
  try {
    const dados = localStorage.getItem("stockpilotProdutos");
    const lista = JSON.parse(dados);

    if (Array.isArray(lista)) {
      return lista;
    }
  } catch (erro) {
    console.log("Erro ao recuperar produtos:", erro);
  }

  return [];
}

function salvarProdutos() {
  try {
    localStorage.setItem(
      "stockpilotProdutos",
      JSON.stringify(produtos)
    );
  } catch (erro) {
    alert("Não foi possível salvar os dados no navegador.");
  }
}

function calcularStatus(produto) {
  if (produto.quantidade === 0) {
    return "SEM ESTOQUE";
  }

  if (produto.quantidade <= produto.estoqueMinimo) {
    return "REPOR";
  }

  if (produto.quantidade <= produto.estoqueMinimo * 1.5) {
    return "ATENÇÃO";
  }

  return "OK";
}

function classeStatus(status) {
  if (status === "SEM ESTOQUE") return "sem-estoque";
  if (status === "REPOR") return "repor";
  if (status === "ATENÇÃO") return "atencao";

  return "ok";
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function formatarData(data) {
  if (!data) return "—";

  const partes = data.split("-");

  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function atualizarDashboard() {
  let totalUnidades = 0;
  let valorTotal = 0;
  let itensAlerta = 0;

  produtos.forEach(function (produto) {
    totalUnidades += produto.quantidade;

    valorTotal +=
      produto.quantidade * produto.valorUnitario;

    if (calcularStatus(produto) !== "OK") {
      itensAlerta++;
    }
  });

  document.getElementById("totalProdutos").textContent =
    produtos.length;

  document.getElementById("totalUnidades").textContent =
    totalUnidades;

  document.getElementById("valorTotal").textContent =
    formatarMoeda(valorTotal);

  document.getElementById("itensAlerta").textContent =
    itensAlerta;
}

function adicionarCelula(linha, texto) {
  const celula = document.createElement("td");

  celula.textContent = texto;

  linha.appendChild(celula);
}

function adicionarStatus(linha, status) {
  const celula = document.createElement("td");
  const span = document.createElement("span");

  span.className = "status " + classeStatus(status);
  span.textContent = status;

  celula.appendChild(span);
  linha.appendChild(celula);
}

function criarBotao(texto, classe, acao, index) {
  const botao = document.createElement("button");

  botao.type = "button";
  botao.className = classe;
  botao.textContent = texto;

  botao.addEventListener("click", function () {
    acao(index);
  });

  return botao;
}

function mostrarMensagem(tabela, mensagem, colunas) {
  const linha = document.createElement("tr");
  const celula = document.createElement("td");

  celula.colSpan = colunas;
  celula.className = "mensagem-vazia";
  celula.textContent = mensagem;

  linha.appendChild(celula);
  tabela.appendChild(linha);
}

function mostrarAlertas() {
  tabelaAlertas.innerHTML = "";

  let quantidadeAlertas = 0;

  produtos.forEach(function (produto, index) {
    const status = calcularStatus(produto);

    if (status !== "OK") {
      const linha = document.createElement("tr");

      adicionarCelula(linha, produto.nome);
      adicionarCelula(linha, produto.quantidade);
      adicionarCelula(linha, produto.estoqueMinimo);
      adicionarStatus(linha, status);

      adicionarCelula(
        linha,
        formatarData(produto.proximaCompra)
      );

      adicionarCelula(
        linha,
        formatarData(produto.previsaoChegada)
      );

      const acoes = document.createElement("td");

      acoes.className = "acoes";

      acoes.appendChild(
        criarBotao(
          "Repor",
          "botao-repor",
          reporEstoque,
          index
        )
      );

      acoes.appendChild(
        criarBotao(
          "Editar",
          "botao-editar",
          editarProduto,
          index
        )
      );

      linha.appendChild(acoes);
      tabelaAlertas.appendChild(linha);

      quantidadeAlertas++;
    }
  });

  if (quantidadeAlertas === 0) {
    mostrarMensagem(
      tabelaAlertas,
      "Nenhum produto em alerta.",
      7
    );
  }
}

function mostrarProdutos() {
  tabelaProdutos.innerHTML = "";

  const pesquisa =
    pesquisaProduto.value.trim().toLowerCase();

  const filtro = filtroStatus.value;

  let encontrados = 0;

  produtos.forEach(function (produto, index) {
    const status = calcularStatus(produto);
    const sku = produto.sku || "";
    const nome = produto.nome.toLowerCase();

    const correspondePesquisa =
      nome.includes(pesquisa) ||
      sku.toLowerCase().includes(pesquisa);

    const correspondeStatus =
      filtro === "TODOS" ||
      filtro === status ||
      (filtro === "ALERTAS" && status !== "OK");

    if (correspondePesquisa && correspondeStatus) {
      const linha = document.createElement("tr");

      adicionarCelula(linha, sku || "—");
      adicionarCelula(linha, produto.nome);
      adicionarCelula(linha, produto.quantidade);
      adicionarCelula(linha, produto.estoqueMinimo);

      adicionarCelula(
        linha,
        formatarMoeda(produto.valorUnitario)
      );

      adicionarCelula(
        linha,
        formatarMoeda(
          produto.quantidade * produto.valorUnitario
        )
      );

      adicionarStatus(linha, status);

      const acoes = document.createElement("td");

      acoes.className = "acoes";

      acoes.appendChild(
        criarBotao(
          "Repor",
          "botao-repor",
          reporEstoque,
          index
        )
      );

      acoes.appendChild(
        criarBotao(
          "Editar",
          "botao-editar",
          editarProduto,
          index
        )
      );

      acoes.appendChild(
        criarBotao(
          "Excluir",
          "botao-excluir",
          excluirProduto,
          index
        )
      );

      linha.appendChild(acoes);
      tabelaProdutos.appendChild(linha);

      encontrados++;
    }
  });

  if (encontrados === 0) {
    mostrarMensagem(
      tabelaProdutos,
      "Nenhum produto encontrado.",
      8
    );
  }

  cardAlertas.setAttribute(
    "aria-pressed",
    String(filtro === "ALERTAS")
  );
}

function reporEstoque(index) {
  const produto = produtos[index];

  if (!produto) return;

  const resposta = prompt(
    "Produto: " + produto.nome +
    "\nEstoque atual: " + produto.quantidade +
    "\nDigite a quantidade recebida:"
  );

  if (resposta === null) return;

  const quantidadeRecebida = Number(resposta);

  if (
    !Number.isInteger(quantidadeRecebida) ||
    quantidadeRecebida <= 0
  ) {
    alert("Informe uma quantidade inteira maior que zero.");
    return;
  }

  produto.quantidade += quantidadeRecebida;

  if (indiceEdicao === index) {
    document.getElementById("quantidadeProduto").value =
      produto.quantidade;
  }

  atualizarSistema();
}

function excluirProduto(index) {
  const produto = produtos[index];

  if (!produto) return;

  if (confirm("Deseja realmente excluir " + produto.nome + "?")) {
    produtos.splice(index, 1);

    if (indiceEdicao === index) {
      limparFormulario();
    } else if (indiceEdicao > index) {
      indiceEdicao--;
    }

    atualizarSistema();
  }
}

function editarProduto(index) {
  const produto = produtos[index];

  if (!produto) return;

  indiceEdicao = index;

  document.getElementById("nomeProduto").value =
    produto.nome;

  document.getElementById("skuProduto").value =
    produto.sku || "";

  document.getElementById("quantidadeProduto").value =
    produto.quantidade;

  document.getElementById("estoqueMinimoProduto").value =
    produto.estoqueMinimo;

  document.getElementById("valorProduto").value =
    produto.valorUnitario;

  document.getElementById("proximaCompra").value =
    produto.proximaCompra || "";

  document.getElementById("previsaoChegada").value =
    produto.previsaoChegada || "";

  document.getElementById("tituloForm").textContent =
    "Editar produto";

  document.getElementById("botaoSalvar").textContent =
    "Salvar alterações";

  document.getElementById("cancelarEdicao").hidden =
    false;

  document.getElementById("cadastro").scrollIntoView();

  document.getElementById("nomeProduto").focus();
}

function limparFormulario() {
  indiceEdicao = -1;

  formProduto.reset();

  document.getElementById("tituloForm").textContent =
    "Cadastrar produto";

  document.getElementById("botaoSalvar").textContent =
    "Cadastrar produto";

  document.getElementById("cancelarEdicao").hidden =
    true;
}

function atualizarSistema() {
  mostrarProdutos();
  mostrarAlertas();
  atualizarDashboard();
  salvarProdutos();
}

formProduto.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome =
    document.getElementById("nomeProduto").value.trim();

  const sku =
    document.getElementById("skuProduto").value.trim();

  const quantidade = Number(
    document.getElementById("quantidadeProduto").value
  );

  const estoqueMinimo = Number(
    document.getElementById("estoqueMinimoProduto").value
  );

  const valorUnitario = Number(
    document.getElementById("valorProduto").value
  );

  const proximaCompra =
    document.getElementById("proximaCompra").value;

  const previsaoChegada =
    document.getElementById("previsaoChegada").value;

  if (
    !nome ||
    !Number.isInteger(quantidade) ||
    !Number.isInteger(estoqueMinimo) ||
    !Number.isFinite(valorUnitario) ||
    quantidade < 0 ||
    estoqueMinimo < 0 ||
    valorUnitario < 0
  ) {
    alert("Preencha os dados corretamente.");
    return;
  }

  if (
    proximaCompra &&
    previsaoChegada &&
    previsaoChegada < proximaCompra
  ) {
    alert(
      "A previsão de chegada não pode ser anterior à próxima compra."
    );

    return;
  }

  let skuDuplicado = false;

  produtos.forEach(function (produto, index) {
    if (
      sku &&
      index !== indiceEdicao &&
      (produto.sku || "").toLowerCase() === sku.toLowerCase()
    ) {
      skuDuplicado = true;
    }
  });

  if (skuDuplicado) {
    alert("Já existe um produto com esse SKU.");
    return;
  }

  const novoProduto = {
    nome: nome,
    sku: sku,
    quantidade: quantidade,
    estoqueMinimo: estoqueMinimo,
    valorUnitario: valorUnitario,
    proximaCompra: proximaCompra,
    previsaoChegada: previsaoChegada,
  };

  if (indiceEdicao === -1) {
    produtos.push(novoProduto);
  } else {
    produtos[indiceEdicao] = novoProduto;
  }

  limparFormulario();
  atualizarSistema();
});

document
  .getElementById("cancelarEdicao")
  .addEventListener("click", limparFormulario);

pesquisaProduto.addEventListener(
  "input",
  mostrarProdutos
);

filtroStatus.addEventListener(
  "change",
  mostrarProdutos
);

document
  .getElementById("limparFiltros")
  .addEventListener("click", function () {
    pesquisaProduto.value = "";
    filtroStatus.value = "TODOS";

    mostrarProdutos();
  });

cardAlertas.addEventListener("click", function () {
  pesquisaProduto.value = "";

  if (filtroStatus.value === "ALERTAS") {
    filtroStatus.value = "TODOS";
  } else {
    filtroStatus.value = "ALERTAS";
  }

  mostrarProdutos();

  document.getElementById("produtos").scrollIntoView();
});

mostrarProdutos();
mostrarAlertas();
atualizarDashboard();
