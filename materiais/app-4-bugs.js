// Missao: use o Debugger (breakpoints/watch) para diagnosticar os 4 bugs. Proibido console.log!

// BUG 1: Erro de referencia nula ao calcular total com item sem preco
function calcularTotal(itens) {
  return itens.reduce((acc, item) => acc + item.preco.valor * item.qtd, 0);
}

// BUG 2: Condicao de parada incorreta causando desconto errado em quantidade >= 5
function aplicarDescontoProgressivo(qtd, valorUnitario) {
  let desconto = 0;
  if (qtd > 5) desconto = 0.10;
  if (qtd > 10) desconto = 0.05; // sobrescreve 10% com 5%!
  return qtd * valorUnitario * (1 - desconto);
}

// BUG 3: Promessa nao aguardada (async/await faltando)
function buscarUsuarioNoBanco(id) {
  return new Promise((resolve) => setTimeout(() => resolve({ id, nome: 'Ana' }), 50));
}
async function saudacao(id) {
  const user = buscarUsuarioNoBanco(id); // faltou await!
  return `Olá, ${user.nome}`;
}

// BUG 4: Soma de ponto flutuante (0.1 + 0.2 !== 0.3) em validacao financeira
function pagamentoExato(pago, devido) {
  return pago === devido; // ex: (0.1 + 0.2, 0.3) -> false!
}

// Execute no debugger:
console.log('Bug 2 (qtd 12):', aplicarDescontoProgressivo(12, 100));
saudacao(1).then(r => console.log('Bug 3:', r));
console.log('Bug 4:', pagamentoExato(0.1 + 0.2, 0.3));
// Descomente a linha abaixo para disparar o Bug 1:
// console.log('Bug 1:', calcularTotal([{ qtd: 2 }]));
