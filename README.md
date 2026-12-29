# imnotkiq

Site do [@imnotkiq](https://www.instagram.com/imnotkiq/), de Kaique Mota, fotógrafo automotivo. Fica na Cloudflare: https://imnotkiq.com.br

## Mudar fotos, pilotos e eventos

Tudo fica em `public/assets/js/eventos.js`, com as instruções no começo do arquivo:

- **Pilotos** (`PILOTOS`): nome, carro, foto que abre no clique e o que aparece nela. Só entra nome confirmado (porta do carro, marcação ou lista oficial do evento).
- **Eventos** (`EVENTOS`): uma entrada por edição, nunca juntando anos. Cada uma vira uma página.

Cada foto tem duas versões com o mesmo nome: a grande em `public/fotos/` e a pequena em `public/fotos/p/`. Foto nova precisa da descrição em inglês em `public/assets/js/ingles.js`; se faltar, o `montar.mjs` avisa.

As fotos da abertura (`ABRE`) e da página inicial (`MOSAICO`) são escolhidas em `paginas.mjs`, onde também estão os textos em português e inglês. Os `index.html` dentro de `public/` são gerados: não edite direto.

## Rodar no computador

```
node montar.mjs
python3 -m http.server 8000 -d public
```

## Publicar

```
node montar.mjs
node enviar-fotos.mjs
npx wrangler@4 deploy
```

O `enviar-fotos.mjs` manda as fotos novas pro R2 da Cloudflare (`imnotkiq-fotos`) e precisa de `CLOUDFLARE_ACCOUNT_ID` e `CLOUDFLARE_API_TOKEN`. Rode sempre antes do deploy: sem ele, foto nova dá erro no site.

A fonte é a [Mona Sans](https://github.com/github/mona-sans) (licença OFL).
