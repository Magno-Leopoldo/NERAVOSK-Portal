# Manutenção, hospedagem e futuras versões

## Estado inicial

Alpha 01 em desenvolvimento. A data de 06/12/2026 é uma previsão experimental condicionada aos testes e à autorização do fundador. Nenhum build interno, salvamento ou fonte da Unity pertence a este repositório.

## Hospedagem

O alvo preferencial continua sendo Cloudflare Pages. A verificação local encontrou o Cloudflare sem autenticação no painel e no Wrangler. O GitHub estava autenticado; GitHub Pages é a alternativa inicial para disponibilizar o portal sem aguardar esse acesso. Não houve compra, contratação de plano ou alteração em outros projetos.

Para migrar ao Cloudflare Pages com a conta do fundador conectada:

1. Crie um novo projeto Pages exclusivo para o portal e conecte este repositório, sem ampliar o acesso para repositórios do jogo ou de outros projetos.
2. Selecione `main`, nenhum framework, sem comando de build e saída `dist`.
3. Publique e verifique todas as seções, filtros, ampliação, página 404 e ausência de downloads internos.
4. Atualize a URL canônica, `og:url`, `og:image`, `robots.txt`, `sitemap.xml` e os links absolutos de `404.html` para o endereço final retornado pela hospedagem.
5. O arquivo `dist/_headers` já prepara os cabeçalhos do Cloudflare. Confirme-os na resposta HTTPS. GitHub Pages não aplica esse arquivo; a política básica de conteúdo também existe como meta no HTML, com as limitações desse formato.

Alternativa sem integração Git: após autenticar no Wrangler oficial, crie um projeto Direct Upload e execute `wrangler pages deploy dist --project-name <nome-confirmado> --branch main`. Um projeto Direct Upload não pode depois ser convertido em integração Git; por isso, a integração com este repositório é preferível para manutenção.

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
