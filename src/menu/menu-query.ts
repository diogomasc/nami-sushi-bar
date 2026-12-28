import type { Dish } from './menu-data';
import type { MenuState } from './menu-state';

const pageSize = 9;

function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();
}

export function getMenuPage(dishes: readonly Dish[], state: MenuState) {
  const { category, query } = state;
  const term = normalize(query);
  const matches = dishes.filter((dish) => {
    if (category === 'Rodízio' && !dish.rodizio) return false;
    if (category !== 'Todos' && category !== 'Rodízio' && dish.category !== category) return false;
    if (!term) return true;

    const searchable = [dish.name, dish.description, dish.category, dish.quantity].join(' ');
    return normalize(searchable).includes(term);
  });

  const totalItems = matches.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const page = Math.max(1, Math.min(state.page, totalPages));
  const start = (page - 1) * pageSize;

  return { items: matches.slice(start, start + pageSize), totalItems, totalPages, page };
}
