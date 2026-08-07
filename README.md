# Rosca

Catálogo B2B de suprimentos industriais com cotação por volume. Projeto de portfólio construído para demonstrar Vue 3 na prática: Composition API, estado com Pinia, roteamento com estado derivado de URL, validação de formulários e um modelo de negócio que não é um e-commerce comum.

**Demonstração:** _adicione aqui o link do deploy_

```bash
npm install
npm run dev
```

---

## Por que não é mais uma loja

A maioria dos catálogos de portfólio copia o fluxo carrinho → checkout → pagamento. Compra industrial não funciona assim. O comprador de uma fábrica não paga no cartão: ele monta uma lista, pede um orçamento e recebe uma proposta com preço fechado, prazo e condição de faturamento.

Este projeto modela esse fluxo real. Não há checkout nem pagamento — há uma **lista de cotação** e uma **solicitação de orçamento (RFQ)**. E o preço não é fixo: cada item tem **faixas de preço por quantidade**, então comprar 50 unidades custa um valor por peça e comprar 5.000 custa outro. Essa é a decisão de produto central, e ela guia a interface inteira.

## Decisões de arquitetura

### Precificação por volume como lógica pura

`src/lib/pricing.ts` resolve o preço unitário a partir das faixas e da quantidade, encontra a próxima faixa de desconto e calcula o total da linha. São funções puras, sem dependência de Vue, cobertas por doze testes.

```ts
resolveUnitPrice(priceBreaks, 250); // preço da faixa que inclui 250
nextPriceBreak(priceBreaks, 100); // próxima faixa acima de 100, ou null
```

A interface usa essas funções em três lugares: a tabela de faixas na página do produto (destacando a faixa ativa conforme a quantidade muda), o seletor de quantidade (mostrando "adicione mais X e o preço cai") e a lista de cotação. A regra existe uma vez.

### A URL é o estado dos filtros

Busca, categoria, material, ordenação e página vivem na query string, não em estado local. Qualquer combinação de filtros vira um link compartilhável, o botão voltar funciona, e a listagem se reconstrói a partir da URL. O composable `useQueryFilters` centraliza a leitura e escrita; `useDebouncedFilter` cuida do campo de busca.

### Um motor de consulta genérico

`src/lib/query.ts` concentra busca (ignorando acentos), filtro por correspondência, ordenação e paginação numa função tipada. O catálogo passa uma configuração; qualquer outra listagem passaria outra. A busca normaliza acentuação, então "aco rapido" encontra "Aço Rápido".

### Estado com Pinia e persistência

A lista de cotação é uma store Pinia com Composition API. Um `watch` profundo persiste em `localStorage`, então a cotação sobrevive a um recarregamento. A store expõe apenas ações; o cálculo de total é um `computed` derivado das funções puras de preço.

### Validação declarada uma vez

O formulário de orçamento usa VeeValidate com um schema Zod (`quote-schema.ts`). O schema valida CNPJ por número de dígitos, e-mail, telefone e limita observações — e o tipo TypeScript do formulário é derivado do mesmo schema.

## Direção visual

A estética é de **desenho técnico**: fundo em névoa clara, azul de blueprint, grade sutil ao fundo dos produtos e laranja de sinalização como único acento. Tipografia em Space Grotesk (títulos), Inter (texto) e IBM Plex Mono para todo dado técnico — código de peça, medida, preço, quantidade.

O elemento de assinatura são as **ilustrações de produto**: SVG geométricos gerados por categoria (um perfil de parafuso para fixadores, um disco para ferramentas, anéis concêntricos para vedação, uma engrenagem para transmissão), com rotação determinística a partir do identificador. Não há foto, requisição externa nem questão de licença — e a linguagem de desenho técnico reforça a ideia de catálogo de engenharia.

## Acessibilidade e qualidade

- Navegação por teclado com foco visível e link para pular ao conteúdo
- `aria-invalid` e `aria-describedby` ligando cada campo ao seu erro
- Erros de formulário anunciados por leitores de tela
- `prefers-reduced-motion` respeitado
- Layout responsivo a partir de 360px
- Fontes auto-hospedadas via npm, sem chamadas a servidores de terceiros

## Stack

| Camada | Escolha |
| --- | --- |
| Framework | Vue 3 (Composition API, `<script setup>`) |
| Build | Vite 6 |
| Linguagem | TypeScript em modo estrito |
| Estilo | Tailwind CSS 4 com tokens em `@theme` |
| Estado | Pinia |
| Rotas | Vue Router |
| Formulários | VeeValidate + Zod |
| Testes | Vitest |

Os dados são um catálogo fictício em memória. O foco do projeto é a camada de interface e a lógica de precificação.

## Scripts

```bash
npm run dev        # ambiente de desenvolvimento
npm run build      # checagem de tipos + build de produção
npm run preview    # serve o build localmente
npm run lint       # ESLint
npm run typecheck  # checagem de tipos
npm test           # testes
```

A integração contínua roda lint, tipos, testes e build a cada push e pull request.

## Estrutura

```
src/
├── components/
│   ├── ui/         primitivas (botão, campo, input, badge, paginação)
│   ├── catalog/    card, grade, filtros, tabela de preço, seletor
│   ├── quote/      lista e formulário de cotação
│   └── layout/     cabeçalho, rodapé, títulos
├── composables/    estado derivado da URL
├── lib/            precificação, consulta, schemas, formatação
├── data/           catálogo e repositório
├── stores/         lista de cotação (Pinia)
├── views/          páginas roteadas
└── router/         definição de rotas
```
