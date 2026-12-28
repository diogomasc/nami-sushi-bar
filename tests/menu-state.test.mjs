import { initialMenuState, menuReducer } from '../src/menu/menu-state.ts';

const selection = { category: 'Temakis', query: 'salmão', page: 2 };

test('alterar busca ou categoria retorna à primeira página', () => {
  expect(menuReducer(selection, { type: 'search', query: 'kani' })).toEqual({
    category: 'Temakis',
    query: 'kani',
    page: 1,
  });
  expect(menuReducer(selection, { type: 'select-category', category: 'Joy' })).toEqual({
    category: 'Joy',
    query: 'salmão',
    page: 1,
  });
  expect(menuReducer(selection, { type: 'select-category', category: 'Temakis' })).toBe(selection);
});

test('abrir o rodízio e limpar filtros são ações independentes', () => {
  const rodizio = menuReducer(selection, { type: 'show-rodizio' });
  expect(rodizio).toEqual({ category: 'Rodízio', query: '', page: 1 });
  expect(menuReducer(rodizio, { type: 'reset' })).toEqual(initialMenuState);
});

test('paginar preserva a busca e a categoria', () => {
  expect(menuReducer(selection, { type: 'go-to-page', page: 3 })).toEqual({
    ...selection,
    page: 3,
  });
});
