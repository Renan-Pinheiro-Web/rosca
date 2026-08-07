# Teste de Fogo — Rosca

Roteiro para validar manualmente o catálogo B2B de ponta a ponta: navegação, faixas de preço por volume, lista de cotação e solicitação de orçamento. Os números (contagens, preços, faixas) foram conferidos direto nos dados do projeto — se algo não bater, é bug real.

## Como preparar o ambiente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173` (porta padrão do Vite).

---

## Antes de começar: comportamento esperado (não é bug)

Como o projeto usa dados fictícios em memória, sem backend:

1. **Enviar uma solicitação de orçamento não guarda nada em lugar nenhum.** O envio limpa a cotação e mostra um protocolo gerado na hora. Não há painel onde a solicitação apareça — é o fim do fluxo de propósito.
2. **Filtrar por material "Latão" retorna vazio.** O latão está na lista de filtros, mas nenhum produto do catálogo atual usa esse material. O estado vazio aparecendo é o comportamento correto, não um erro.

Qualquer coisa além dessas duas é problema de verdade — anote na tabela no final.

---

## Bloco 0 — Ambiente

- [ ] `npm install` roda sem erro
- [ ] `npm run dev` sobe o servidor sem erro
- [ ] Nenhum erro no console do navegador ao abrir a home (F12 → Console)

## Bloco 1 — Home (`/`)

- [ ] Hero carrega com título, "Ver catálogo" e "Ver fixadores"
- [ ] Bloco "Como funciona" mostra os 3 passos numerados (01, 02, 03)
- [ ] As 4 linhas aparecem em grade (Fixadores, Ferramentas, Vedação, Transmissão)
- [ ] Clicar em uma linha leva para `/produtos?categoria=X` já filtrado
- [ ] A seção "Itens de giro" mostra **6 produtos**
- [ ] Clicar em qualquer produto abre a página dele
- [ ] O rodapé mostra as 4 linhas e o texto de atendimento

## Bloco 2 — Catálogo (`/produtos`)

- [ ] Ao abrir sem filtro, o contador mostra **17 itens**
- [ ] Buscar **"allen"** retorna o "Jogo chave Allen 9 peças"
- [ ] Buscar **"aco rapido"** (sem acento) retorna produtos com "Aço Rápido" — testa a busca sem acentuação
- [ ] Buscar um código, ex **"FIX-8842"**, encontra o parafuso M8 diretamente
- [ ] Buscar algo inexistente (ex `"zzz"`) mostra o estado vazio
- [ ] Filtrar linha **Fixadores** mostra exatamente **5 itens**
- [ ] Filtrar linha **Ferramentas** mostra exatamente **4 itens**
- [ ] Filtrar material **Aço inox** mostra exatamente **3 itens**
- [ ] Filtrar material **Latão** mostra o estado vazio — **esperado**, ver aviso no início
- [ ] Ordenar por **"Menor preço base"** — o primeiro deve ser "Rebite de repuxo 4 × 8 mm" (R$ 0,12)
- [ ] Ordenar por **"Menor pedido mínimo"** — o primeiro deve ter MOQ 5 (ex: Jogo chave Allen)
- [ ] Com 17 itens e 9 por página, deve haver **2 páginas**
- [ ] "Próxima" muda a URL para `?pagina=2`
- [ ] Combinar filtros (ex: categoria + material) e depois "Limpar filtros" volta ao estado inicial
- [ ] Recarregar a página com filtros na URL mantém os filtros aplicados

## Bloco 3 — Página de produto e faixas de preço

Abra o **"Parafuso sextavado M8 × 40 mm"** (`/produtos/parafuso-sextavado-m8-inox`).

- [ ] Mostra código (FIX-8842), material, prazo de entrega e as 4 especificações
- [ ] A trilha no topo volta ao catálogo filtrado pela categoria certa
- [ ] A tabela de faixas mostra 4 faixas de preço
- [ ] Com a quantidade no mínimo (**50**), o preço unitário é **R$ 1,80** e a faixa "50–249" fica destacada
- [ ] Aumentar a quantidade para **250** muda o preço para **R$ 1,55** e destaca a próxima faixa
- [ ] Em **1000**, o preço vai para **R$ 1,28**; em **5000**, para **R$ 1,04**
- [ ] O seletor de quantidade sobe e desce em múltiplos de 50 (o MOQ)
- [ ] Não é possível descer abaixo de 50
- [ ] O aviso "adicione mais X e o preço cai para Y" aparece enquanto houver faixa acima
- [ ] "Adicionar à cotação" muda o botão para "Adicionado à cotação" por alguns segundos
- [ ] A seção "Itens relacionados" mostra produtos da mesma linha
- [ ] Acessar um produto inexistente (ex `/produtos/nao-existe`) mostra a página 404

## Bloco 4 — Lista de cotação (`/cotacao`)

- [ ] Com a cotação vazia, aparece o estado vazio com botão para o catálogo
- [ ] Adicionar um item faz o contador no cabeçalho (ao lado de "Cotação") subir
- [ ] Adicionar o mesmo item de novo soma a quantidade na mesma linha (não duplica)
- [ ] Os botões **+** e **−** de cada linha andam em múltiplos do MOQ daquele item
- [ ] O preço unitário de cada linha reflete a faixa correta para a quantidade
- [ ] O aviso de "próxima faixa" aparece nas linhas que ainda têm desconto acima
- [ ] O "Total estimado" soma os subtotais corretamente
- [ ] "Remover" tira o item; "Esvaziar cotação" limpa tudo
- [ ] Recarregar a página (F5) mantém os itens da cotação — testa a persistência

## Bloco 5 — Solicitação de orçamento

Com pelo menos um item na cotação:

- [ ] O botão "Enviar solicitação" fica desabilitado se a cotação estiver vazia
- [ ] Tentar enviar com os campos vazios mostra erro em cada campo obrigatório
- [ ] CNPJ com menos de 14 dígitos mostra erro
- [ ] E-mail inválido (ex `"abc"`) mostra erro específico
- [ ] Telefone com menos de 10 dígitos mostra erro
- [ ] O seletor de prazo tem 3 opções (padrão, urgente, programada)
- [ ] Observações aceita texto opcional
- [ ] Preencher tudo corretamente e enviar redireciona para `/cotacao/enviada/[protocolo]`
- [ ] A tela de confirmação mostra um protocolo (formato RFQ-XXXX)
- [ ] Depois do envio, a cotação fica vazia

## Bloco 6 — Responsividade

Teste em celular (~375px), tablet (~768px) e desktop (~1280px) via DevTools (F12 → modo dispositivo).

- [ ] No cabeçalho, o menu de linhas some no mobile, mas o botão "Cotação" continua visível
- [ ] A grade de produtos vai de 1 coluna (mobile) a 2 (tablet) a 3 (desktop)
- [ ] Os filtros do catálogo empilham no mobile
- [ ] A tabela de faixas de preço continua legível no mobile
- [ ] O formulário de cotação continua utilizável no mobile, sem campos cortados

## Bloco 7 — Acessibilidade

- [ ] Navegando só com **Tab**, o primeiro foco revela "Pular para o conteúdo"
- [ ] Dá para percorrer cabeçalho, filtros, cards e rodapé em ordem lógica só com teclado
- [ ] Todo elemento interativo mostra contorno de foco visível
- [ ] Os erros do formulário de cotação aparecem destacados junto ao campo
- [ ] Zoom do navegador a 200% não quebra o layout
- [ ] Com "reduzir movimento" ativo no sistema, não há animações bruscas

## Bloco 8 — Casos-limite

- [ ] URL de produto inexistente → página 404
- [ ] Qualquer rota fora do mapa (ex `/qualquer-coisa`) → página 404
- [ ] Digitar uma quantidade manual estranha no campo (ex: 37, que não é múltiplo de 50) — verificar se o sistema ajusta para o mínimo/múltiplo ou aceita; anotar o comportamento
- [ ] Adicionar item, ir para a cotação, remover tudo e tentar enviar — o botão deve estar bloqueado

## Bloco 9 — Build e qualidade (linha de comando)

```bash
npm run lint       # sem erro
npm run typecheck  # sem erro
npm test           # 17 testes devem passar
npm run build      # deve concluir sem erro
```

- [ ] `npm run lint` sem erros
- [ ] `npm run typecheck` sem erros
- [ ] `npm test` — 17 testes passando
- [ ] `npm run build` conclui sem erros

---

## Registro de problemas encontrados

| Bloco | Onde (URL/tela) | O que aconteceu | O que era esperado |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
