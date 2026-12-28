import { getMenuPage } from '../src/menu/menu-query.ts';

const dishes = [
  {
    id: 'nigiri',
    name: 'Nigiri de salmão',
    description: 'Salmão sobre arroz.',
    category: 'Nigiris',
    quantity: 2,
    rodizio: true,
  },
  {
    id: 'temaki',
    name: 'Temaki grelhado',
    description: 'Cone com salmão.',
    category: 'Temakis',
    quantity: 1,
    rodizio: false,
  },
  {
    id: 'joy',
    name: 'Joy de camarão',
    description: 'Peça enrolada.',
    category: 'Joy',
    quantity: '2 unidades',
    rodizio: true,
  },
];

test('busca ignorando caixa e acentos dentro da categoria escolhida', () => {
  const result = getMenuPage(dishes, { category: 'Temakis', query: '  SALMAO ', page: 1 });
  expect(result.items.map((dish) => dish.id)).toEqual(['temaki']);
});

test('filtra apenas pratos incluídos no rodízio e mantém a ordem do catálogo', () => {
  const result = getMenuPage(dishes, { category: 'Rodízio', query: '', page: 1 });
  expect(result.items.map((dish) => dish.id)).toEqual(['nigiri', 'joy']);
});

test('retorna zero resultados sem criar páginas quando nenhum prato combina com a busca', () => {
  const result = getMenuPage(dishes, { category: 'Todos', query: 'batata', page: 3 });
  expect(result).toEqual({ items: [], totalItems: 0, totalPages: 0, page: 1 });
});

test('a paginação limita a página solicitada ao intervalo disponível', () => {
  const state = { category: 'Todos', query: '', page: 50 };
  const catalog = [
    ...Array.from({ length: 9 }, (_, index) => ({ ...dishes[0], id: `nigiri-${index}` })),
    dishes[2],
  ];
  const result = getMenuPage(catalog, state);

  expect(result.totalItems).toBe(10);
  expect(result.totalPages).toBe(2);
  expect(result.page).toBe(2);
  expect(result.items.map((dish) => dish.id)).toEqual(['joy']);
  expect(getMenuPage(catalog, { ...state, page: -1 }).page).toBe(1);
});
