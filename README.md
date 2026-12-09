# Doces Adonai · Cardápio digital

Cardápio online da Doces Adonai feito com React + Vite + Tailwind CSS. Responsivo para celular e computador, com carrinho que envia o pedido pronto pelo WhatsApp.

## Rodar localmente

```bash
npm install
npm run dev
```

## Editar produtos e preços

Tudo fica em `src/data/menu.js`: nome, descrição, preço, categoria e fotos (em `public/img/`). O número do WhatsApp que recebe os pedidos é a constante `WHATSAPP_NUMBER`.

## Publicar

`npm run build` gera a pasta `dist/`. Na Vercel, importe o repositório (framework Vite, sem configuração extra).
