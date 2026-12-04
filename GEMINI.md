# GEMINI.md — Exile Hub (nome provisório)

> Documento mestre de produto, arquitetura e execução. Versão 1.0 — 04/12/2026. Idioma de colaboração: português brasileiro. Produto internacional, inglês como idioma padrão e pt-BR desde o início.

## 1. Missão e instruções permanentes para a IA

Você é o engenheiro de software responsável por construir um portal independente e modular para Path of Exile 2 (PoE2). O objetivo é ser a página inicial do jogador: descobrir ferramentas, planejar personagens, acompanhar campanha, pesquisar itens, preparar mapas, calcular crafting, organizar farm e estudar a economia sem alternar entre dezenas de sites. O portal deve funcionar mesmo quando integrações externas estiverem indisponíveis. Não é um bot nem substitui o cliente do jogo.

- Leia este documento integralmente antes de alterar código. Inspecione o repositório existente, package manager, git status, arquivos de configuração e documentação; preserve o que funciona. Se vazio, inicialize a arquitetura indicada.
- Implemente apenas a próxima fase não concluída, em entregas pequenas e testáveis. Não construa todas as ferramentas de uma vez. Não reescreva módulos estáveis para adicionar um módulo.
- Antes de codificar, registre escopo, dependências e critérios de aceite em `docs/tasks/current.md`. Após executar, atualize `docs/ROADMAP.md`, `docs/CHANGELOG.md`, decisões em `docs/adr/` e testes. Não marque algo concluído sem evidência.
- Não invente endpoints, preços, mecânicas, probabilidades, dados de itens ou licenças. Dados demonstrativos só em fixtures explicitamente rotuladas, nunca como dados reais em produção.
- Se uma integração estiver bloqueada, implemente sua interface, estado indisponível e alternativa manual; prossiga com tarefas independentes. Não contorne restrições. Não peça confirmação para decisões reversíveis; documente hipóteses. Pare antes de despesas, publicação, ações irreversíveis ou mudanças de segurança que exijam autorização.
- Ao finalizar cada fase, informe arquivos alterados, comandos, resultados de testes, screenshots se disponíveis, limitações, riscos e próxima fase. Nunca alegue ter executado teste que não executou.

## 2. Produto e posicionamento

Público: iniciantes, jogadores casuais, jogadores de endgame, traders, crafters, SSF, criadores de builds e comunidades internacionais. Jornada: escolher liga e objetivo → planejar build → completar campanha → preparar endgame → avaliar equipamentos → farmar → revisar progresso. Diferencial: contexto compartilhado entre ferramentas, interface consistente, dados com versão e procedência, uso gratuito sem conta nas utilidades básicas, links externos transparentes quando uma ferramenta própria ainda não existe.

Não copiar código, identidade visual, textos ou bases proprietárias de concorrentes. Nome Exile Hub é provisório; pesquisar domínio, marcas e conflitos antes de publicar. Não usar logotipo oficial. Exibir aviso visível: `This product isn't affiliated with or endorsed by Grinding Gear Games in any way.`

Escopo inicial exclusivo de PoE2; modelar `game`, `realm`, `league` e `patch` para permitir outros ARPGs no futuro sem implementá-los agora. Liga e patch são conceitos distintos; nunca misturar preços de ligas ou versões. Não presumir que toda mecânica existe na versão atual.

### Metas de validação (hipóteses, não previsões)

- Beta: 20 jogadores testando, 10 feedbacks úteis, zero falha crítica de cálculo conhecida.
- Primeira validação pública: 100 usuários semanais, medir retorno em 7 dias, uso por ferramenta, pesquisas sem resultado e cliques em links externos.
- Investigar expansão quando houver uso recorrente; não pagar anúncios antes de validar retenção. Orçamento de infraestrutura inicial alvo R$ 0–60/mês; nenhuma despesa sem autorização do proprietário. Estimativas não incluem trabalho nem taxas de terceiros.

## 3. Restrições e fontes — gate obrigatório

Consulta à documentação oficial em 04/12/2026: GGG informa que novas solicitações de registro de aplicações não estão sendo processadas; os recursos de PoE2 são limitados e stashes de conta, guilda e públicas são documentadas como PoE1. Não depender de acesso OAuth para lançar o MVP. Revalidar cada endpoint, escopo, realm e política antes de implementar integração real.

A política da GGG restringe exploração comercial de sua propriedade intelectual. Portanto o produto começa gratuito; publicidade, doações, patrocínios, assinaturas e funcionalidades pagas ficam desabilitados até análise das políticas/licenças aplicáveis e autorização quando necessária. Não pressupor que uma API pública autoriza redistribuição ou monetização. Não vender currency, itens ou serviços de RMT.

Proibido no projeto: bots, auto-trade, auto-whisper, compra automática, leitura de memória, injeção, modificação de cliente, acesso a APIs internas não documentadas, engenharia reversa de endpoints, pedir POESESSID, contornar rate limits ou usar credenciais alheias. Overlay futuro separado, sujeito a revisão oficial: leitura de tela/clipboard somente uma vez por acionamento manual e com conhecimento do usuário; sem macros no MVP. Nunca automatizar jogabilidade.

### Registro de fontes

| Fonte | Finalidade | Condição |
|---|---|---|
| https://www.pathofexile.com/developer/docs | Política, cadastro, rate limits | Autoridade primária |
| https://www.pathofexile.com/developer/docs/reference | Contratos de API | OAuth e escopos aprovados; verificar realm |
| https://www.pathofexile.com/developer/docs/ | Navegar para File Formats e Data Exports | Validar licença/versão de cada export |
| https://www.pathofexile.com/trade2 | Trade oficial | Link externo; sem chamadas internas não documentadas |
| https://poe.ninja/poe2 | Referência de economia e meta | Não consumir/replicar dados sem autorização e contrato |
| https://poe.show/docs/api | Candidato a provedor econômico | Revisar termos, limites, cobertura e redistribuição |
| https://poe2db.tw/ | Referência de catálogo | Link externo; não copiar base sem permissão |
| https://poe2wiki.net/ | Referência de mecânicas | Conferir licença por conteúdo; atribuição quando aplicável |
| https://pathofbuilding.community/ | Referência de planejador | Verificar licença e formatos antes de integrar |
| https://craftofexile.com/ | Referência de crafting | Link externo ou integração autorizada |
| https://ggatlas.app/poe2 | Pesquisa de mercado | Apenas referência |
| https://poe2.nonglabs.cloud/ | Concorrente de workspace | Apenas referência |

Crie `docs/DATA_SOURCES.md` com proprietário, URL, versão, data de revisão, licença, permissão comercial, permissão de cache/redistribuição, limites, campos disponíveis, responsável e status `approved|pending|blocked`. Apenas `approved` pode alimentar produção. Referências de concorrentes não são aprovação de uso. Exile Atlas e outros portais já reúnem vários módulos; não alegar exclusividade.

## 4. Catálogo de ferramentas e roadmap de produto

Legenda: M = entrada manual/local; D = dados versionados com licença verificada; P = provedor externo aprovado; O = OAuth oficial aprovado; L = link externo. Uma ferramenta pode ter versão M antes de D/P/O. IDs são permanentes. Todas começam `planned`, exceto links realmente verificados e publicados. MVP fases 0–3; fases seguintes não têm prazo fixo.

| ID | Ferramenta | Requisito funcional e aceite mínimo | Fase / dependência |
|---|---|---|---|
| HUB-01 | Diretório de ferramentas | Busca, categorias, favoritos, descrição, idioma, links verificados e aviso de saída | 1 / L |
| HUB-02 | Dashboard | Contexto de liga/patch, atalhos, recentes, favoritos, progresso e estado de dados | 1 / M |
| HUB-03 | Busca global | Busca por ferramentas; catálogo e guias quando publicados; teclado e mobile | 1 / M |
| HUB-04 | Feedback e status | Feedback sem dados sensíveis, changelog, fonte, freshness e status | 1 / M |
| UTIL-01 | Conversor de currency | Taxas manuais, quantidades e inversão; precisão decimal | 2 / M, depois P |
| UTIL-02 | Calculadora de farm | Custo, receitas, tempo, lucro líquido e lucro/hora; histórico local | 2 / M |
| UTIL-03 | Comparador de armas | DPS físico/elemental por intervalo e APS; mostrar hipóteses, não DPS real do personagem | 2 / M |
| UTIL-04 | Calculadora de resistências | Valores atuais, penalidades e cap informados; indicar faltas e excesso | 2 / M |
| UTIL-05 | Calculadora de probabilidade | Chance de ao menos um sucesso, tentativas alvo, custo esperado; independência explícita | 2 / M |
| UTIL-06 | Regex builder | Termos desejados/evitados, escape seguro, preview, copy e limite de comprimento configurável por patch | 2 / M |
| CAMP-01 | Checklist de campanha | Atos, quests, recompensas permanentes, filtros e progresso por personagem | 3 / D ou checklist próprio M |
| CAMP-02 | Leveling planner | Metas por etapa, links de build, gemas e equipamentos planejados | 3 / M |
| CAMP-03 | Diário de personagem | Objetivos, notas, progresso, perfil por liga | 3 / M |
| CORE-01 | Conta opcional | Autenticação própria, sincronização, exportação e exclusão | 4 / infra |
| DATA-01 | Enciclopédia | Busca de bases, uniques, gemas, mods, classes, ascendências e mecânicas | 5 / D |
| DATA-02 | Patch notes | Links oficiais, resumo autoral, diff entre datasets permitidos | 5 / D/L |
| DATA-03 | Item inspector | Colar texto manual, extrair afixos e mostrar ambiguidades; tiers só com fonte | 5 / M+D |
| ECON-01 | Market overview | Preços por liga, pares, horário da amostra, volume se disponível | 6 / P/O |
| ECON-02 | Histórico e watchlist | Série temporal, favoritos, variação com janelas comparáveis | 6 / P/O |
| ECON-03 | Scanner econômico | Tendências, spread observado, volume, custo e risco; sem prometer lucro | 6 / P/O |
| ECON-04 | Alertas | Regras configuráveis, deduplicação, cooldown, opt-in e Discord/email quando autorizado | 6 / P/O |
| ECON-05 | Portfolio | Inventário manual/import autorizado, valorização estimada, custo médio e P&L | 7 / M+P |
| ECON-06 | Farm journal | Sessões, mapas, loot, custos, tempo, comparações e export CSV | 7 / M |
| ECON-07 | Farm advisor | Comparar sessões equivalentes e tamanho amostral; recomendar com incerteza | 7 / M+P |
| TRADE-01 | Trade helper | Compor critérios manualmente e abrir site oficial; nada de compra automática | 8 / M+L |
| TRADE-02 | Price check | Texto colado, comparáveis quando provedor autorizado; caso contrário guia de busca manual | 8 / M+P |
| CRAFT-01 | Craft cost planner | Sequência manual de ações, custos, orçamento e receitas salvas | 9 / M |
| CRAFT-02 | Mod explorer | Prefixos/sufixos, tags, requisitos, ilvl e compatibilidade conforme dataset | 9 / D |
| CRAFT-03 | Craft simulator | Estado, transições, pesos, condições, simulação com seed e intervalo de confiança | 9 / D |
| CRAFT-04 | Craft optimizer | Comparar rotas para alvo com custo/risco, orçamento e regras documentadas | 9 / D+P |
| BUILD-01 | Build library | CRUD, versões, visibilidade, classe, patch, liga, gear, gemas e notas | 10 / M+D |
| BUILD-02 | Passive tree | Grafo versionado, pontos, caminho válido, undo/redo, links compartilháveis | 10 / D |
| BUILD-03 | Import/export build | Arquivos conforme formato documentado; validação, round-trip e incompatibilidade explícita | 10 / D |
| BUILD-04 | Gear planner | Slots, atributos, requisitos, resistências e comparação lado a lado | 10 / D |
| BUILD-05 | Build doctor | Diagnóstico explicável com orçamento e prioridades; sem inventar simulação | 11 / D+P |
| BUILD-06 | Theorycraft engine | Motor determinístico incremental, cobertura de mecânicas explícita, testes de referência | 11 / D |
| END-01 | Atlas planner | Árvore por patch, pontos e validação de conexões e limites | 12 / D |
| END-02 | Waystone inspector | Texto manual, mods permitidos/evitados, avaliação conforme build e risco | 12 / M+D |
| END-03 | Boss planner | Checklist, preparo, mecânicas com fontes e links, custos e histórico | 12 / M+D |
| END-04 | Mechanic planners | Plugins para mecânicas confirmadas da versão (ex.: árvores especiais, templos); remover/arquivar versões antigas | 12 / D |
| END-05 | Map session planner | Orçamento de consumíveis, objetivos e lotes de mapas | 12 / M |
| FILTER-01 | Loot filter editor | Importação local, parser, regras, preview, lint e exportação .filter | 13 / D |
| FILTER-02 | Filter templates | Presets próprios, regras por classe/objetivo e níveis de rigidez | 13 / D |
| FILTER-03 | Filter sync | Somente API oficial autorizada; confirmação do usuário para escrita | 14 / O |
| SOCIAL-01 | Meta/ladder | Rankings oficiais aprovados e cobertura limitada explicitada | 14 / O/P |
| SOCIAL-02 | Comunidade de builds | Publicação opt-in, favoritos, report, moderação e anti-spam | 14 / infra |
| SOCIAL-03 | Guild workspace | Tarefas, metas, inventário manual e compartilhamento com permissões | 14 / M |
| AI-01 | Assistente de jogo | Respostas com fontes/patch, ferramentas determinísticas e recusa a inventar regras | 15 / D+P |
| AI-02 | Recomendações integradas | Explicar upgrades, estratégia e custos a partir dos dados do próprio workspace | 15 / D+P |
| DESK-01 | Companion desktop | Avaliar política, privacidade e viabilidade antes de criar; acionamento manual, sem controle do jogo | 16 / gate |

## 5. Arquitetura técnica proposta

Priorizar monólito modular full-stack, não microserviços. Stack proposta (validar versões estáveis e compatíveis no início): Next.js App Router, TypeScript strict, React, Tailwind CSS, shadcn/ui, Zod, PostgreSQL via Supabase, Supabase Auth apenas na fase 4, Recharts para gráficos, Vitest + Testing Library, Playwright, pnpm, ESLint e formatter. GitHub Actions para CI. Deploy gerenciado com plano compatível com o uso pretendido (verificar limites e termos comerciais). Usar Server Components por padrão e Client Components só quando necessário. Sem Redis, filas externas, microsserviços ou LLM pago no MVP.

```text
src/
  app/[locale]/                 # rotas e layouts
  app/api/v1/                   # handlers com validação
  components/{ui,layout}/
  modules/
    hub/                        # registry, diretório, contexto
    calculators/                # funções puras + componentes
    campaign/
    economy/
    crafting/
    builds/
    endgame/
    filters/
    community/
  domain/                       # tipos compartilhados, unidades e invariantes
  lib/{db,auth,i18n,security,telemetry}/
  providers/                    # adapters, cache e normalização
  messages/{en,pt-BR}.json
supabase/migrations/
tests/{unit,integration,e2e,fixtures}/
docs/{adr,tasks}/
```

Cada módulo contém `domain`, `application`, `infrastructure` (quando necessário), `ui` e testes. Domínio não importa React/DB. Dependência entre módulos por contratos públicos; não importar internals. Registro de ferramentas único gera navegação, busca e status.

### Rotas e UX

`/[locale]`, `/tools`, `/tools/[slug]`, `/campaign`, `/database`, `/economy`, `/crafting`, `/builds`, `/endgame`, `/filters`, `/workspace`, `/settings`, `/changelog`, `/status`, `/privacy`, `/terms` (todas sob locale). Rotas não implementadas mostram diretório/link ou página de status honesta, nunca botão falso. Deep links preservam parâmetros não sensíveis. Contexto de liga/patch no header, sidebar agrupada por jornada, comando de busca, breadcrumbs, favoritos, dashboard, tema escuro padrão com alternativa clara. Mobile responsivo a 360px, teclado, contraste WCAG AA e foco visível. Usar visual original: carvão, cobre e tons neutros, ícones Lucide, sem assets oficiais não autorizados. Estados vazios, loading, error, stale, unavailable e success em cada integração.

### Contratos de domínio

```ts
type GameContext = { game: 'poe2'; realm: string; leagueId: string; patchId: string; locale: 'en' | 'pt-BR' };
type ToolStatus = 'planned' | 'beta' | 'available' | 'blocked' | 'deprecated';
type SourceMeta = { sourceId: string; datasetVersion: string; observedAt: string; fetchedAt: string; quality: 'verified' | 'estimated' | 'manual' | 'demo' };
type DataResult<T> = { state: 'fresh' | 'stale'; data: T; meta: SourceMeta } | { state: 'unavailable'; reason: string };
interface ToolDefinition { id: string; slug: string; category: string; titleKey: string; descriptionKey: string; status: ToolStatus; route?: string; externalUrl?: string; requiresAuth: boolean; }
interface EconomyProvider { getRates(ctx: GameContext): Promise<DataResult<Rate[]>>; }
interface Rate { baseId: string; quoteId: string; quotePerBase: string; volume?: string; }
```

Valores econômicos como decimal string no transporte e numeric no PostgreSQL, nunca float para moeda. UTC para armazenamento; locale para apresentação. Unidades (orbs, currency, segundos, APS) explícitas. Identificadores estáveis e labels traduzidos separados. `null` = desconhecido, não zero. Dados de demonstração isolados do provider de produção.

### Persistência

Fases 1–3: localStorage versionado para preferências, favoritos, sessões e checklists; export/import JSON validado, reset explícito e estratégia de migração. Sem armazenar secrets. Fase 4 em diante, migrations versionadas:

| Entidade | Campos essenciais / regras |
|---|---|
| game_patches, leagues | id, game, realm quando aplicável, label, starts_at, ends_at; chaves de contexto |
| data_sources, dataset_versions | status, license, url, checksum, fetched_at, patch_id |
| catalog_entities | stable_id, kind, patch_id, dataset_id, normalized_json; índices kind/patch e busca |
| profiles, user_preferences | user_id, locale, theme, contexto; RLS por owner |
| workspaces, characters | owner_id, league_id, patch_id, label; RLS |
| favorites, checklists, checklist_progress | owner_id, target_id, estado, updated_at |
| farm_sessions, farm_entries | owner_id, duração, contexto, quantidade, valor unitário, snapshot |
| holdings, transactions | owner_id, item_id, quantity, cost, currency, occurred_at |
| price_snapshots | provider_id, league_id, base_id, quote_id, observed_at, rate, volume; chave única composta |
| watchlists, alert_rules, alert_events | owner_id, target, threshold, cooldown, dedupe_key |
| builds, build_versions | owner_id, visibility, patch_id, revision, content_json |
| craft_plans, loot_filters | owner_id, patch_id, version, validated_content |
| feedback, reports, moderation_events | status, created_at, minimização de PII |
| ingestion_runs | source_id, checkpoint, status, started_at, finished_at, error_code |

Aplicar FK, constraints de valores não negativos quando pertinente, índices por owner/contexto e timestamp. Política RLS deny-by-default; dados públicos apenas de publicação opt-in ou catálogo autorizado. Testar isolamento entre duas contas. Sincronização local→conta por consentimento, idempotência e resolução de conflito por revisão; nunca apagar local antes de confirmar.

### API própria e ingestão

API interna versionada, envelope de erro `{code,message,requestId}`. Rotas candidatas implementadas somente na fase correspondente: GET `/api/v1/tools`, `/catalog/search`, `/economy/rates`, `/economy/history`; CRUD `/workspaces`, `/farm-sessions`, `/builds`, `/watchlists`, `/alerts`; POST `/imports/validate`, `/feedback`. Zod em entradas/saídas externas, limites de tamanho, paginação cursor para listas grandes, autenticação e autorização por recurso. Cálculos simples no cliente, cálculos pesados em worker com timeout quando necessário. Não criar endpoints sem consumidores reais.

Ingestão: adapter → validação → normalização → staging → upsert idempotente → publicação atômica → métricas. Rejeitar schema incompatível, preservar último dataset válido e exibir desatualização. Cache por provider+realm+league+patch+query, TTL conforme contrato, single-flight para evitar stampede, retry com backoff+jitter, obedecer Retry-After e headers da GGG, circuit breaker, limite global, lock por job. Nunca chamar provedor externo a cada page view. Se plano não suporta cron, atualização manual administrativa ou job aprovado. Não inventar periodicidade nem disponibilidade de volume. Monitorar custo, retenção e crescimento de snapshots; usar agregação após janela definida e permitida.

## 6. Fórmulas e critérios de qualidade

- Currency: valor em B = quantidade A × taxa B/A; inversão só se taxa positiva. Conversões cruzadas precisam de caminho e timestamp; não tratar preços indicativos como execução garantida.
- Farm: receita = soma dos valores de loot; lucro = receita − custos; lucro/h = lucro ÷ horas, indefinido se duração zero; separar realizado de estimado e registrar taxa de conversão usada na sessão.
- Arma: DPS base de cada tipo = (mínimo + máximo)/2 × ataques/s; não confundir com DPS de skill, crítico ou multiplicadores de personagem. Não somar tipos incompatíveis sem explicação.
- Resistências: efetiva = min(valor após penalidade, cap configurado), respeitando regras versionadas; déficit = max(0, alvo − efetiva); excesso = max(0, valor após penalidade − cap). Não assumir cap/penalidade fixa de patch.
- Probabilidade independente: P(≥1 sucesso) = 1−(1−p)^n; tentativas para confiança c = ceil(log(1−c)/log(1−p)); tratar p=0/1, c=0/1, n=0 e entradas inválidas. Custo esperado de sucesso geométrico = custo/p apenas se tentativas idênticas e independentes.
- Crafting real: pesos condicionais, elegibilidade e transições verificadas; se desconhecidos, mostrar não calculável. Monte Carlo com seed, N, erro amostral e limites de execução; testes contra casos analíticos.
- Mercado: variação percentual = (atual/anterior−1)×100, não calcular com base zero; distinguir spread, taxas/custos e liquidez. Sem volume, não inventar score de liquidez.
- Build: todo resultado informa cobertura do motor, patch e entradas. Não prometer paridade com PoB antes de testes comparativos e revisão das licenças.

## 7. Roadmap de execução e gates

| Fase | Entrega e critério de saída |
|---|---|
| 0 — Fundação | Repositório, documentação, ADR stack, lint/typecheck/test/build em CI, `.env.example`, README e registry tipado; sem serviços pagos |
| 1 — Portal | Layout, i18n, contexto, diretório, favoritos, busca e páginas de status; navegação e e2e em desktop/mobile; links verificados |
| 2 — Utilitários | Seis calculadoras locais com validação, casos-limite, copy/export onde útil e explicação de fórmula; sem credenciais externas |
| 3 — Campanha | Checklist e diário persistentes por personagem, import/export e referências versionadas; MVP publicado somente após autorização do dono e smoke test |
| 4 — Conta | Auth própria, migração, RLS, consentimento, exclusão e exportação; dois usuários isolados em testes |
| 5 — Dados | Registro de licenças, pipeline versionado, busca e inspector; corpus autorizado e fixtures; rollback validado |
| 6 — Economia | Adapter autorizado, histórico, scanner, alertas opt-in; testes de indisponibilidade, rate limit e isolamento de ligas; se bloqueado, manter manual |
| 7 — Patrimônio e farm | Portfolio, sessões, custos/receitas e relatórios com snapshots; export CSV e reconciliação |
| 8 — Trade | Links oficiais e filtros manuais, price check apenas com dados autorizados; sem automação |
| 9 — Crafting | Planejador manual → catálogo de mods → simulador → otimizador; probabilidades auditáveis e limites de CPU |
| 10 — Builds | Biblioteca, grafo, import/export e gear planner; round-trip e validação de pontos |
| 11 — Build engine | Cobertura incremental, testes dourados, diagnóstico e orçamento; resultados parciais rotulados |
| 12 — Endgame | Atlas, waystones, bosses e mecânicas por patch; fixtures e regras de validade |
| 13 — Filtros | Parser/editor/preview/export; round-trip, mensagens de erro e regras versionadas |
| 14 — Integrações/comunidade | OAuth somente se disponível e aprovado; publicação moderada, guildas manuais, sync com confirmação |
| 15 — IA | Retrieval com fontes, orçamento de tokens, ferramentas determinísticas, proteção contra prompt injection e avaliação de factualidade |
| 16 — Expansão | Avaliar desktop e outros jogos somente após revisão de regras, demanda, custo e manutenção |

Estimativa orientativa para uma pessoa com IA: fases 0–3 em 4–8 semanas de trabalho parcial, dependendo do nível de acabamento e dos dados; as demais podem consumir vários meses ou mais. Não é compromisso de prazo. Fases bloqueadas podem ser puladas com ADR, desde que dependências de outras fases sejam respeitadas. Não iniciar múltiplos módulos grandes em paralelo.

### Definition of Done (cada ferramenta)

Rota funcional, conteúdo real ou manual, acessibilidade, dois idiomas, responsividade, estados de erro, fórmula documentada, testes unitários e e2e do fluxo principal, fonte/patch quando aplicável, sem secrets, sem erros críticos no console, build e typecheck aprovados, documentação atualizada e registry com status verdadeiro. Uma ferramenta `beta` informa limitações. Validar recuperação de storage inválido, offline quando pertinente, erro de provedor e mudança de patch.

## 8. Segurança, privacidade, testes e operação

Secrets apenas no servidor/ambiente; nunca prefixar secret com NEXT_PUBLIC. OAuth futuro: PKCE/state conforme documentação, escopo mínimo, refresh seguro, criptografia de tokens, revogação e logout. CSP, proteção CSRF conforme auth, validação de inputs, escaping, rate limit, headers de segurança, restrição de URL externa (https), sem SSRF. Arquivos de build/filter/CSV limitados por bytes, profundidade e tempo; nunca executar conteúdo importado. Evitar regex arbitrária custosa e CSV formula injection. Não enviar dados de jogadores ao LLM sem consentimento. Não armazenar chat, logs do jogo ou identificadores desnecessários. Aviso de privacidade, retenção, exportação e exclusão; revisar LGPD/GDPR conforme público. Telemetria mínima, sem registrar tokens ou texto privado de itens por padrão.

Testes: Vitest para funções puras, fixtures por patch, testes de contrato para providers, integração de migrations/RLS em ambiente isolado, Playwright para navegação, idioma, persistência, mobile e import/export. CI: `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm test:e2e` (scripts a criar; não assumir existentes). Não ignorar erros para deixar CI verde. Teste de performance: metas iniciais LCP <2.5s em condições representativas, busca local <200ms, carregamento incremental de árvores; medir em vez de declarar. Backups e teste de restore ao iniciar banco; deploy preview antes de produção; rollback de app e dataset; migrations compatíveis com versão anterior sempre que possível.

## 9. Crescimento e manutenção

SEO: páginas úteis e indexáveis por ferramenta, metadata, canonical, hreflang, sitemap, OpenGraph original, sem páginas vazias indexadas, sem geração massiva de conteúdo inútil. Guias autorais com patch e data. Divulgação orgânica em Reddit/Discord seguindo regras de cada comunidade, vídeos demonstrando solução real, feedback público e changelog. Não fazer spam, scraping de contatos ou astroturfing. Monitorar retenção e ferramentas mais usadas, não só pageviews. Criar protocolo de novo patch: inventariar mudanças → congelar datasets antigos → validar novas fontes → importar staging → testar mecânicas → publicar → alertar usuários sobre builds incompatíveis. Revisar links e políticas periodicamente.

## 10. Primeira execução — instrução operacional imediata

Ao receber este arquivo pela primeira vez, execute somente a fase 0. Se houver base pronta, avalie e adapte sem destruir o trabalho existente.

1. Inspecione arquivos, git e ambiente; confirme versões de Node/pnpm suportadas pela versão escolhida do Next. Não instalar dependências globais desnecessárias.
2. Inicialize o monólito modular TypeScript com Tailwind/shadcn, caso vazio. Configure lint, typecheck, formatter, Vitest e estrutura Playwright. Não configure integração GGG nem banco remoto nesta fase.
3. Crie `docs/ROADMAP.md` com todos os IDs acima e status, `docs/adr/0001-architecture.md`, `docs/DATA_SOURCES.md`, `docs/CHANGELOG.md`, `docs/tasks/current.md`, `.env.example` sem secrets e README com setup.
4. Crie tipos de contexto e registry de ferramentas, catálogo inicial marcado como planned e teste unitário de unicidade dos IDs/slugs. Crie página mínima de diagnóstico do portal com aviso de independência; não implementar ferramentas ainda.
5. Configure CI e rode comandos localmente. Corrija falhas reais. Se navegador/dependências estiverem indisponíveis, informe exatamente o que não foi validado.
6. Entregue relatório com decisões, árvore de arquivos, testes, blockers, riscos e próximo passo (fase 1). Não prossiga automaticamente para fase 1.

### Formato do relatório obrigatório

```text
Fase / status:
Escopo entregue:
Arquivos criados/alterados:
Decisões e ADRs:
Comandos executados / resultados:
Critérios de aceite atendidos:
Limitações e blockers:
Próxima tarefa recomendada:
```

## 11. Decisões ainda abertas

Nome e domínio definitivos; provedor de hospedagem; licenças/datasets disponíveis; registro OAuth; suporte a formatos de builds; permissões de uso comercial; modelo de receita; periodicidade de dados; eventual desktop. Nenhuma delas deve bloquear o portal local e as utilidades manuais. Este documento define arquitetura e backlog, não substitui especificações detalhadas de cada módulo; elaborá-las antes da fase correspondente, com evidência das mecânicas e contratos atuais.
