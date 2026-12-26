# Nami Sushi Bar

Site de um sushi bar fictício. O cardápio reúne 107 pratos com fotos, preços, busca por ingredientes, filtros por categoria e paginação. A página também apresenta o rodízio, os canais de delivery e o mapa interativo.

[Visitar a página](https://nami-sushi-bar-omega.vercel.app/)

![Página inicial do Nami Sushi Bar com a foto de um nigiri e o botão Ver cardápio](docs/captura.webp)

## Tecnologias

React, TypeScript, Vite e Tailwind CSS. O projeto usa ESLint e Prettier para validação e formatação.

## Como rodar localmente

Use Node.js 24 e npm. Na raiz do repositório, execute:

```bash
npm ci
npm run dev
```

Abra a URL exibida no terminal. Execute `npm run check` para rodar o lint, verificar a formatação e gerar o build. Use `npm run preview` para conferir o build localmente.

## Configuração dos links

As variáveis abaixo são opcionais. Defina-as em `.env.local` para desenvolvimento e em **Settings → Environment Variables** na Vercel.

| Variável             | Valor                        |
| -------------------- | ---------------------------- |
| `VITE_INSTAGRAM_URL` | URL do perfil no Instagram   |
| `VITE_WHATSAPP_URL`  | URL de contato no WhatsApp   |
| `VITE_CONTACT_EMAIL` | Endereço de e-mail           |
| `VITE_99FOOD_URL`    | URL do restaurante na 99Food |
| `VITE_IFOOD_URL`     | URL do restaurante no iFood  |
| `VITE_CARDAPIO_URL`  | URL do cardápio para pedidos |

Os valores dessas variáveis ficam visíveis no site publicado. Use apenas links e dados públicos.

## Estrutura do projeto

- `src/menu/` — catálogo, busca, filtros, paginação e rodízio.
- `src/sections/` — cabeçalho, abertura, história, delivery e rodapé.
- `public/` — imagens do site e do cardápio.
