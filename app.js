const produtos = [];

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
  if (status === "ATENÇÃO") {
    return "atencao";
  }

  if (status === "REPOR") {
    return "repor";
  }

  if (status === "SEM ESTOQUE") {
    return "sem-estoque";
  }

  return "ok";
}

function atualizarDashboard() {
  const totalProdutos = produtos.length;

  document.getElementById("totalProdutos").textContent =
    totalProdutos;

  let totalUnidades = 0;

  produtos.forEach(function (produto,index) {
    totalUnidades =
      totalUnidades + produto.quantidade;
  });

  document.getElementById("totalUnidades").textContent =
    totalUnidades;

  let valorTotal = 0;

  produtos.forEach(function (produto) {
    valorTotal =
      valorTotal +
      produto.quantidade * produto.valorUnitario;
  });

  document.getElementById("valorTotal").textContent =
    valorTotal.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  let itensAlerta = 0;

  produtos.forEach(function (produto) {
    if (calcularStatus(produto) !== "OK") {
      itensAlerta = itensAlerta + 1;
    }
  });

  document.getElementById("itensAlerta").textContent =
    itensAlerta;
}

const tabelaAlertas =
  document.getElementById("tabelaAlertas");

function mostrarAlertas() {
  tabelaAlertas.innerHTML = "";

  produtos.forEach(function (produto) {
    const status = calcularStatus(produto);

    if (status !== "OK") {
      const linha = document.createElement("tr");

      linha.innerHTML = `
        <td></td>
        <td>${produto.quantidade}</td>
        <td>${produto.estoqueMinimo}</td>
        <td>
          <span class="status ${classeStatus(status)}">
            ${status}
          </span>
        </td>
        <td>
          <button type="button" class="botao-repor" data-index="${produtos.indexOf(produto)}">
            Repor
          </button>
        </td>
      `;

      linha.cells[0].textContent = produto.nome;

      const botaoRepor = linha.querySelector(".botao-repor");
      botaoRepor.addEventListener("click", function () {
        reporEstoque(produtos.indexOf(produto));
      });

      tabelaAlertas.appendChild(linha);
    }
  });
}


function reporEstoque(index) {
  const produto = produtos[index];

  if (!produto) {
    return;
  }

  const resposta = prompt(
    "Produto: " + produto.nome +
    "\nEstoque atual: " + produto.quantidade +
    "\n\nDigite a quantidade recebida:"
  );

  if (resposta === null) {
    return;
  }

  const quantidadeRecebida = Number(resposta);

  if (
    !Number.isInteger(quantidadeRecebida) ||
    quantidadeRecebida <= 0
  ) {
    alert("Informe uma quantidade inteira maior que zero.");
    return;
  }

  produto.quantidade += quantidadeRecebida;

  atualizarSistema();
}

function excluirProduto(index) {
  const produto = produtos[index];

  if (!produto) {
    return;
  }

  const confirmar = confirm(
    "Deseja realmente excluir " + produto.nome + "?"
  );

  if (confirmar) {
    produtos.splice(index, 1);
    atualizarSistema();
  }
}

const tabelaProdutos =
  document.getElementById("tabelaProdutos");

function mostrarProdutos() {
  tabelaProdutos.innerHTML = "";

  produtos.forEach(function (produto, index) {
    const valorEmEstoque =
      produto.quantidade * produto.valorUnitario;

    const status = calcularStatus(produto);

    const linha = document.createElement("tr");

    linha.innerHTML = `
      <td></td>
      <td>${produto.quantidade}</td>
      <td>${produto.estoqueMinimo}</td>

      <td>${produto.valorUnitario.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      })}</td>

      <td>${valorEmEstoque.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      })}</td>

      <td>
        <span class="status ${classeStatus(status)}">
          ${status}
        </span>
      </td>

      <td>
        <button type="button"
          class="botao-repor"
          data-index="${index}">
          Repor estoque
        </button>

        <button type="button"
          class="botao-excluir"
          data-index="${index}">
          Excluir
        </button>
      </td>
    `;

    linha.cells[0].textContent = produto.nome;

    const botaoRepor =
      linha.querySelector(".botao-repor");

    botaoRepor.addEventListener("click", function () {
      const indice = Number(botaoRepor.dataset.index);

      reporEstoque(indice);
    });

    const botaoExcluir =
      linha.querySelector(".botao-excluir");

    botaoExcluir.addEventListener("click", function () {
      const indice = Number(botaoExcluir.dataset.index);

      excluirProduto(indice);
    });

    tabelaProdutos.appendChild(linha);
  });
}

function atualizarSistema() {
  mostrarProdutos();
  mostrarAlertas();
  atualizarDashboard();
}

const formProduto =
  document.getElementById("formProduto");

formProduto.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome =
    document.getElementById("nomeProduto").value.trim();

  const quantidade = Number(
    document.getElementById("quantidadeProduto").value
  );

  const estoqueMinimo = Number(
    document.getElementById("estoqueMinimoProduto").value
  );

  const valorUnitario = Number(
    document.getElementById("valorProduto").value
  );

  if (
    nome === "" ||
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

  const novoProduto = {
    nome: nome,
    quantidade: quantidade,
    estoqueMinimo: estoqueMinimo,
    valorUnitario: valorUnitario,
  };

  produtos.push(novoProduto);

  atualizarSistema();

  formProduto.reset();
});

atualizarSistema();
