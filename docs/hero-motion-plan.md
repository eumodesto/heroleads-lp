# Plano de Motion — Hero Heroleads

**Estado de partida:** Hero estática aprovada no commit `709eff6 — feat: complete approved static hero composition`.

Este documento define a direção técnica e narrativa do motion. Ele não implementa animações nem altera a composição estática aprovada.

## 1. Objetivo

A primeira dobra deve contar uma história comercial por scroll:

1. Um lead chega.
2. A automação identifica a origem.
3. Ana IA assume o atendimento.
4. Um imóvel é apresentado.
5. O lead demonstra interesse.
6. A visita é confirmada.
7. A conversão é evidenciada.

A experiência deve ser premium, clara e funcional — não uma sequência de efeitos decorativos.

## 2. Stack autorizada

- `gsap`
- `ScrollTrigger` (plugin GSAP)
- `@gsap/react`
- `useGSAP()`
- `gsap.matchMedia()`
- `prefers-reduced-motion`
- Playwright existente, somente para regressão visual

Não adicionar nesta fase: Framer Motion, Lenis, Locomotive Scroll, Three.js, Lottie, Barba ou outra biblioteca de scroll/animação.

## 3. Princípios de motion

- A estática aprovada é a fonte visual de verdade.
- Cada animação deve melhorar leitura, hierarquia ou narrativa.
- Não animar `top`, `left`, `width` ou `height`.
- Priorizar `transform`, `opacity`, `filter` e propriedades SVG.
- Não fazer bounce, giro exagerado, vibração repetitiva ou parallax decorativo.
- O telefone deve ser animado por um wrapper interno; nunca pelo elemento que já sofre a escala do `HeroCanvas`.
- Cards entram por consequência da história, nunca todos juntos.
- O glow verde reage somente a eventos relevantes.
- Respeitar `prefers-reduced-motion`.
- A Hero não pode manter o scroll preso se JavaScript ou timeline falharem.

## 4. Estado de partida protegido

Não descaracterizar sem aprovação:

- `src/data/hero-layout.ts`
- Canvas 1448 × 1086
- posição e escala da mão/celular
- recorte interno `HERO_SCREEN`
- fundo, glow e círculos
- header, headline e subtítulo
- diagramação dos cards
- SVGs e assets aprovados

Arquivos-base que serão consultados:

- `docs/hero-static-inventory.md`
- `docs/hero-storyboard.md`
- `src/data/hero-layout.ts`
- `src/data/hero-conversation.ts`
- `src/components/hero/`

## 5. Identificadores de motion

Antes de qualquer efeito visível, adicionar `data-motion` aos elementos já existentes:

| Elemento | data-motion |
|---|---|
| Headline | `hero-title` |
| Subtítulo | `hero-subtitle` |
| Glow | `hero-glow` |
| Wrapper interno do telefone | `hero-phone-stage` |
| Telefone/mão | `hero-phone` |
| Card IA | `hero-card-ai-active` |
| Card lead | `hero-card-new-lead` |
| Card automação | `hero-card-automation` |
| Card imóvel | `hero-card-property` |
| Card agendamento | `hero-card-appointment` |
| Card conversão | `hero-card-conversion` |
| Header do WhatsApp | `whatsapp-header` |
| Composer do WhatsApp | `whatsapp-composer` |
| Mensagens | `whatsapp-message-[id]` |
| Gráfico de conversão | `conversion-chart` |
| Valor de conversão | `conversion-value` |
| Fluxo da automação | `automation-flow` |
| Status agendamento | `appointment-status` |

Esses atributos devem ser semânticos, estáveis e não alterar visualmente o layout.

## 6. Arquitetura futura

```text
src/components/hero/
├── HeroMotion.tsx
└── motion/
    ├── hero-intro.ts
    ├── hero-scroll-story.ts
    ├── hero-selectors.ts
    └── hero-motion-config.ts
```

### Responsabilidades

- `HeroMotion.tsx`: ponto client-side com `useGSAP()`, registra plugins e monta/limpa animações.
- `hero-intro.ts`: timeline automática de entrada.
- `hero-scroll-story.ts`: timeline de ScrollTrigger, pin, scrub e etapas narrativas.
- `hero-selectors.ts`: resolve elementos exclusivamente dentro do escopo da Hero.
- `hero-motion-config.ts`: concentra durações, easings, distâncias, escalas e faixas de scroll.

Não misturar JSX, layout estático e timelines no mesmo arquivo.

## 7. Timeline de entrada

Acontece uma vez no carregamento, antes da narrativa de scroll.

| Ordem | Elemento | Comportamento |
|---:|---|---|
| 1 | Glow | inicia discreto, pulsa e expande suavemente |
| 2 | Telefone/mão | entra de baixo com pequena escala |
| 3 | Telefone/mão | balanço mínimo de atenção e retorno ao neutro |
| 4 | Headline | revela por linha/palavra, com máscara e deslocamento leve |
| 5 | Subtítulo | entra após o título |
| 6 | Cards | continuam ocultos ou discretos até a história começar |

Direção inicial aproximada:

- Telefone: `y: 22 → 0`, `scale: .96 → 1`, rotação curta em torno de `-2° → 1.2° → -.5° → 0°`.
- Título: `opacity: 0 → 1`, `y: 18 → 0`.
- Subtítulo: `opacity: 0 → 1`, `y: 12 → 0`.
- Glow: escala e opacidade moderadas, sem novo blob.

Easings sugeridos: `power3.out`, `power2.out`, `sine.inOut`.

## 8. Narrativa por scroll

A Hero deverá ser fixada durante a história por `ScrollTrigger` com `pin` e `scrub`.

A distância final de scroll deve ser calibrada depois de uma primeira prova; usar uma faixa inicial baseada em viewport, não um valor rígido arbitrário.

| Etapa | Evento | Telefone | Mensagem | Card | Glow |
|---:|---|---|---|---|---|
| 1 | Lead chega | escala base | primeira mensagem do lead aparece | Novo Lead entra | pulso curto |
| 2 | Origem identificada | começa aproximação | contexto do anúncio ganha foco | Automação entra | pulso leve |
| 3 | Ana IA responde | aproximação contínua | resposta da Ana entra | IA ativa entra | pulso médio |
| 4 | Imóvel apresentado | foco na conversa | apresentação do imóvel entra | Imóvel indicado entra | pulso médio |
| 5 | Interesse em visita | foco máximo legível | pedido de visita entra | sem card novo | pulso curto |
| 6 | Visita confirmada | estabiliza | confirmação entra | Agendamento entra | pulso forte |
| 7 | Conversão | estabilizado | conversa conclui | Conversão entra e gráfico cresce | pulso final |

## 9. Telefone em aproximação

O telefone será animado por `data-motion="hero-phone-stage"`.

- Início: escala normal e composição ampla.
- Meio: escala cresce gradualmente, sem cortar a mão ou invadir cedo demais o título.
- Foco: conversa fica confortável para leitura; cards laterais reduzem presença.
- Final: telefone estabiliza para o agendamento e a conversão.

Animar somente `scale`, `x`, `y` e rotação sutil. Não animar dimensões ou posição de layout.

## 10. Mensagens WhatsApp

Cada mensagem deve ter estado por etapa:

- futura: `opacity: 0`;
- entrada: `opacity 0 → 1`, `y: 16 → 0`, `scale: .96 → 1`;
- ativa: `opacity: 1`;
- anterior relevante: `opacity: .30–.55`;
- saída, quando necessária: reduzir opacidade de forma suave.

Nunca apagar todas as mensagens simultaneamente. O composer permanece estável. Não revelar conteúdo fora do recorte da tela.

MVP: manter checks, microfone e botão de envio estáticos.
Evolução posterior: usar `single-check.svg`, `double-check.svg`, `microphone.svg` e `send.svg` para pequenos estados de envio/leitura.

## 11. Cards

Regras gerais:

- Estado inicial: invisível, com `opacity`, escala e `y` reduzidos.
- Entrada: `opacity 0 → 1`, `scale .94 → 1`, `y: 14 → 0`.
- Preservar a rotação e a posição estática aprovada.
- Sem giro excessivo ou bounce.
- Quando telefone for foco, cards antigos podem reduzir opacidade, sem desaparecer de forma brusca.

Ordem: Novo Lead → Automação → IA ativa → Imóvel → Agendamento → Conversão.

## 12. Glow e círculos

O glow central reage aos eventos de maior valor:

| Evento | Intensidade |
|---|---|
| Lead | curta / baixa |
| Automação | baixa |
| Ana IA | média |
| Imóvel | média |
| Agendamento | alta |
| Conversão | alta / final |

Animar `scale`, `opacity` e, se necessário, `filter` no elemento dedicado do glow. Não animar o fundo inteiro.

Os círculos concêntricos ficam essencialmente estáticos. Uma variação mínima de opacidade pode ser usada, apenas se reforçar a leitura.

## 13. SVGs e microanimações

Primeiro MVP de motion:

- fluxo de automação: entrada/realce discreto;
- gráfico de conversão: barras e linha crescem;
- valor `+38%`: entrada simples;
- status de agendamento: pequeno destaque.

Etapa posterior:

- checks de mensagem;
- troca microfone/enviar;
- brilho pontual de ícone de IA.

Nada deve parecer infantil ou competir com a mensagem.

## 14. Responsividade e acessibilidade

- Desktop é referência inicial.
- `gsap.matchMedia()` será usado para breakpoints.
- Mobile terá narrativa reduzida, sem exigir pin longo.
- `prefers-reduced-motion`: mostrar estado estático completo e legível, sem scrub obrigatório.
- Sem JavaScript: Hero precisa continuar visível e utilizável.
- Caso a timeline falhe, o scroll não pode ficar preso.

## 15. Performance e regressão

- Usar `useGSAP()` para escopo e cleanup.
- Não fazer re-render React por frame.
- Não usar seletores globais fora do escopo da Hero.
- Usar `will-change` somente nos poucos elementos realmente animados.
- Validar em 1448 × 1086.
- Rodar `npm run capture:hero`, `npm run lint` e `npm run build` após mudanças visuais relevantes.

## 16. Entregas de motion

1. **Preparação estrutural:** `data-motion`, configuração central e integração GSAP; sem efeito visível.
2. **Entrada:** glow, mão/celular, título e subtítulo.
3. **Pin e aproximação:** ScrollTrigger e telefone com foco de leitura.
4. **Mensagens:** sequência por scroll.
5. **Cards e pulsos:** cards na ordem narrativa e glow reativo.
6. **SVGs:** gráfico, automação, agenda e microanimações.
7. **Responsividade e acessibilidade:** breakpoints, reduced motion e regressão visual.

## 17. Próximo passo seguro

Implementar somente a **Preparação estrutural de motion**, sem animação visível:

- adicionar `data-motion`;
- criar configuração central;
- confirmar `gsap` e `@gsap/react`;
- não criar ScrollTrigger;
- não criar pin;
- não alterar composição estática;
- não iniciar timelines.
