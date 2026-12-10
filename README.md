# NERAVOSK — Portal oficial

Portal institucional WEB-001, separado do jogo e do ArtLab. HTML, CSS e JavaScript sem bibliotecas ou etapa de compilação. Conteúdo em português, navegação responsiva, galeria filtrável e ampliação acessível por teclado.

Site: https://neravosk-portal.pages.dev/ — Cloudflare Pages conectado a este repositório, branch `main`, comando de validação `node scripts/check.mjs`, saída `dist`.

## Estrutura

- `dist/`: único diretório de publicação; sete seções em uma página, página 404, imagens otimizadas e catálogo de distribuição.
- `dist/assets/provenance.json`: identificação das referências oficiais e tratamentos para a web.
- `scripts/check.mjs`: verifica links, arquivos, acessibilidade estrutural, identidade do download autorizado, hashes registrados e ausência de caminhos privados conhecidos.
- `scripts/publish-pages.sh`: valida e envia somente `dist/` à branch de publicação `gh-pages`.
- `docs/`: entrega, testes e instruções de manutenção.

## Visualizar e verificar

Requisitos de manutenção: Node.js 22 ou superior. O visitante não precisa instalar nada. A prévia usa o servidor Node existente em `scripts/preview.mjs`, sem dependências adicionais.

```sh
npm test
npm start
```

Prévia em `http://127.0.0.1:4173`. Não há dependências npm para instalar.

## Revisão pós-Alpha 01

A branch `codex/bestiario-visual` reúne o bestiário recuperado, as artes Windows aprovadas, capturas reais existentes, a apresentação dos territórios e a comunicação pós-lançamento. A publicação na `main` aguarda a revisão visual do fundador. Consulte `docs/REVISAO_PORTAL_ALPHA01.md`.

As imagens exportadas já estão em `dist/assets`. Para reproduzir a exportação, com Python e Pillow já disponíveis, use `python scripts/prepare-review-assets.py CAMINHO_DO_PROJETO_UNITY`. O processo apenas lê o projeto e escreve os derivados web no portal; não inicia Unity ou gameplay. A procedência e os hashes ficam em `dist/assets/provenance.json`.

## Atualizar

Edite `dist/index.html`, `dist/portal.css`, `dist/bestiary.css` ou `dist/app.js`; mantenha as identificações de conceito e captura real. Execute `npm test`, confira a prévia no computador e no celular, faça commit e envie a branch de revisão. Integre à `main` somente após aprovação de publicação: o Cloudflare Pages valida e publica `dist/` automaticamente. Confira o resultado em Deployments antes de anunciar a atualização. `scripts/publish-pages.sh` permanece somente como opção histórica para o endereço alternativo do GitHub Pages; não é necessário neste fluxo.

Artes e código deste portal são reservados ao projeto NERAVOSK. A disponibilidade pública não concede licença de reutilização das artes nem acesso ao código-fonte do jogo.

Consulte `docs/INTEGRACAO_E_PUBLICACAO.md` antes de disponibilizar versões do jogo.
