# Inventário Técnico e Visual da Hero Estática

Este documento registra o estado atual implementado da primeira dobra da landing page Heroleads. Ele descreve apenas o que existe no projeto neste momento.

## 1. Estado Atual Aprovado

### Visualmente aprovado

- Primeira dobra estática da Hero em desktop.
- Composição central com mão segurando celular.
- Cards flutuantes ao redor do aparelho em uma diagramação aprovada na camada atual.
- Fundo branco com glow radial e círculos concêntricos em CSS.
- Header com logo Heroleads, navegação e CTA.
- Headline e subtítulo centralizados.
- Celular usando imagem com furo transparente e tela WhatsApp construída em React por baixo da moldura.
- Cards externos reconstruídos em React com textos, ícones SVG e imagem do imóvel.
- Uso de SVGs para ícones que exigem fidelidade visual.

### Em construção

- Refinamento interno da tela do WhatsApp ainda pode evoluir em futuras camadas.
- Mensagens da conversa já têm atributos `data-whatsapp-message` e `data-scroll-step`, preparando a estrutura para animação posterior.
- Componentes de debug existem, mas não fazem parte da visualização final normal.

### Ainda não implementado

- GSAP.
- ScrollTrigger.
- Pin.
- Scrub.
- Timeline de revelação das mensagens.
- Animação de entrada da mão/celular.
- Animação dos cards.
- Próximas seções da landing page.
- Responsivo/mobile.
- Commit da versão estática.

### Fora de escopo por enquanto

- Motion.
- Scroll narrativo.
- Integração com dados reais.
- Formulários.
- Navegação funcional para seções ainda inexistentes.
- Otimização mobile.

## 2. Arquitetura Atual

### Entrada da página

| Arquivo | Responsabilidade |
|---|---|
| `src/app/page.tsx` | Renderiza a Hero dentro de `Suspense`. Importa `HeroSection`. |
| `src/app/layout.tsx` | Define `html`, `body`, fontes Geist, metadados e `suppressHydrationWarning` no body. |
| `src/app/globals.css` | Importa Tailwind, define variáveis de cor, fonte global, `box-sizing` e `scroll-behavior`. |

### Componentes da Hero

| Arquivo | Responsabilidade |
|---|---|
| `src/components/hero/HeroSection.tsx` | Componente cliente principal. Lê `useSearchParams`, calcula debug e monta as camadas: fundo, cards, telefone, header, copy e overlays de debug. |
| `src/components/hero/HeroCanvas.tsx` | Cria o canvas-base escalável. Usa `ResizeObserver`, `window.innerHeight` e `computeHeroScale`. |
| `src/components/hero/HeroBackground.tsx` | Renderiza fundo branco, glow radial e círculos concêntricos. |
| `src/components/hero/HeroHeader.tsx` | Renderiza logo, menu e CTA em coordenadas absolutas. |
| `src/components/hero/HeroCopy.tsx` | Renderiza headline e subtítulo em coordenadas absolutas. |
| `src/components/hero/HeroPhone.tsx` | Posiciona o telefone/mão, renderiza `PhoneWhatsAppChat` atrás e o PNG transparente por cima. |
| `src/components/hero/PhoneWhatsAppChat.tsx` | Recria a tela do WhatsApp com React, ícones SVG, status bar, header, bolhas e composer. |
| `src/components/hero/HeroCards.tsx` | Reexporta `HeroCards` de `cards/index.tsx`. |
| `src/components/hero/HeroCardSlots.tsx` | Overlay de debug para visualizar slots dos cards. |
| `src/components/hero/HeroDebugOverlay.tsx` | Overlay de debug para canvas e guias. |

### Componentes dos cards

| Arquivo | Responsabilidade |
|---|---|
| `src/components/hero/cards/index.tsx` | Mapeia `HeroCardSlotId` para o componente de card correspondente e renderiza todos os slots de `HERO_CARD_SLOTS`. |
| `src/components/hero/cards/HeroCardFrame.tsx` | Aplica posicionamento absoluto, largura, rotação, z-index, borda, fundo e sombra aos cards. |
| `src/components/hero/cards/CardAiActive.tsx` | Card “Ana IA ativa”. |
| `src/components/hero/cards/CardNewLead.tsx` | Card “Novo Lead”. |
| `src/components/hero/cards/CardAutomation.tsx` | Card “Automação”. |
| `src/components/hero/cards/CardProperty.tsx` | Card “Imóvel indicado”, com foto do imóvel a partir de `card-property.png`. |
| `src/components/hero/cards/CardAppointment.tsx` | Card “Agendamento de visita”. |
| `src/components/hero/cards/CardConversion.tsx` | Card “Conversão”. |
| `src/components/hero/cards/icons.tsx` | Biblioteca local de ícones/componentes SVG inline ainda usada em alguns pontos, como `CardIconBadge`, `StatusDot`, `IconUser`, `IconHome`, `IconAutomationCheck`, `IconFlowPerson` e outros. |

### Dados

| Arquivo | Responsabilidade |
|---|---|
| `src/data/hero-layout.ts` | Fonte de verdade para canvas, coordenadas, z-index, telefone, tela interna, círculos, glow, header, copy e slots dos cards. |
| `src/data/hero-conversation.ts` | Dados da narrativa planejada da conversa. Atualmente `PhoneWhatsAppChat.tsx` mantém sua própria lista local de mensagens para a tela renderizada. |

### Dependências internas

- `page.tsx` -> `HeroSection`.
- `HeroSection` -> `HeroCanvas`, `HeroBackground`, `HeroCards`, `HeroCardSlots`, `HeroPhone`, `HeroHeader`, `HeroCopy`, `HeroDebugOverlay`.
- `HeroCanvas` -> `computeHeroScale`, `HERO_CANVAS`.
- `HeroBackground` -> `HERO_CIRCLES`, `HERO_GLOW`, `HERO_Z_INDEX`.
- `HeroHeader` -> `HERO_CANVAS`, `HERO_HEADER`, `HERO_Z_INDEX`.
- `HeroCopy` -> `HERO_CANVAS`, `HERO_COPY`, `HERO_Z_INDEX`.
- `HeroPhone` -> `HERO_PHONE`, `HERO_Z_INDEX`, `PhoneWhatsAppChat`, `mao-celular-fundo-transparente.png`.
- `PhoneWhatsAppChat` -> `HERO_SCREEN`, SVGs em `public/icons/whatsapp-screen`.
- Cards -> `HERO_CARD_SLOTS`, `HeroCardFrame`, SVGs em `public/images/hero`, imagem `card-property.png`.

## 3. Sistema de Composição Visual

### Canvas-base

Valores reais em `src/data/hero-layout.ts`:

```ts
HERO_CANVAS = {
  width: 1448,
  height: 1086,
}
```

### Escala

`computeHeroScale(viewportWidth, viewportHeight)` retorna:

```ts
Math.min(
  viewportWidth / HERO_CANVAS.width,
  viewportHeight / HERO_CANVAS.height,
  1,
)
```

`HeroCanvas` aplica `transform: scale(${scale})` com origem `top-left`. O canvas permanece com coordenadas absolutas internas de `1448 × 1086`.

### Z-index

Valores reais:

```ts
HERO_Z_INDEX = {
  background: 0,
  slots: 10,
  phone: 20,
  cards: 25,
  chrome: 30,
  debug: 40,
}
```

### Ordem real de camadas em `HeroSection`

1. `HeroBackground`
2. `HeroCards`
3. `HeroCardSlots` quando `debug`
4. `HeroPhone`
5. `HeroHeader`
6. `HeroCopy`
7. `HeroDebugOverlay`

Observação: apesar de `HeroCards` aparecer no JSX antes de `HeroPhone`, os cards usam `zIndex: 25` e o telefone usa `zIndex: 20`, ficando visualmente acima do telefone quando houver sobreposição.

### Mão/celular

Valores reais:

```ts
HERO_PHONE = {
  x: 504,
  y: 382,
  width: 441,
  height: 704,
}
```

Runtime atual:

- `HeroPhone` renderiza `PhoneWhatsAppChat` primeiro.
- Em seguida renderiza `public/images/hero/mao-celular-fundo-transparente.png` com `z-20`.
- A conversa fica atrás da imagem do aparelho.

### Área interna da tela

Valores reais:

```ts
HERO_SCREEN = {
  inset: {
    x: 74,
    y: 19,
    width: 241,
    height: 521,
  },
  radius: {
    top: 29,
    bottom: 29,
  },
}
```

Esses valores foram ajustados a partir do furo transparente real do PNG `mao-celular-fundo-transparente.png`.

### Fundo, glow e círculos

Valores reais:

```ts
HERO_CIRCLES = [
  { cx: 724, cy: 700, radius: 460 },
  { cx: 724, cy: 700, radius: 340 },
  { cx: 724, cy: 700, radius: 230 },
]

HERO_GLOW = {
  cx: 724,
  cy: 650,
  radius: 420,
  inner: "rgba(245, 239, 93, 0.35)",
  mid: "rgba(157, 244, 169, 0.28)",
  outer: "rgba(255, 255, 255, 0)",
}
```

O glow é um `radial-gradient` gerado em `HeroBackground`.

### Header

Valores reais:

```ts
HERO_HEADER = {
  logo: { x: 80, y: 36 },
  nav: { y: 48 },
  cta: { x: 1230, y: 36 },
}
```

O `nav` é centralizado por `left: HERO_CANVAS.width / 2` e `-translate-x-1/2`.

### Headline e subtítulo

Valores reais:

```ts
HERO_COPY = {
  headline: {
    y: 118,
    maxWidth: 920,
    fontSize: 61,
    lineHeight: 1.08,
  },
  subtitle: {
    y: 262,
    maxWidth: 680,
    fontSize: 19,
    lineHeight: 1.42,
  },
}
```

Ambos são centralizados por `left: HERO_CANVAS.width / 2`.

### Slots dos cards

Valores reais:

| id | x | y | width | height | rotate |
|---|---:|---:|---:|---:|---:|
| `ai-active` | 205 | 410 | 260 | 86 | -6 |
| `new-lead` | 1008 | 378 | 292 | 92 | 0 |
| `automation` | 252 | 558 | 250 | 182 | 0 |
| `property` | 966 | 602 | 282 | 172 | 0 |
| `appointment` | 178 | 840 | 294 | 120 | -6 |
| `conversion` | 1138 | 880 | 252 | 102 | -5 |

## 4. Inventário de Assets

### Imagens da Hero

| Arquivo | Caminho | Tipo | Onde é usado | Asset final ou referência | Possibilidade de animação | Observações |
|---|---|---|---|---|---|---|
| `mao-celular-fundo-transparente.png` | `public/images/hero/mao-celular-fundo-transparente.png` | PNG | `HeroPhone` | Final runtime | Alta: mão/celular pode entrar, flutuar ou participar de pin/scroll | Asset atual principal; possui furo transparente para a tela React. |
| `mao-celular.png` | `public/images/hero/mao-celular.png` | PNG | Não usado atualmente no runtime | Alternativo / histórico | Baixa no estado atual | Versão anterior com tela verde. |
| `hand-phone.png` | `public/images/hero/hand-phone.png` | PNG | Não usado atualmente no runtime | Alternativo / histórico | Baixa no estado atual | Asset inicial disponível, substituído no fluxo atual. |
| `card-property.png` | `public/images/hero/card-property.png` | PNG | `CardProperty`, como imagem recortada do imóvel | Final runtime para foto do imóvel | Média: pode animar dentro do card | Também existe cópia como referência em `docs/reference/cards/property-reference.png`. |
| `card-ai-active.png` | `public/images/hero/card-ai-active.png` | PNG | Não usado no runtime atual dos cards React | Histórico / referência disponível | Baixa | Card foi reconstruído em React. |
| `card-new-lead.png` | `public/images/hero/card-new-lead.png` | PNG | Não usado no runtime atual dos cards React | Histórico / referência disponível | Baixa | Card foi reconstruído em React. |
| `card-automation.png` | `public/images/hero/card-automation.png` | PNG | Não usado no runtime atual dos cards React | Histórico / referência disponível | Baixa | Card foi reconstruído em React. |
| `card-appointment.png` | `public/images/hero/card-appointment.png` | PNG | Não usado no runtime atual dos cards React | Histórico / referência disponível | Baixa | Card foi reconstruído em React. |
| `card-conversion.png` | `public/images/hero/card-conversion.png` | PNG | Não usado no runtime atual dos cards React | Histórico / referência disponível | Baixa | Card foi reconstruído em React. |

### SVGs em `public/images/hero`

| Arquivo | Caminho | Tipo | Onde é usado | Asset final ou referência | Possibilidade de animação | Observações |
|---|---|---|---|---|---|---|
| `icon-ai-agent.svg` | `public/images/hero/icon-ai-agent.svg` | SVG | `CardAiActive`, `CardAutomation` | Final runtime | Alta | Ícone fornecido para agente IA. |
| `icon-arrow.svg` | `public/images/hero/icon-arrow.svg` | SVG | `CardAutomation` | Final runtime | Alta | Setas do fluxo Lead -> IA -> Agenda. |
| `icon-automation.svg` | `public/images/hero/icon-automation.svg` | SVG | `CardAutomation` | Final runtime | Alta | Badge do card Automação. |
| `icon-bedroom-gray.svg` | `public/images/hero/icon-bedroom-gray.svg` | SVG | `CardProperty` | Final runtime | Média | Ícone cinza de quartos. |
| `icon-calendar.svg` | `public/images/hero/icon-calendar.svg` | SVG | `CardAppointment`, `CardAutomation` | Final runtime | Alta | Ícone de calendário. |
| `icon-chart.svg` | `public/images/hero/icon-chart.svg` | SVG | `CardConversion` | Final runtime | Alta | Gráfico principal do card Conversão. |
| `icon-conversion.svg` | `public/images/hero/icon-conversion.svg` | SVG | `CardConversion` | Final runtime | Alta | Badge do card Conversão. |
| `icon-house.svg` | `public/images/hero/icon-house.svg` | SVG | `CardProperty` | Final runtime | Média | Badge do card Imóvel indicado. |
| `icon-instagram-gray.svg` | `public/images/hero/icon-instagram-gray.svg` | SVG | `CardNewLead` | Final runtime | Média | Ícone cinza Instagram Ads. |
| `icon-map-gray.svg` | `public/images/hero/icon-map-gray.svg` | SVG | `CardAppointment` | Final runtime | Média | Ícone cinza de localização. |
| `icon-response-gray.svg` | `public/images/hero/icon-response-gray.svg` | SVG | `CardAiActive` | Final runtime | Média | Ícone cinza “Resposta em 4s”. |

### SVGs da tela WhatsApp

Todos estão em `public/icons/whatsapp-screen/` e são usados em `PhoneWhatsAppChat.tsx`.

| Arquivo | Tipo | Onde é usado | Possibilidade de animação | Observações |
|---|---|---|---|---|
| `avatar-placeholder.svg` | SVG | Header do WhatsApp | Média | Avatar atual da conversa. |
| `back-arrow.svg` | SVG | Header do WhatsApp | Baixa | Ícone de voltar. |
| `battery.svg` | SVG | Status bar | Baixa | Ícone de bateria. |
| `camera.svg` | SVG | Composer | Baixa | Ícone de câmera. |
| `cellular.svg` | SVG | Status bar | Baixa | Ícone de sinal celular. |
| `double-check.svg` | SVG | Bolhas enviadas | Alta | Pode animar conforme mensagem enviada/lida. |
| `emoji.svg` | SVG | Composer | Baixa | Ícone do input. |
| `home-indicator.svg` | SVG | Rodapé da tela | Baixa | Barra inferior do iPhone. |
| `microphone.svg` | SVG | Botão de áudio | Média | Pode trocar por `send.svg` em animações futuras. |
| `more-vertical.svg` | SVG | Header do WhatsApp | Baixa | Menu. |
| `paperclip.svg` | SVG | Composer | Baixa | Anexo. |
| `phone.svg` | SVG | Header do WhatsApp | Baixa | Ligação. |
| `search.svg` | SVG | Não usado atualmente | Baixa | Disponível. |
| `send.svg` | SVG | Não usado atualmente | Média | Disponível para estado de envio. |
| `single-check.svg` | SVG | Estrutura de mensagens, se `status: "single"` | Alta | Disponível para motion. |
| `video.svg` | SVG | Header do WhatsApp | Baixa | Vídeo. |
| `wifi.svg` | SVG | Status bar | Baixa | Wi-Fi. |

### Referências

| Arquivo | Caminho | Tipo | Onde é usado | Asset final ou referência | Observações |
|---|---|---|---|---|---|
| `hero-reference.png` | `docs/reference/hero-reference.png` | PNG | Não usado em runtime | Referência | Referência visual geral original. |
| `ai-active-reference.png` | `docs/reference/cards/ai-active-reference.png` | PNG | Não usado em runtime | Referência | Referência do card. |
| `new-lead-reference.png` | `docs/reference/cards/new-lead-reference.png` | PNG | Não usado em runtime | Referência | Referência do card. |
| `automation-reference.png` | `docs/reference/cards/automation-reference.png` | PNG | Não usado em runtime | Referência | Referência do card. |
| `property-reference.png` | `docs/reference/cards/property-reference.png` | PNG | Não usado em runtime | Referência | Referência do card. |
| `appointment-reference.png` | `docs/reference/cards/appointment-reference.png` | PNG | Não usado em runtime | Referência | Referência do card. |
| `conversion-reference.png` | `docs/reference/cards/conversion-reference.png` | PNG | Não usado em runtime | Referência | Referência do card. |
| `hero-capture-1448x1086.png` | `docs/validation/hero-capture-1448x1086.png` | PNG | Não usado em runtime | Screenshot de validação | Registro visual em validação. |
| `entrega-1-notes.md` | `docs/validation/entrega-1-notes.md` | Markdown | Não usado em runtime | Notas de validação | Documento auxiliar. |

## 5. Decisões Que Deram Certo

- Usar canvas-base fixo em vez de layout fluido fragmentado. Isso estabilizou a comparação visual.
- Centralizar valores visuais em `src/data/hero-layout.ts`. Isso tornou ajustes de composição previsíveis.
- Construir por camadas: fundo, cards, telefone, header/copy e debug.
- Aprovar a estática antes de iniciar motion.
- Usar SVGs para ícones com exigência de fidelidade.
- Usar imagens para elementos fotográficos, como mão/celular e foto do imóvel.
- Reconstruir cards em React para preservar texto, escala e capacidade futura de animação.
- Separar referências (`docs/reference`) de assets usados em runtime (`public`).
- Comparar visualmente com referência em viewport fixo.
- Não improvisar ícones a partir de PNG quando o objetivo é fidelidade.
- Dividir tarefas visuais em rodadas menores: telefone, tela, ícones, cards, composição.

## 6. Problemas Encontrados e Soluções

| Problema | Causa | Solução aplicada | Regra preventiva |
|---|---|---|---|
| Proporção do celular inconsistente | Assets de telefone diferentes e com áreas internas distintas | Padronização em `mao-celular-fundo-transparente.png` com dimensões `441 × 704` | Medir o asset final antes de posicionar tela ou cards. |
| Diferença entre `mao-celular.png` e `hand-phone.png` | Um asset tinha tela verde; outro não era o encaixe final desejado | Uso do PNG com furo transparente como camada superior | Para UI em React por baixo, preferir tela transparente. |
| Tela de WhatsApp fora da proporção | Coordenadas antigas não batiam com o furo transparente real | Ajuste para `x: 74`, `y: 19`, `width: 241`, `height: 521` | Calcular o retângulo do furo antes de implementar UI. |
| Cards PNG com perda de qualidade/limitação | PNGs tinham conteúdo fechado, difícil de alterar fielmente | Cards reconstruídos em React com SVGs e texto | Usar PNG apenas para foto/asset final; usar React para UI editável. |
| Necessidade de SVG | Ícones precisavam bater com referência e escalar limpos | SVGs copiados para `public/images/hero` e `public/icons/whatsapp-screen` | Solicitar SVGs sempre que houver ícone de UI. |
| Reconstrução imprecisa de ícones | Ícones inline improvisados não batiam com assets fornecidos | Substituição por SVGs reais enviados | Não redesenhar manualmente quando há asset aprovado. |
| Tarefas visuais grandes demais | Mudanças amplas dificultavam validação | Rodadas pequenas e focalizadas | Uma camada visual por vez. |
| Mistura entre planejamento, implementação e validação | Solicitações combinavam refinamento, motion e próximas seções | Separar estado estático, inventário e próxima camada | Documentar escopo antes de avançar para motion. |
| Erro de hidratação no body | Extensão do navegador injetou atributos `bis_register` e `__processed...` | `suppressHydrationWarning` no `body` em `layout.tsx` | Identificar se mismatch vem do app ou de extensão antes de alterar UI. |

## 7. Fluxo Reutilizável Para Próximas Heroes

1. Definir referência visual e canvas-base.
2. Inventariar assets antes de implementar.
3. Separar imagens fotográficas, SVGs e componentes React.
4. Planejar entregas por camada visual.
5. Construir estática por camadas.
6. Validar em viewport fixo.
7. Commitar a versão estática aprovada.
8. Só então iniciar motion com GSAP.

## 8. Próxima Camada Estática

### Objetivo

Refinar a tela interna do WhatsApp para consolidar o estado inicial antes de motion.

### Arquivos envolvidos

- `src/components/hero/PhoneWhatsAppChat.tsx`
- `src/data/hero-layout.ts` somente se o recorte da tela precisar de ajuste fino.
- `public/icons/whatsapp-screen/*` se novos ícones forem necessários.
- `public/images/hero/mao-celular-fundo-transparente.png` não deve ser alterado.

### Assets necessários

- Referência visual final da tela interna, se houver.
- Avatar definitivo da Ana IA, se diferente do `avatar-placeholder.svg`.
- Textura de fundo do WhatsApp, se houver asset específico.

### Critérios visuais de aprovação

- A tela deve permanecer encaixada no furo transparente do aparelho.
- Dynamic Island e bordas do aparelho não podem ser cobertas por React.
- Status bar deve parecer integrada ao iPhone.
- Header do WhatsApp deve ser legível mesmo na escala da hero.
- Campo de mensagem e home indicator devem caber sem invadir a moldura.
- As mensagens devem estar estruturadas para posterior animação por `data-scroll-step`.

### Riscos

- Inserir muitas mensagens na fase estática pode poluir a primeira dobra.
- Ajustar coordenadas do telefone pode desalinhar a composição dos cards já aprovada.
- Recriar assets manualmente pode reduzir fidelidade.

### O que não pode ser alterado

- Composição aprovada dos cards ao redor do telefone.
- Header, headline e subtítulo.
- Fundo, glow e círculos, salvo solicitação específica.
- Posição e escala da mão/celular.
- Próximas seções.
- GSAP, ScrollTrigger, pin ou scrub.

