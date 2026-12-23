<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Kamicina — instruções do projeto

## Objetivo e limites

Esta pasta contém a landing page da Kamicina, uma oficina automotiva. A página
ajuda a pessoa a identificar um assunto e preparar uma mensagem para revisar e
copiar. Sem um número aprovado, não criar um link `wa.me`, não simular envio e
não dizer que a mensagem foi entregue.

Use como referência de marca a skill
`.agents/skills/marca-kamicina/SKILL.md` e para o fluxo de contato
`.agents/skills/tipo-preparo-de-mensagem/SKILL.md`.

Não invente telefone, endereço, horário, preços, promoções, garantias,
depoimentos, certificações, resultados ou características da oficina. Fotos de
banco são ilustrativas; não as apresente como imagens reais da equipe ou local.

## Ambiente e stack

- Node.js `20.9.0` ou superior e npm.
- Next.js App Router, React e TypeScript estrito.
- Componentes React em `.tsx`; módulos de dados e lógica em `.ts`.
- Não adicionar arquivos `.js` ou `.jsx` à aplicação. `tsconfig.json` desativa
  JavaScript e deve continuar com `strict: true`.
- Evite dependências novas ou já instaladas que não sejam usadas. Não introduza
  outra biblioteca de animação ou componentes sem uma necessidade aprovada.

## Organização do código

- `app/`: rota, layout, metadata e estilos globais.
- `components/`: interface e comportamento dos componentes da landing.
- `lib/data.ts`: serviços, sinais, tipos de seleção e texto da mensagem.
- `public/images/`: imagens locais usadas na página.
- `docs/imagens.md`: fontes e função editorial das imagens.
- Mantenha cada módulo focado numa responsabilidade. Extraia seções ou lógica
  quando isso melhorar leitura, teste ou reutilização; não imponha limites
  artificiais de linhas nem concentre toda a página num componente monolítico.
- Preserve nomes e conteúdo consistentes com Kamicina; não reutilize briefing
  ou regras específicas de outra landing page.

## Comandos

Na raiz desta pasta:

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npm start
```

Antes de considerar uma alteração pronta, execute `typecheck`, `lint` e `build`.

## Interface e conteúdo

- Escreva em português brasileiro, com frases diretas e úteis.
- Cada seção deve acrescentar orientação diferente; remova microtexto decorativo
  e evite repetir “conversa”, promessas ou chamadas sem necessidade.
- Mantenha hierarquia tipográfica consistente entre o Hero e o restante da
  página.
- Use ícones apenas quando seu significado for claro no contexto. Setas devem
  comunicar navegação ou ação de forma consistente.
- Escolha imagens nítidas, pertinentes ao assunto e sem repetição entre seções.
  Não amplie uma imagem pequena para preencher um quadro grande.
- Use animações para orientar, dar feedback ou criar ritmo. Respeite
  `prefers-reduced-motion` e não atrase a leitura.
- Preserve foco visível, teclado, Escape nos menus e diálogos e textos
  alternativos descritivos.

## Revisão antes da publicação

- Conferir desktop e larguras de 320, 360, 390 e 430 px; não pode haver corte de
  conteúdo nem rolagem horizontal acidental.
- Testar menu, seletores, catálogos, FAQ, diálogo e cópia da mensagem com mouse
  e teclado.
- Verificar imagens, consola do navegador e comportamento com movimento
  reduzido.
- Para publicação na Vercel, usar esta pasta como raiz do projeto, preset
  Next.js e os scripts deste `package.json`; não usar configuração de Vite/Other.
- Não publicar, substituir outro projeto ou enviar alterações ao Git sem
  confirmação do destino e autorização explícita.
