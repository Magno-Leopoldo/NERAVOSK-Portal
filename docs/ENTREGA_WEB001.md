# WEB-001 — Entrega institucional v01

Entrega em 04/12/2026, para a direção geral de Nera e avaliação do fundador.

**Portal público principal:** https://neravosk-portal.pages.dev/

**Repositório exclusivo do portal:** https://github.com/Magno-Leopoldo/NERAVOSK-Portal

O site está publicado por HTTPS no Cloudflare Pages, projeto `neravosk-portal`, conectado ao repositório exclusivo do portal. Atualizações de `main` disparam validação e implantação automática de `dist/`. GitHub Pages foi a publicação inicial e permanece como endereço alternativo. Nenhum domínio próprio foi comprado ou configurado nesta missão. R2 não foi provisionado.

## Experiência entregue

Sete seções em uma página responsiva: Início, O jogo, Raças, Bestiário, Galeria, Atualizações e Download. Visual em preto/grafite, dourado envelhecido e ciano, com molduras e animação ambiental discreta. Menu móvel, navegação por âncoras, filtros de galeria, ampliação de imagens, fechamento por Escape e retorno do foco ao acionador.

Conceitos e montagens recebem legendas explícitas. Não foi localizada uma captura real verificada da Unity nos arquivos consultados. Os quatro nomes de criaturas estão presentes, sem estatísticas ou histórias inventadas. Conteúdo futuro, incluindo NPCs autônomos, guildas e facções, está identificado como visão futura. O monograma e a assinatura tipográfica são provisórios; não foi localizado um logotipo oficial separado.

Download: **Alpha 01 — Em desenvolvimento**. Previsão experimental de 06/12/2026 condicionada aos testes e à autorização do fundador. Campos de tamanho, requisitos, SHA-256 e notas estão preparados, sem valores fictícios e sem link para builds internos.

## Tecnologias e estrutura

HTML5, CSS responsivo, JavaScript nativo, imagens WebP e PNG. Sem framework, dependências npm, fontes remotas, rastreamento, cookies de aplicação, contas ou pagamentos. O provedor pode manter seus próprios logs técnicos de hospedagem.

- `dist/`: arquivos publicados, sete seções, página 404, catálogo de futuras versões e imagens.
- `scripts/check.mjs`: verificação de integridade e restrições do portal.
- `scripts/publish-pages.sh`: validação e publicação do diretório `dist` na branch `gh-pages`.
- `docs/INTEGRACAO_E_PUBLICACAO.md`: manutenção no Cloudflare e distribuição futura.
- `docs/verification.json`: evidências técnicas e hashes dos arquivos públicos.
- `docs/screenshots/`: capturas das sete seções e exemplos móveis.

`main` contém o fonte do portal e sua documentação; o Cloudflare publica somente `dist/`. `gh-pages` contém a cópia do endereço alternativo do GitHub Pages. O repositório público não contém fontes privados do jogo, credenciais, salvamentos, editáveis do ArtLab ou executáveis internos. A publicação das artes no portal não concede licença de reutilização.

## Testes e evidências

- 96 verificações automatizadas aprovadas: links e âncoras, presença dos arquivos, IDs, descrições alternativas, catálogo vazio, download desativado, ausência de caminhos locais e padrões conhecidos de credenciais, limites de conteúdo e tamanho.
- JavaScript verificado sintaticamente.
- Layout inspecionado em larguras de 320, 390, 768 e 1258 pixels, sem transbordamento horizontal observado.
- Filtros: todas 6 imagens, ambientes 3, conceito 1, personagens 2.
- Menu móvel, galeria, modal, Escape e retorno do foco conferidos.
- Nenhum aviso ou erro de console observado nas sessões de inspeção; nenhuma imagem ausente na conferência final.
- 19 arquivos públicos retornaram conteúdo idêntico ao local, por comparação de bytes e SHA-256.
- Página 404 personalizada validada em um caminho inexistente com subdiretório.
- HTTPS e publicação no Cloudflare confirmados; atualização automática de `main` comprovada pela implantação do commit `313d578`.
- Os 19 arquivos do Cloudflare conferem com a versão local via curl; cabeçalhos de resposta e 404 personalizado verificados. Evidências em `docs/cloudflare-verification.json`.
- 14 arquivos originais utilizados como referência conferidos por hash e preservados. Não houve alteração no ArtLab, Unity ou PipelineLab.
- Conteúdo público estático: 934.505 bytes, aproximadamente 0,93 MB. Capturas e documentação do repositório não são carregadas pelo portal.

Esta validação cobre um motor de navegador nesta sessão. Não representa auditoria completa de acessibilidade, testes em todos os dispositivos físicos ou medição padronizada de desempenho. A preferência por redução de movimento está implementada em CSS; não foi feita uma auditoria de tecnologias assistivas.

## Custos

Nenhuma compra ou contratação paga foi realizada. A hospedagem principal utiliza Cloudflare Pages, com GitHub para versionamento. Não há banco de dados, servidor de aplicação, R2 ou domínio pago provisionado. Custos futuros de domínio, armazenamento e distribuição de executáveis precisam ser avaliados e autorizados antes de qualquer contratação. Os limites do plano gratuito do provedor continuam aplicáveis.

## Pendências e limites

- Domínio próprio, se o fundador desejar configurá-lo futuramente; o endereço público atual é fornecido pelo Cloudflare.
- O endereço alternativo do GitHub Pages não aplica os cabeçalhos de `dist/_headers`; o endereço principal do Cloudflare os aplica.
- Capturas reais autorizadas da Unity, imagens e fichas confirmadas do bestiário e logotipo oficial separado.
- Executável autorizado, requisitos testados, tamanho, SHA-256 e notas oficiais para a futura liberação do download.
- O catálogo JSON de distribuição está preparado; ele não libera downloads automaticamente. A atualização do HTML continua necessária e está documentada.

## Futuras atualizações

Edite os arquivos de `dist`, preserve as legendas das imagens, execute `npm test`, confira computador e celular, faça commit e envie `main`. O Cloudflare Pages publica automaticamente; aguarde o sucesso da implantação antes de anunciar a atualização. A guia de integração detalha os passos para publicar somente builds expressamente autorizados pelo fundador.

## Capturas

[Início](screenshots/inicio.jpg) · [O jogo](screenshots/o-jogo.jpg) · [Raças](screenshots/racas.jpg) · [Bestiário](screenshots/bestiario.jpg) · [Galeria](screenshots/galeria.jpg) · [Atualizações](screenshots/atualizacoes.jpg) · [Download](screenshots/download.jpg) · [Celular](screenshots/mobile-inicio.jpg) · [Download no celular](screenshots/mobile-download.jpg)
