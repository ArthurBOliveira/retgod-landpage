# Retgod — Summary da Landing Page

## Conceito & Posicionamento

**Marca:** Retgod  
**Tagline:** *"Código de outro nível."*  
**Proposta de valor:** Estúdio de desenvolvimento com 15 anos de experiência entregando web, mobile e games com as tecnologias mais avançadas do mercado. Sem limitações de stack. Do conceito ao lançamento.  
**Tom de voz:** Confiante, direto, premium — mas humano. Sem tecniquês desnecessário.  
**Público-alvo:** Empreendedores, startups, empresas que precisam de produto digital sério.

---

## Identidade Visual Sugerida

**Paleta:**
- Background: `#0A0A0F` (preto com leve tom azul — profundidade)
- Primária: `#7C3AED` (roxo elétrico — tech + criatividade)
- Secundária: `#06B6D4` (ciano — inovação)
- Texto: `#F8FAFC` (branco frio)
- Cards/Superfícies: `#13131A`
- Destaque/CTA: `#A855F7` (roxo vibrante para botões)

**Tipografia:**
- Títulos: **Space Grotesk** ou **Clash Display** (bold, impactante)
- Corpo: **Inter** (legível, moderno)
- Destaques/badges: **JetBrains Mono** (toque de código)

---

## Efeitos Visuais

- **Partículas flutuantes** no hero (tsparticles ou canvas) — grade/rede estilo "matrix tech"
- **Typing animation** no headline principal (Typed.js) — alterna "Web.", "Mobile.", "Games."
- **Fade-in com scroll** em todas as seções (AOS.js ou Framer Motion)
- **Gradiente animado** no background do hero (movimento suave)
- **Hover nos cards de serviço** — elevação + borda luminosa roxa/ciana
- **Contador animado** nos números de destaque (15 anos, projetos entregues, etc.)
- **Glassmorphism** nos cards: `backdrop-filter: blur` + borda semitransparente
- **Cursor personalizado** (opcional, mas impactante em desktop)
- **Scroll suave** entre seções (`scroll-behavior: smooth`)
- **Navbar que muda** ao scrollar — de transparente para fundo sólido com blur

---

## Botão WhatsApp Flutuante

**Sempre visível**, fixo no canto inferior direito.  
Número: `[SEU_NUMERO_COM_DDD]`  
Link: `https://wa.me/55[NUMERO]?text=Olá%2C%20vim%20pelo%20site%20da%20Retgod%20e%20quero%20conversar%20sobre%20meu%20projeto.`

**Comportamento:**
- Aparece após 2s de carregamento com animação de entrada (pulse/bounce)
- Ícone do WhatsApp (verde) + tooltip ao hover: *"Fale comigo agora"*
- Em mobile: ocupa posição que não bloqueia conteúdo crítico (testar)
- Animação de pulso suave contínua para chamar atenção

---

## Seções da Página

---

### 1. NAVBAR

**Logo:** `RETGOD` — tipografia bold, talvez com símbolo geométrico simples à esquerda.  
**Links:** Serviços · Como Funciona · Portfólio · Sobre · Contato  
**CTA no menu:** `Fale no WhatsApp →` (botão roxo, sempre visível no desktop)  
**Mobile:** menu hambúrguer com dropdown animado

---

### 2. HERO

**Headline principal** (com typing animation):
> # Criamos produtos digitais que **funcionam de verdade.**

**Subtítulo:**
> Web, mobile e **[games]** — 15 anos entregando código de outro nível com as tecnologias mais avançadas do mercado.

*(o typing animation alterna entre "games", "mobile" e "web" no bracketed word)*

**CTA principal:**
> `💬 Fale no WhatsApp agora →`  

**CTA secundário:**
> `Ver portfólio ↓`

**Números abaixo dos CTAs** (contador animado ao entrar no viewport):

| 15+ | 3 | ∞ |
|-----|---|---|
| Anos de experiência | Frentes de atuação | Possibilidades tecnológicas |

**Background:** partículas animadas em grade + gradiente escuro roxo/azul

---

### 3. SERVIÇOS

**Título da seção:**
> ### O que a Retgod entrega

**Subtítulo:**
> Não nos limitamos a uma stack. Usamos a tecnologia certa para o projeto certo.

**Cards de serviço (3 colunas, com hover animado):**

---

**🌐 Desenvolvimento Web**

Sistemas web, portais, e-commerce, dashboards, APIs e integrações. Interface que impressiona, back-end que sustenta.

- Sites institucionais e landing pages
- Sistemas e plataformas SaaS
- E-commerce e lojas virtuais
- APIs REST & integrações de terceiros
- PWA e aplicações real-time

*Stack: Next.js, Nuxt, React, Vue, Node, .NET, e o que o projeto pedir.*

---

**📱 Desenvolvimento Mobile**

Apps que as pessoas realmente usam. Nativos ou multiplataforma — com performance, UX e design que convertem.

- Apps iOS e Android
- Multiplataforma (React Native, Flutter)
- Integração com câmera, GPS, notificações, pagamentos
- MVP rápido até produto maduro
- Publicação nas lojas incluída

*Stack: Flutter, React Native, Swift, Kotlin — sem limitação.*

---

**🎮 Games**

Jogos com alma. Mecânicas envolventes, gráficos que impressionam — de mobile indie a experiências completas.

- Games 2D e 3D
- Mobile games para iOS e Android
- Games para browser (WebGL)
- Protótipos e MVPs de game
- Engines modernas e física realista

*Stack: Unity, Godot, Phaser, Unreal — conforme o projeto.*

---

### 4. COMO FUNCIONA

**Título:**
> ### Do briefing ao lançamento — sem surpresas

**Subtítulo:**
> Processo claro, comunicação direta e entrega que funciona.

**Etapas (timeline ou steps verticais com linha conectora):**

**01 — Briefing**  
Você conta sua ideia, dor ou necessidade. Sem formulário complicado — uma conversa no WhatsApp já resolve.

**02 — Proposta**  
Escopo detalhado, prazo realista e investimento transparente. Nada de custo surpresa no meio do projeto.

**03 — Desenvolvimento**  
Entregas parciais em ciclos curtos. Você acompanha o progresso, dá feedback e vê o produto tomando forma.

**04 — Lançamento**  
Deploy, publicação nas lojas ou go-live no servidor. Suporte pós-lançamento e ajustes incluídos.

---

### 5. PORTFÓLIO

**Título:**
> ### Projetos que saíram do papel

**Subtítulo:**
> *(a preencher com projetos reais)*

**Grid de cards** com imagem, nome do projeto, categoria (Web / Mobile / Game), breve descrição e link (se aplicável).

> **[PLACEHOLDER — adicionar projetos aqui]**

**CTA abaixo do portfólio:**
> `Quer ver mais? Fale comigo →` (link WhatsApp)

---

### 6. POR QUE A RETGOD?

**Título:**
> ### 15 anos de código. Zero tolerância a projeto medíocre.

**Texto:**
> A Retgod não é uma fábrica de sites. É um estúdio de desenvolvimento onde cada projeto recebe atenção real — da arquitetura ao pixel final.
>
> Trabalhamos com as tecnologias mais atuais do mercado porque acreditamos que a ferramenta certa faz diferença. E com 15 anos de experiência, sabemos exatamente qual escolher para cada cenário.

**Diferenciais (ícones + texto curto):**

- **⚡ Tecnologia sem limitação** — Não somos reféns de uma stack. Escolhemos a melhor ferramenta para cada projeto.
- **🎯 Foco em resultado** — Entregamos produto, não só código. O que importa é funcionar para o seu negócio.
- **🔍 Comunicação direta** — Sem intermediários, sem suporte-robô. Você fala diretamente com quem desenvolve.
- **🛡️ Código de qualidade** — Arquitetura sólida, testes, documentação. Produto que escala e não vira pesadelo de manutenção.
- **📦 Entrega incremental** — Ciclos curtos, feedback constante. Você nunca fica no escuro sobre onde está o projeto.
- **🤝 Suporte pós-entrega** — O projeto não acaba no deploy. Ajustes, bugfixes e evolução contínua.

---

### 7. DEPOIMENTOS

**Título:**
> ### O que dizem quem já trabalhou com a Retgod

**Grid de 3 depoimentos** com foto, nome, cargo e empresa.

> **[PLACEHOLDER — adicionar depoimentos reais de clientes]**

---

### 8. FAQ

**Título:**
> ### Perguntas frequentes

---

**Qual o prazo médio de um projeto?**  
Depende da complexidade. Uma landing page pode sair em 1–2 semanas. Um sistema ou app completo pode levar de 2 a 6 meses. Na proposta, você recebe um prazo detalhado e realista — sem promessa furada.

---

**Vocês atendem todo o Brasil?**  
Sim. Trabalhamos 100% remoto com clientes de qualquer estado. A comunicação é feita por WhatsApp, videoconferência e e-mail.

---

**Como funciona o pagamento?**  
Normalmente entrada + parcelas por etapa entregue. Os detalhes são combinados na proposta e variam conforme o escopo do projeto.

---

**Posso acompanhar o desenvolvimento?**  
Sim, e isso é parte do processo. Fazemos entregas parciais e demos periódicas para que você veja o produto evoluindo e possa dar feedback em tempo real.

---

**Vocês fazem manutenção após o lançamento?**  
Sim. Oferecemos suporte pós-lançamento para ajustes, correções e evoluções do produto. Podemos fechar um plano de manutenção mensal conforme a necessidade.

---

**Já tenho o design pronto. Vocês só desenvolvem?**  
Claro. Se você já tem Figma, protótipo ou referência visual, a gente só executa o desenvolvimento.

---

**Vocês fazem redesign de sistema existente?**  
Sim. Tanto modernização visual quanto refatoração técnica — ou os dois juntos.

---

### 9. CTA FINAL

**Fundo:** gradiente roxo/ciano — destaque máximo na página.

**Título:**
> ## Pronto para tirar seu projeto do papel?

**Texto:**
> Conte sua ideia. Sem compromisso, sem formulário — uma conversa no WhatsApp já é o suficiente para começar.

**Botão:**
> `💬 Falar com a Retgod agora →`

*(link WhatsApp com mensagem pré-preenchida)*

---

### 10. FOOTER

**Logo RETGOD** à esquerda.

**Links rápidos:** Serviços · Portfólio · Como Funciona · Contato

**Contato:**
- WhatsApp: `[SEU_NUMERO]`
- E-mail: `[SEU_EMAIL]`

**Redes sociais** (ícones): GitHub · LinkedIn · Instagram *(adicionar conforme aplicável)*

**Rodapé:**
> © 2025 Retgod. Todos os direitos reservados.

---

## Notas Técnicas

- **Framework recomendado:** Next.js ou Nuxt 3 (SSG para performance e SEO)
- **Animações:** Framer Motion (React) ou @vueuse/motion (Nuxt) + AOS para scroll
- **Partículas:** tsparticles
- **Formulário/Contato:** apenas WhatsApp — sem backend desnecessário
- **Deploy:** Vercel ou Netlify (gratuito, performance excelente)
- **Analytics:** Google Analytics 4 + Meta Pixel (se quiser rodar tráfego pago)
- **SEO:** meta tags completas, Open Graph, sitemap, robots.txt
- **Performance:** imagens WebP, lazy loading, Core Web Vitals verde
