# Estudo de Caso (Situação-Problema) — Aula 07: O "Bug do Carrinho VIP" no Pico de Vendas

> **Tempo sugerido em squad:** 45 minutos  
> **Objetivo:** Resolver um incidente realista de produção conectando **tudo o que vocês aprenderam na UC12 até hoje (Aulas 01 a 07)**.

---

## O Cenário (Leia com atenção)

Ontem às **20h00**, uma loja virtual subiu uma atualização (`v2.3.0`) para liberar promoções de fim de ano. Durante a semana, entraram **32 commits** direto na branch `main` (vários deles com mensagens como `"ajustes"` e `"arrumei"`), sem Pull Request e sem tag de versão no Git.

Hoje, durante o horário de pico, o suporte recebeu **14 chamados graves** de clientes VIP (que compram **mais de 10 itens** e aplicam cupom de desconto):

1. **Falha no Checkout:** Quando o cliente tem `qtd > 10` e usa cupom, o desconto aplicado cai errado ou o total fica negativo (`-R$ 30,00`), travando o pagamento com `Erro 500`.
2. **Trecho encontrado no terminal do servidor:**
   ```text
   [20:14:02] tentando fechar pedido do cliente cpf 123.456.789-00
   TypeError: Cannot read properties of undefined (reading 'valor')
       at Layer.handle (node_modules/express/lib/router/layer.js:95:5)
       at calcularDescontoVIP (src/services/checkout.js:68:21)
       at finalizarPedido (src/controllers/pedidoController.js:34:14)
   ```
   *(Obs.: no trecho acima, os frames estão propositalmente desordenados para testar sua leitura!)*
3. **Caos no time:** Há **6 tarefas paradas** na coluna `Em Análise` do quadro (sem limite de WIP) e dois desenvolvedores começaram a editar `src/services/checkout.js` direto na `main` "para ir mais rápido".
4. **Crise externa:** Um cliente VIP postou no Reclame Aqui porque o suporte disse apenas *"estamos vendo"* sem previsão, e a diretoria está cobrando posicionamento.

---

## Missão do Squad (Entreguem a Solução Integrada)

### 1. Triagem, Tipo de Manutenção e Kanban (Aulas 01 e 02)
- Classifiquem os problemas desse incidente nos **4 tipos de manutenção** (Corretiva, Evolutiva, Preventiva, Adaptativa).
- Definam a prioridade (`P1` a `P4`) na matriz **Impacto × Urgência** e expliquem como destravar o Kanban aplicando **limites de WIP**.

### 2. Diagnóstico no Stack Trace e Debugging Sistemático (Aula 07 — Hoje)
- Olhando o Stack Trace do cenário, qual arquivo e linha pertencem ao **seu código** e qual é o primeiro passo para ler esse erro corretamente?
- Montem o plano de **Debugging Sistemático** (Reproduzir → Isolar → Hipótese → Testar) **sem usar `console.log`**.
- Especifiquem exatamente:
  - Em qual função colocar um **Breakpoint Condicional** e qual condição escrever (ex: `qtd > 10`)?
  - Quais expressões acompanhar no painel **Watch** e o que verificar no **Call Stack**?

### 3. Logs Estruturados e LGPD (Aula 06)
- Reescrevam a linha de log `[20:14:02] tentando fechar pedido...` no formato **Log Estruturado JSON** com os campos obrigatórios, o **nível de log** adequado e **`correlation_id`**.
- Qual ação imediata tomar em relação ao **CPF completo** aparecendo no terminal (LGPD)?

### 4. Investigação no Git, Correção Segura e Versionamento (Aulas 04 e 05)
- Como descobrir rapidamente qual dos **32 commits** introduziu o erro no desconto sem testar um por um? (Cite o comando e em quantos passos no máximo ele acha.)
- Qual **fluxo de branch, Pull Request e Code Review** o time deve seguir em vez de editar direto na `main`?
- Após corrigir: qual **prefixo Conventional Commit** usar, qual será a próxima versão **SemVer** (`2.3.0` → `?`) e o que registrar no **`CHANGELOG.md`**?

### 5. Comunicação e Blameless Postmortem (Aula 03)
- Escrevam um **comunicado curto (3–4 linhas)** para o cliente VIP / diretoria sem jargão técnico.
- Apliquem os **5 Porquês** (sem culpar pessoas!) para encontrar a causa-raiz de processo e listem **3 ações preventivas** com responsável e critério de pronto (DoD).
