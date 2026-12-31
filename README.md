# imnotkiq

Site do [@imnotkiq](https://www.instagram.com/imnotkiq/), de Kaique Mota, fotógrafo automotivo. Fica na Cloudflare: https://imnotkiq.com.br

## Mudar fotos, pilotos e eventos

Tudo fica em `public/assets/js/eventos.js`, com as instruções no começo do arquivo:

- **Pilotos** (`PILOTOS`): nome, carro, foto que abre no clique e o que aparece nela. Só entra nome confirmado (porta do carro, marcação ou lista oficial do evento).
- **Carros e motos sem piloto** (`MAQUINAS`): aparecem no "Já fotografei" depois dos pilotos, com o modelo no lugar do nome. `MOTOS_NO_JA_FOTOGRAFEI = false` esconde as motos.
- **Eventos** (`EVENTOS`): uma entrada por edição, nunca juntando anos. Cada uma vira uma página. Evento que ainda não tem foto entra com `breve: true` e aparece como "Fotos em breve", sem página.
- **Filtro**: usa os nomes e carros das legendas. Foto com mais de um piloto ou carro confirmado vai em `IMNOTKIQ_JUNTO`.

Dá pra mandar o link de um piloto ou de um carro só: `/ultimate-drift-2026/?piloto=joao-barion` ou `/ultimate-drift-2026/?carro=bmw`.

Cada foto tem até três versões com o mesmo nome: a grande em `public/fotos/`, a pequena em `public/fotos/p/` e um recorte em pé em `public/fotos/e/`, usado na abertura e no "Já fotografei". As fotos soltas em volta da frase e do nome no rodapé ficam em `public/fotos/g/`. Foto nova precisa da descrição em inglês em `public/assets/js/ingles.js`; se faltar, o `montar.mjs` avisa.

As fotos da página inicial são escolhidas em `paginas.mjs`, onde também estão os textos em português e inglês: `ABRE` (espiral da abertura), `GALAXIA` (fotos soltas em volta da frase), `ANEL` (anel do rodapé) e `MOSAICO` (carrossel). Com `CARROSSEL = false`, o carrossel sai da página. Os `index.html` dentro de `public/` são gerados: não edite direto.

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

O `previas.mjs` (Playwright) refaz a imagem que aparece ao compartilhar cada evento, em `public/assets/img/previas/`. Só precisa rodar quando mudar essas fotos ou entrar evento novo. A página de erro (404) sai do `montar.mjs`, junto com as outras.

A fonte é a [Mona Sans](https://github.com/github/mona-sans) (licença OFL). A rolagem suave no computador usa o [Lenis](https://github.com/darkroomengineering/lenis) (licença MIT).
