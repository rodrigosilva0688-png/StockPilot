const produtos = [
  {
    nome: "Pastilha de freio",
    quantidade: 7,
    estoqueMinimo: 6,
    valorUnitario: 89.9,
  },

  {
    nome: "Filtro de óleo",
    quantidade: 7,
    estoqueMinimo: 5,
    valorUnitario: 28,
  },

  {
    nome: "Lâmpada LED",
    quantidade: 0,
    estoqueMinimo: 8,
    valorUnitario: 15,
  },
];

/* CALCULAR STATUS */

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

/* CLASSE CSS DO STATUS */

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

/* TOTAL DE PRODUTOS */

const totalProdutos = produtos.length;

document.getElementById("totalProdutos").textContent =
  totalProdutos;

/* TOTAL DE UNIDADES */

let totalUnidades = 0;

produtos.forEach(function (produto) {
  totalUnidades =
    totalUnidades + produto.quantidade;
});

document.getElementById("totalUnidades").textContent =
  totalUnidades;

/* VALOR TOTAL DO ESTOQUE */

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

/* ITENS EM ALERTA */

let itensAlerta = 0;

produtos.forEach(function (produto) {
  if (calcularStatus(produto) !== "OK") {
    itensAlerta = itensAlerta + 1;
  }
});

document.getElementById("itensAlerta").textContent =
  itensAlerta;

/* TABELA DE ALERTAS */

const tabelaAlertas =
  document.getElementById("tabelaAlertas");

produtos.forEach(function (produto) {
  const status = calcularStatus(produto);

  if (status !== "OK") {
    const linha = document.createElement("tr");

    linha.innerHTML = `
      <td>${produto.nome}</td>
      <td>${produto.quantidade}</td>
      <td>${produto.estoqueMinimo}</td>
      <td>
        <span class="status ${classeStatus(status)}">
          ${status}
        </span>
      </td>
    `;

    tabelaAlertas.appendChild(linha);
  }
});

/* TABELA DE TODOS OS PRODUTOS */

const tabelaProdutos =
  document.getElementById("tabelaProdutos");

produtos.forEach(function (produto) {
  const status = calcularStatus(produto);

  const valorEmEstoque =
    produto.quantidade * produto.valorUnitario;

  const linha = document.createElement("tr");

  linha.innerHTML = `
    <td>${produto.nome}</td>
    <td>${produto.quantidade}</td>
    <td>${produto.estoqueMinimo}</td>

    <td>
      ${produto.valorUnitario.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      })}
    </td>

    <td>
      ${valorEmEstoque.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      })}
    </td>

    <td>
      <span class="status ${classeStatus(status)}">
        ${status}
      </span>
    </td>
  `;

  tabelaProdutos.appendChild(linha);
});