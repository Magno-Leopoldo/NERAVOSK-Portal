# NERAVOSK — Portal oficial

Portal institucional WEB-001, separado do jogo e do ArtLab. HTML, CSS e JavaScript sem bibliotecas ou etapa de compilação. Conteúdo em português, navegação responsiva, galeria filtrável e ampliação acessível por teclado.

## Estrutura

- `dist/`: único diretório de publicação; sete seções em uma página, página 404, imagens otimizadas e catálogo de distribuição.
- `dist/assets/provenance.json`: identificação das referências oficiais e tratamentos para a web.
- `scripts/check.mjs`: verifica links, arquivos, acessibilidade estrutural, distribuição bloqueada e ausência de caminhos privados conhecidos.
- `scripts/publish-pages.sh`: valida e envia somente `dist/` à branch de publicação `gh-pages`.
- `docs/`: entrega, testes e instruções de manutenção.

## Visualizar e verificar

Requisitos de manutenção: Node.js 22 ou superior e Python 3 para a prévia local. O visitante não precisa instalar nada.

```sh
npm test
npm start
```

Prévia em `http://127.0.0.1:4173`. Não há dependências npm para instalar.

## Atualizar

Edite `dist/index.html`, `dist/styles.css` ou `dist/app.js`; mantenha as legendas de conceito e montagem. Execute `npm test`, confira a prévia no computador e no celular e faça commit. Execute `sh scripts/publish-pages.sh` para enviar `main` e publicar somente `dist/` na branch `gh-pages`. A implantação é realizada pelo GitHub Pages a partir dessa branch.

Artes e código deste portal são reservados ao projeto NERAVOSK. A disponibilidade pública não concede licença de reutilização das artes nem acesso ao código-fonte do jogo.

Consulte `docs/INTEGRACAO_E_PUBLICACAO.md` antes de disponibilizar versões do jogo.
