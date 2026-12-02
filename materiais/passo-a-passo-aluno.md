# Passo a Passo do Aluno — Aula 07 (02/12/2026)

## O que você vai precisar
- **VS Code** aberto na pasta `UC12/aula-07-2026-12-02/`
- Arquivos desta pasta: [`app-4-bugs.js`](./app-4-bugs.js), [`relatorio-diagnostico-template.md`](./relatorio-diagnostico-template.md) e [`situacao-problema.md`](./situacao-problema.md)
- **Regra de ouro de hoje:** Proibido usar `console.log` para investigar os bugs! Use apenas o **Debugger do VS Code**.

---

## Etapa 1 — Pesquisa + Mão na Massa no Debugger

### Missão 1: Breakpoints, Step Over (`F10`), Step Into (`F11`) e Call Stack
- **Pesquisa explícita:** *Como iniciar o Debugger do VS Code (`F5` → Node.js), pausar uma linha com Breakpoint e navegar com Step Over (`F10`) e Step Into (`F11`)?*
  - **O que você aprende palpavelmente:** congelar o programa exatamente na linha antes do erro e enxergar na hora quais variáveis estão `undefined` ou com formato inesperado.
- **Prática em [`app-4-bugs.js`](./app-4-bugs.js):**
  1. Descomente a última linha do arquivo (`// console.log('Bug 1:', calcularTotal([{ qtd: 2 }]));`).
  2. Coloque um breakpoint (bolinha vermelha à esquerda do número da linha) dentro de `calcularTotal` e outro dentro de `saudacao`.
  3. Pressione `F5` (Run and Debug → Node.js).
  4. Inspecione no painel **Variables** e **Call Stack**:
     - **Bug 1:** o que falta no objeto `{ qtd: 2 }` que faz `item.preco.valor` quebrar?
     - **Bug 3:** por que `user` em `saudacao()` aparece como `Promise { <pending> }` em vez de `{ id: 1, nome: 'Ana' }`?

### Missão 2: Breakpoint Condicional & Painel Watch
- **Pesquisa explícita:** *Como criar um Breakpoint Condicional (clicando com botão direito na bolinha vermelha → Edit Breakpoint) e avaliar expressões ao vivo no painel Watch?*
  - **O que você aprende palpavelmente:** fazer o código parar **somente** quando um caso específico acontece (ex: `qtd > 10`) e testar expressões matemáticas na hora sem editar o código.
- **Prática em [`app-4-bugs.js`](./app-4-bugs.js):**
  1. Coloque um Breakpoint Condicional na função `aplicarDescontoProgressivo` com a condição `qtd > 10`.
  2. No painel **Watch**, adicione as expressões `desconto` e `0.1 + 0.2 === 0.3`.
  3. Descubra:
     - **Bug 2:** por que um cliente com `qtd = 12` ganha `5%` de desconto em vez de `10%`?
     - **Bug 4:** por que `pagamentoExato(0.1 + 0.2, 0.3)` retorna `false`?

### Missão 3: Logpoints & Source Maps
- **Pesquisa explícita:** *Como usar um Logpoint no VS Code (botão direito → Add Logpoint) e para que servem arquivos Source Map (`.map`) em TypeScript/Web?*
  - **O que você aprende palpavelmente:** imprimir valores no Debug Console **sem alterar o arquivo** (evitando esquecer `console.log` no Git) e conseguir debugar código original mesmo após minificação/transpilação.
- **Prática:** Crie 1 Logpoint em `aplicarDescontoProgressivo` imprimindo `Desconto aplicado: {desconto}` e rode com `F5`.

### Preencher o Relatório
- Abra [`relatorio-diagnostico-template.md`](./relatorio-diagnostico-template.md) e registre para cada um dos 4 bugs: o erro/Stack Trace, a linha exata, a causa-raiz e como reproduzir.

---

## Etapa 2 — Estudo de Caso (Situação-Problema)
1. Em squad, abram [`situacao-problema.md`](./situacao-problema.md) (*O Erro Fantasma no Checkout*).
2. Elaborem a resposta para os 3 pontos:
   - Ordem correta de leitura do Stack Trace;
   - Plano de debugging sistemático (sem `console.log`);
   - Onde colocar Breakpoint Condicional (`qtd > 10`) e o que observar no Call Stack e Watch.

---

## Checklist Final de Conclusão
- [ ] Rodei o `app-4-bugs.js` usando o Debugger do VS Code (`F5`) sem adicionar `console.log`.
- [ ] Diagnostiquei os 4 bugs (referência nula, `if` sobrescrito, `await` ausente, ponto flutuante).
- [ ] Testei na prática: Breakpoint Condicional, Watch e Logpoint.
- [ ] Preenchi [`relatorio-diagnostico-template.md`](./relatorio-diagnostico-template.md).
- [ ] Resolvi em squad o estudo de caso em [`situacao-problema.md`](./situacao-problema.md).
