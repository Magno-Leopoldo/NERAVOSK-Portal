# Manutenção, hospedagem e futuras versões

## Estado inicial

Alpha 01 em desenvolvimento. A data de 06/12/2026 é uma previsão experimental condicionada aos testes e à autorização do fundador. Nenhum build interno, salvamento ou fonte da Unity pertence a este repositório.

## Contagem regressiva

O fundador definiu **domingo, 06/12/2026, às 14h de Brasília** para a contagem da Alpha 01. A configuração fica em `dist/releases.json`, campo `scheduled_launch_at`: `2026-12-06T14:00:00-03:00`, equivalente a 17h UTC. O offset explícito mantém o mesmo instante para visitantes de outros fusos.

`dist/countdown.mjs` calcula dias, horas, minutos e segundos a partir do relógio do visitante. A faixa na página e a seção de download informam o horário. Ao zerar, os números permanecem em zero e a mensagem muda para “Aguardando liberação oficial”; nenhum arquivo é liberado automaticamente. Sem JavaScript ou em falha de rede, a data e o horário continuam visíveis.

Se o fundador alterar a data, atualize o JSON, o `<time>` da faixa, o texto do Download, a mensagem de contingência em `countdown.mjs` e a expectativa do teste em `scripts/check.mjs` antes de publicar. Os testes cobrem fuso, virada de unidades, instante de lançamento, período posterior e data inválida.

## Publicação no Cloudflare

Hospedagem principal: **https://neravosk-portal.pages.dev/**, projeto Cloudflare Pages `neravosk-portal`. Após o fundador concluir o login no painel, o projeto foi conectado ao repositório exclusivo `Magno-Leopoldo/NERAVOSK-Portal`, com implantações automáticas da branch `main`. Framework: None; comando de validação: `node scripts/check.mjs`; saída: `dist`; raiz do repositório; sem variáveis secretas ou serviços adicionais.

Para atualizar:

1. Edite os arquivos de `dist` e execute `npm test` e `node --check dist/app.js`.
2. Confira a prévia no computador e no celular; faça commit e envie `main` ao GitHub.
3. Aguarde a implantação automática terminar com sucesso em Deployments, no projeto `neravosk-portal` do Cloudflare.
4. Verifique as seções, filtros, ampliação, página 404 e ausência de downloads internos no endereço público.
5. O arquivo `dist/_headers` configura os cabeçalhos de resposta no Cloudflare. Ao mudar de domínio, atualize a URL canônica, `og:url`, `og:image`, `robots.txt`, `sitemap.xml` e os links absolutos de `404.html`.

O GitHub Pages foi a hospedagem inicial enquanto o acesso ao Cloudflare estava desconectado. Seu endereço anterior continua disponível como alternativa e não é atualizado automaticamente pelo Cloudflare. `scripts/publish-pages.sh` atualiza essa alternativa quando necessário. Não houve compra, contratação de plano ou alteração em outros projetos. O projeto principal usa integração Git; não crie outro projeto Direct Upload para atualizá-lo. A sessão do painel não autentica automaticamente o Wrangler local; a manutenção por push no GitHub dispensa esse login.

Referências oficiais: [Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/), [limites de Pages](https://developers.cloudflare.com/pages/platform/limits/), [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Distribuir o jogo somente após autorização

1. Receba exclusivamente o build autorizado pelo fundador. Não copie pastas Unity, salvamentos, credenciais ou versões de trabalho.
2. Confirme plataforma, versão, requisitos testados, tamanho exato em bytes e notas de lançamento com o responsável pela integração.
3. Calcule o SHA-256 do arquivo final e registre os resultados.
4. Publique o arquivo no armazenamento de distribuição autorizado. Cloudflare R2 é uma opção futura, ainda não provisionada. Verifique custos e autorização antes de qualquer serviço pago.
5. Preencha `dist/releases.json` com versão, plataforma, tamanho, requisitos, SHA-256, notas e URL HTTPS do arquivo autorizado; altere `distribution_authorized` apenas com aprovação registrada.
6. Atualize também o HTML de Download: o JSON é um catálogo preparado, não um sistema que libera downloads automaticamente. Remova o botão desativado e crie o link acessível para o arquivo validado.
7. Ajuste o teste que exige catálogo vazio somente junto dessa liberação autorizada. Preserve as verificações contra exposição de builds e fontes internos.
8. Confira tamanho, hash, integridade do download, notas, plataforma e funcionamento pelo endereço público. Anuncie apenas recursos implementados e confirmados.

## Conteúdo e privacidade

Sem contas, pagamentos, formulários, rastreamento ou cookies de aplicação. Os provedores de hospedagem podem processar logs técnicos próprios. Não há dependências de CDN, fontes remotas ou scripts de terceiros. As imagens são cópias derivadas para a web; os originais permanecem no ArtLab sem alteração. O monograma e a assinatura tipográfica são tratamentos provisórios do portal, pois não foi localizado um logotipo oficial separado.

Não foram localizadas capturas reais verificadas da Unity nem imagens individuais oficiais das quatro criaturas no material consultado. O portal identifica conceitos e montagens e mantém somente os nomes confirmados do bestiário. Origens detalhadas, estatísticas e habilidades não foram inventadas.

## Custos e limites

Nenhum serviço pago foi contratado e nenhum domínio foi comprado. Não há banco de dados, servidor de aplicação ou armazenamento R2 provisionado. O portal estático ocupa menos de 2 MB e pode ser servido pelos planos gratuitos disponíveis, sujeito às políticas e limites do provedor. Hospedagem futura de executáveis, domínio próprio, tráfego e operações de R2 devem ser avaliados antes da contratação. Não existe compromisso de custo futuro assumido.
