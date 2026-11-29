# Cresce & Fica - Site de vendas

Pasta pronta para publicação no GitHub Pages.

## Arquivos principais

- `index.html`: página de vendas.
- `styles.css`: identidade visual e responsividade.
- `script.js`: carrossel, animações e botões.
- `site-config.js`: preços e links dos checkouts.
- `assets/`: capas do guia, bônus e páginas do carrossel em WebP.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie todos os arquivos desta pasta para a raiz do repositório.
3. Abra **Settings > Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main`, pasta `/ (root)` e salve.

## Inserir os checkouts depois

Abra `site-config.js` e preencha somente os dois campos abaixo:

```js
basicCheckoutUrl: "LINK_DO_PLANO_BASICO",
completeCheckoutUrl: "LINK_DO_PLANO_COMPLETO"
```

Depois, envie o arquivo atualizado novamente ao GitHub. Os botões serão conectados automaticamente.
