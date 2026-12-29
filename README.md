# imnotkiq

Site do [@imnotkiq](https://www.instagram.com/imnotkiq/), fotografia automotiva. Fica na Cloudflare: https://imnotkiq.com.br

## Mudar fotos e eventos

Tudo fica em `public/assets/js/eventos.js`:

- **Fotos do carrossel:** arquivo, descrição, título (o piloto; sem ele, o carro), carro e evento. A foto precisa estar em `public/fotos/`.
- **Já fotografei:** a lista `PILOTOS`, em ordem alfabética: nome, carro, foto que abre no clique e o que aparece nela. Só entra nome confirmado (porta do carro, marcação ou lista oficial do evento).
- **Abertura:** as fotos das esteiras ficam em `public/fotos/abertura/` e a ordem, na lista `FOTOS` de `public/assets/js/abertura.js`.
- **Eventos:** nome, local e o link da pasta do Google Drive. A pasta precisa estar em "Qualquer pessoa com o link → Leitor". Sem link, o evento aparece como "Fotos em breve".

## Versão em inglês

`public/en/index.html` é gerado pelo `montar.mjs`: não edite direto. Os textos ficam na lista `INGLES` do `montar.mjs` e em `public/assets/js/ingles.js`. Se mudar um texto no `public/index.html`, mude também na lista.

## Rodar no computador

```
python3 -m http.server 8000 -d public
```

## Publicar

```
npx wrangler@4 deploy
```

Antes de publicar, o `montar.mjs` roda sozinho. Ele junta tudo de `public/` em um arquivo só e gera os dados do Google (dados estruturados, `sitemap.xml` e `robots.txt`). O endereço oficial do site fica na constante `SITE`, no começo dele.

O plano grátis da Cloudflare aceita até 3 MB compactados, contando as fotos.

## Estrutura

```
.
├── index.html             leva o endereço antigo do GitHub Pages pro site novo
├── montar.mjs             prepara o site pra Cloudflare
├── wrangler.jsonc         configuração da Cloudflare
└── public/
    ├── index.html
    ├── en/            página em inglês (gerada)
    ├── fotos/
    └── assets/
        ├── css/site.css
        ├── img/           assinatura, estrela e ícones
        └── js/
            ├── eventos.js fotos e eventos (é aqui que você mexe)
            ├── site.js    monta a página
            ├── ingles.js  textos em inglês do que o JavaScript escreve
            ├── abertura.js esteiras de fotos da abertura
            ├── grao.js    o grão, usado por todos os efeitos
            ├── roda.js    carrossel em roda
            ├── cenas.js   rolagem, janela do nome e faixas
            ├── zine.js    impressões e linhas
            ├── credencial.js credencial pendurada do rodapé
            └── galeria.js carrossel simples, pra quem desliga animações
```

A rolagem suave usa o [Lenis](https://github.com/darkroomengineering/lenis) (licença MIT) e a fonte é a [Mona Sans](https://github.com/github/mona-sans) (licença OFL).
