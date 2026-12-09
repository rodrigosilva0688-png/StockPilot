# StockPilot

## Controle inteligente de estoque

![Logo StockPilot](assets/logo-stockpilot.png)

## Sobre o projeto

O StockPilot é uma aplicação web desenvolvida para auxiliar pequenas e médias empresas no controle e gerenciamento de estoque.

A ideia surgiu da minha experiência profissional com controle de materiais, planejamento de produção e indicadores de desempenho.

O sistema permite cadastrar, editar, consultar e excluir produtos, controlar quantidades disponíveis, identificar necessidades de reposição e acompanhar o valor financeiro do estoque.

O projeto foi desenvolvido como parte da formação em Desenvolvimento Front-end do programa Bolsa Futuro Digital, aplicando os conhecimentos adquiridos durante o curso.

## Objetivos

- Facilitar o controle de estoque.
- Identificar produtos que necessitam de reposição.
- Reduzir o risco de falta de materiais.
- Auxiliar no planejamento de compras.
- Disponibilizar indicadores para a tomada de decisões.

## Público-alvo

- Pequenos e médios comerciantes.
- Lojas de autopeças.
- Oficinas mecânicas.
- Pet shops.
- Agropecuárias.
- Almoxarifados.
- Prestadores de serviços.

## Funcionalidades

- Dashboard de indicadores.
- Cadastro de produtos.
- Identificação por SKU.
- Validação de SKU duplicado.
- Edição e exclusão de produtos.
- Reposição de estoque.
- Pesquisa por nome ou SKU.
- Filtros por status.
- Alertas automáticos de estoque.
- Registro da data da próxima compra.
- Registro manual da previsão de chegada.
- Cálculo do valor financeiro do estoque.
- Armazenamento local dos dados.
- Interface responsiva.

## Regras de estoque

O sistema classifica os produtos em quatro situações:

| Status      | Condição                                             |
| ----------- | ---------------------------------------------------- |
| SEM ESTOQUE | Quantidade igual a zero                              |
| REPOR       | Quantidade positiva menor ou igual ao estoque mínimo |
| ATENÇÃO     | Quantidade acima do mínimo e até 150% do mínimo      |
| OK          | Quantidade acima do limite de atenção                |

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- DOM
- LocalStorage
- JSON
- Git
- GitHub

## Conceitos de programação aplicados

- Variáveis e constantes.
- Arrays e objetos.
- Propriedades e índices.
- Funções e parâmetros.
- Estruturas condicionais.
- Estruturas de repetição.
- Manipulação do DOM.
- Eventos.
- Validação de dados.
- Tratamento de erros.
- Armazenamento local.
- Responsividade.

## Estrutura do projeto

    StockPilot/
    ├── assets/
    │   └── logo-stockpilot.png
    ├── index.html
    ├── style.css
    ├── app.js
    └── README.md

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no VS Code.
3. Abra o arquivo index.html no navegador ou utilize a extensão Live Server.
4. Cadastre os produtos e utilize as funcionalidades disponíveis.

Não é necessária a instalação de bibliotecas ou frameworks externos.

## Armazenamento de dados

Os dados são armazenados utilizando LocalStorage e JSON, permitindo recuperar os produtos após a atualização da página.

Nesta versão, os dados permanecem no navegador utilizado, sem integração com banco de dados externo.

## Evolução futura

O StockPilot possui como proposta futura evoluir para uma plataforma modular de gestão empresarial.

O objetivo é permitir que cada cliente escolha os módulos de acordo com as necessidades do seu negócio.

### Módulo Estoque

- Controle de produtos e materiais.
- Movimentações de estoque.
- Giro de produtos.
- Planejamento de compras.
- Gestão de fornecedores.
- Indicadores e relatórios.

### Módulo Vendas

- Registro de vendas.
- Controle de pedidos.
- Histórico comercial.
- Indicadores de faturamento.
- Produtos mais vendidos.
- Baixa automática de estoque quando integrado.

### Módulo Ordem de Serviço

- Cadastro de clientes.
- Abertura de ordens de serviço.
- Acompanhamento de serviços.
- Controle de prazos.
- Registro de mão de obra.
- Controle de materiais utilizados.
- Integração com estoque e vendas.

## Configurações futuras

O cliente poderá utilizar os módulos de forma independente ou integrada.

- Somente Estoque.
- Somente Vendas.
- Somente Ordem de Serviço.
- Estoque + Vendas.
- Estoque + Ordem de Serviço.
- Vendas + Ordem de Serviço.
- Estoque + Vendas + Ordem de Serviço.

Essa estrutura busca oferecer flexibilidade e permitir que o sistema acompanhe o crescimento e as necessidades de cada empresa.

Os módulos de Vendas e Ordem de Serviço ainda não foram implementados e fazem parte do planejamento futuro do projeto.

## Status do projeto

Versão 1.0.

Módulo inicial de estoque implementado.

## Desenvolvedor

Rodrigo Conceição da Silva

Estudante de Tecnologia em Sistemas para Internet.

Projeto desenvolvido durante a formação em Desenvolvimento Front-end — Bolsa Futuro Digital.

GitHub: https://github.com/rodrigosilva0688-png

## Considerações finais

O StockPilot busca transformar informações de estoque em indicadores úteis para a tomada de decisões, unindo conhecimentos de gestão de materiais e desenvolvimento de software.
