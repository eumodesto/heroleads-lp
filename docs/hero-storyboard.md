# Hero Storyboard — Heroleads LP



## Objetivo

Construir a primeira dobra da landing page da Heroleads com base na referência visual em `docs/reference/hero-reference.png`.



A hero deve demonstrar, de forma visual e comercial, o fluxo de atendimento de um lead imobiliário vindo de anúncio Meta/Facebook Ads até o agendamento da visita.



## Stack

- Next.js

- React

- Tailwind CSS

- GSAP

- ScrollTrigger



## Assets disponíveis

Usar os arquivos em `public/images/hero/`:



- `hand-phone.png`

- `card-property.png`

- `card-new-lead.png`

- `card-ai-active.png`

- `card-automation.png`

- `card-appointment.png`

- `card-conversion.png`



Referência visual geral:

- `docs/reference/hero-reference.png`



## Estrutura visual da hero

A hero deve conter:



- header com logo, menu e botão superior direito;

- título principal e subtítulo;

- fundo branco com degradês e elementos circulares em verde;

- mão com celular como elemento principal;

- tela do celular com interface de WhatsApp construída em React;

- cards flutuantes ao redor do celular;

- composição visual semelhante à referência.



## Comportamento inicial da hero

Ao carregar a página:



- o texto principal entra com animação suave;

- o subtítulo entra em seguida;

- o fundo verde pulsa levemente de forma contínua;

- a mão com o celular entra da direita para a esquerda;

- essa entrada deve ter agilidade, seguida de leve acomodação;

- após entrar, a mão/celular mantém micro movimento sutil;

- os cards ainda não aparecem;

- a tela do celular começa neutra, aguardando interação.



## Comportamento durante a rolagem

A primeira seção deve permanecer fixa durante a narrativa.



A rolagem controla a evolução da animação.



A página só deve seguir para as próximas seções após o fim da timeline da hero.



Usar GSAP ScrollTrigger com:

- `pin`

- `scrub`

- timeline sequencial



## Regras de composição

A composição visual deve acontecer de acordo com as mensagens trocadas no celular.



Cada card externo aparece como consequência da conversa.



Sempre que um card surgir:

- o fundo verde deve dar um pulso adicional;

- o card deve aparecer com fade + leve scale ou fade + pequeno deslocamento.



## Narrativa da conversa

### Imóvel

Sobrado no Residencial Giverny



### Etapa 0 — Estado inicial

- Hero carregada

- Sem cards visíveis

- Celular pronto para receber mensagem



### Etapa 1 — Novo contato

Dentro do celular aparece a origem do lead:

- `Facebook Ads • Sobrado no Residencial Giverny`



Mensagem do lead:

- `Olá! Vi o anúncio do Sobrado no Residencial Giverny e gostaria de saber mais.`



Ação externa:

- aparece o card `Novo Lead`



### Etapa 2 — Automação

Dentro do celular aparece status de identificação:

- `Anúncio identificado automaticamente`

- `Sobrado no Residencial Giverny`



Ação externa:

- aparece o card `Automação`



### Etapa 3 — Ana IA ativa

Mensagem da Ana:

- `Olá, Amanda! Sou a Ana, assistente virtual do Maurício. Vi que você se interessou pelo Sobrado no Residencial Giverny.`



Ação externa:

- aparece o card `Ana IA ativa`



### Etapa 4 — Imóvel indicado

Mensagem da Ana:

- `Esse é o imóvel do anúncio. Separei os principais detalhes para você conhecer melhor.`



Ação externa:

- aparece o card `Imóvel indicado`



### Etapa 5 — Interesse na visita

Mensagem do lead:

- `Gostei. Podemos agendar uma visita?`



Ação externa:

- foco maior na conversa do celular



### Etapa 6 — Disponibilidade

Mensagem da Ana:

- `Claro! Tenho disponibilidade no sábado, às 10h. Posso confirmar sua visita?`



Mensagem do lead:

- `Pode sim.`



### Etapa 7 — Agendamento

Mensagem da Ana:

- `Perfeito, Amanda! Sua visita ao Sobrado no Residencial Giverny está agendada para sábado, às 10h.`



Ação externa:

- aparece o card `Agendamento de visita`



### Etapa final — Conversão

Ação externa:

- aparece o card `Conversão`



Estado final:

- todos os cards visíveis;

- fundo volta ao pulso base discreto;

- hero libera a rolagem para a próxima seção.



## Direção visual

- estética premium;

- layout muito próximo à referência;

- cards flutuantes bem posicionados;

- animações suaves, modernas e elegantes;

- nada exagerado ou chamativo demais.



## Regras importantes

- não usar a imagem `hero-reference.png` como banner final do site;

- usar `hero-reference.png` apenas como referência visual;

- a tela do celular deve ser construída em React;

- os cards podem ser usados como imagens PNG nesta primeira versão;

- o fundo deve ser preferencialmente recriado com Tailwind/CSS;

- a experiência precisa funcionar em desktop primeiro;

- depois adaptar para mobile.


