const produtos = [
  {
    nome: "Pastilha de freio",
    quantidade: 4,
    estoqueMinimo: 6,
    valorUnitario: 89.9,
  },

  {
    nome: "Filtro de óleo",
    quantidade: 10,
    estoqueMinimo: 5,
    valorUnitario: 28,
  },

  {
    nome: "Lâmpada LED",
    quantidade: 20,
    estoqueMinimo: 8,
    valorUnitario: 15,
  },
];
console.log("JavaScript funcionando");

const totalProdutos = produtos.length;

document.getElementById("totalProdutos").textContent = totalProdutos;
let totalUnidades = 0;

produtos.forEach(function (produto) {
  totalUnidades = totalUnidades + produto.quantidade;
});

document.getElementById("totalUnidades").textContent = totalUnidades;
let valorTotal = 0;

produtos.forEach(function (produto) {
  valorTotal = valorTotal + produto.quantidade * produto.valorUnitario;
});

document.getElementById("valorTotal").textContent =
  valorTotal.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

 let itensAlerta = 0;

produtos.forEach(function (produto) {
  if (produto.quantidade <= produto.estoqueMinimo) {
    itensAlerta = itensAlerta + 1;
  }
});

document.getElementById("itensAlerta").textContent = itensAlerta;

const tabelaAlertas = document.getElementById("tabelaAlertas");

produtos.forEach(function (produto) {
  if (produto.quantidade <= produto.estoqueMinimo) {
    const linha = document.createElement("tr");

    linha.innerHTML = `
      <td>${produto.nome}</td>
      <td>${produto.quantidade}</td>
      <td>${produto.estoqueMinimo}</td>
      <td>REPOR</td>
    `;

    tabelaAlertas.appendChild(linha);
  }
});
