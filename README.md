# Nami Sushi Bar

Landing page de um sushi bar fictício de Feira de Santana. Desenvolvi a página como projeto de portfólio, com foco em um cardápio navegável, componentes React reutilizáveis e uma experiência responsiva do primeiro acesso à consulta do menu.

[Visitar o site](https://nami-sushi-bar-omega.vercel.app/) · [Diogo Mascarenhas](https://www.linkedin.com/in/diogomasc/)

## Prévia

![Captura completa do site Nami Sushi Bar com abertura, cardápio, rodízio, história, delivery e localização](docs/nami-sushi-bar.png)

## Funcionalidades

- **Cardápio com 107 pratos** e fotos, preços, busca por prato ou ingrediente, categorias e paginação.
- **Rodízio da casa** com atalho para consultar os 41 pratos incluídos.
- **Delivery e localização** com canais configuráveis, cupons demonstrativos, horários e mapa.
- **Acessibilidade** com navegação por teclado, anúncio dos resultados da busca, retorno de foco e suporte à preferência por movimento reduzido.

## Tecnologias

| Tecnologia          | Uso no projeto                                                        |
| ------------------- | --------------------------------------------------------------------- |
| React e TypeScript  | Interface, estado do menu e tipos do catálogo                         |
| Vite e Tailwind CSS | Desenvolvimento, build, estilos responsivos e tokens visuais          |
| React Icons         | Ícones das redes sociais no rodapé                                    |
| Jest                | Testes das regras do cardápio, do estado e da integridade do catálogo |
| ESLint e Prettier   | Lint e formatação                                                     |
| GitHub Actions      | Verificações automatizadas em pull requests e pushes na `main`        |

## Arquitetura

O cardápio usa **compound components**. `Menu.Root` fornece estado e ações por contexto, enquanto `Menu.Search`, `Menu.Filters`, `Menu.Results` e `Menu.Rodizio` compõem a seção. A lógica de consulta e as transições de estado ficam em módulos TypeScript separados da interface.

```text
.
├── .github/workflows/ci.yml     # Validação no GitHub Actions
├── docs/nami-sushi-bar.png      # Captura completa da página
├── public/                     # Fotos dos pratos, fachada e delivery
├── src/
│   ├── App.tsx                 # Composição da landing page
│   ├── content/restaurant.ts   # Dados comerciais e canais de contato
│   ├── menu/
│   │   ├── Menu.tsx            # Interface pública dos compound components
│   │   ├── MenuContext.tsx      # Contexto, ações e gerenciamento de foco
│   │   ├── menu-data.ts        # Catálogo e categorias
│   │   ├── menu-query.ts       # Busca, filtros e paginação
│   │   └── menu-state.ts       # Transições de estado
│   ├── sections/                # Cabeçalho, abertura, história, delivery e rodapé
│   └── styles.css              # Tema e estilos globais
├── tests/                       # Suítes Jest
├── .env.example
├── jest.config.js
└── vite.config.ts
```

## Executar localmente

Use **Node.js 24** e npm.

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite. Para testar o build localmente, execute `npm run build` e depois `npm run preview`.

## Configurar contatos e delivery

Copie `.env.example` para `.env.local` e preencha os canais disponíveis. Na Vercel, use as mesmas chaves em **Settings → Environment Variables**.

| Variável             | Valor                        |
| -------------------- | ---------------------------- |
| `VITE_INSTAGRAM_URL` | URL do perfil no Instagram   |
| `VITE_WHATSAPP_URL`  | URL de contato no WhatsApp   |
| `VITE_CONTACT_EMAIL` | Endereço de e-mail           |
| `VITE_99FOOD_URL`    | URL do restaurante na 99Food |
| `VITE_IFOOD_URL`     | URL do restaurante no iFood  |
| `VITE_CARDAPIO_URL`  | URL do cardápio para pedidos |

Os valores `VITE_*` são públicos no build. Quando um canal está sem URL, seu link fica desativado.

## Testes e qualidade

```sh
npm test               # Executa as suítes Jest
npm test -- --watch    # Reexecuta os testes durante a edição
npm run check          # Lint, formatação, testes, TypeScript e build
```

As suítes cobrem busca sem acentos, filtro do rodízio, paginação, transições de estado e a existência das fotos dos pratos. O CI instala as dependências com `npm ci` e executa `npm run check`.
