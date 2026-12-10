# Portal pós-Alpha 01 — entrega para revisão visual

Data: 10/12/2026. Branch: `codex/bestiario-visual`. Produção: `main`, Cloudflare Pages existente. Aguardar revisão do fundador antes de integrar ou publicar na main.

## Recuperação e conciliação

- `ee91772` preservou a implementação local não commitada do bestiário.
- A `main` pública em `5ea4ee9` foi incorporada por merge, preservando o lançamento, catálogo, instalador e download.
- Nenhuma alteração foi feita no repositório Unity, PipelineLab, Plano Mestre, instalador ou release.

## Entrega

- Identidade medieval escura, logo oficial e emblema da espada com rubi, sem criar outra marca.
- Quatro criaturas com arte do jogo, descrição, habitat, comportamento e características de combate.
- Nome `Slime` conforme `Creature_Slime.asset`; a descrição identifica o gel verde. Os demais nomes seguem suas definições.
- Humano e Aktsu do diretório `Assets/Art/Characters/WindowsApproved`, com frames individuais byte a byte e folhas de quatro direções sem reamostragem.
- Vila do Riacho, Planícies e Território Arcano, sem anunciar novos territórios.
- Cinco capturas reais existentes e uma referência conceitual explicitamente identificada. As imagens do jogo mantêm a faixa de validação; não são montagens. PNGs convertidos para WebP sem perda, na resolução original de 1280 x 720.
- Notícias do lançamento de 06/12 e histórico contextualizado; retirada da contagem regressiva da interface.
- Instruções de instalação por usuário, atalho, controles, aviso de SmartScreen, privacidade e conferência do hash.
- SEO: título, descrição, canonical, robots, Open Graph, Twitter Card, cabeçalhos e sitemap atualizado.

## Fonte das informações

Leitura do jogo, base de referência `879475e`:

- `Assets/Data/Definitions/Creatures/Creature_*.asset`: nomes e características de combate.
- `Assets/Editor/Alpha01Content.cs`: criaturas e missão Q003 (seis espíritos).
- `Assets/Editor/Alpha01World.cs`, documentação e capturas existentes: encontros e territórios.
- `Assets/Scripts/Enemies/CombatBrain.cs`: vagar, perseguir, atacar e retornar.
- `Assets/Data/Definitions/Characters/Character_*.asset`, `Docs/WINDOWS_PLAYER_ART.md` e decisões vigentes: raças e protagonistas.
- `Docs/evidence/alpha01-release/`: cinco capturas reais.
- `provenance/provenance.json`: declarações verdadeiras dos protagonistas e marca. Não se infere versão de modelo não informada.

A aprovação provisória dos visuais do Lobo e Guardião está contextualizada como condição da Alpha; não bloqueia a revisão do portal.

## Instalador preservado

- Versão: `0.1.0-alpha01.E.win1`.
- Arquivo: `NERAVOSK_Alpha01_Setup.exe`.
- Tamanho: 28.169.815 bytes.
- SHA-256: `98DE783297E237EB0D3AE043552AB6751A20DC3F7F3631AD0704FF7B066301C2`.
- Endereço: https://github.com/Magno-Leopoldo/NERAVOSK-Portal/releases/download/alpha01-experimental/NERAVOSK_Alpha01_Setup.exe
- HEAD HTTP verificado: 200, application/octet-stream, Content-Disposition com o nome correto e Content-Length 28169815. Não houve nova instalação ou alteração do asset.

## Verificação realizada

- `npm test`: 177 verificações aprovadas, incluindo referências locais, âncoras, integridade das imagens registradas e identidade do download.
- `node --check`: JavaScript da interface e servidor de prévia.
- Chrome: desktop 1440 x 1000, celular 390 x 844; verificação adicional de ausência de rolagem horizontal nas larguras 320 e 768.
- Quatro sprites carregados, menu mobile abre e fecha após navegação, link Bestiário chega à seção, filtro Personagens mostra duas imagens.
- Ampliação da galeria abre e fecha; Escape devolve o foco ao botão de origem.
- SHA-256 expande sem provocar rolagem horizontal. Nenhum aviso ou erro de console capturado nessa verificação.
- Capturas reais do portal salvas no diretório operacional de outputs deste chat; não integram o payload público.

## Google Search Console

A conta acessível no Chrome abriu a tela de boas-vindas com “Adicionar um site”. Não foram apresentados propriedade verificada ou dados de desempenho de NERAVOSK. Não foi criada propriedade, alterada verificação, solicitada indexação ou prometido posicionamento. Quando houver propriedade verificada, conferir a URL de produção após a publicação aprovada.

## Prévia e próximo passo

`npm start` abre a prévia em http://127.0.0.1:4173/. O servidor lê somente `dist/` e não altera o site público. Revisar início, raças, bestiário, galeria e download em desktop/celular. A aprovação dessa apresentação é o próximo passo; não integrar automaticamente à main.
