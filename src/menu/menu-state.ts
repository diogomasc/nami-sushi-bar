import type { Category } from './menu-data';

export type MenuState = {
  category: Category;
  query: string;
  page: number;
};

type MenuAction =
  | { type: 'search'; query: string }
  | { type: 'select-category'; category: Category }
  | { type: 'go-to-page'; page: number }
  | { type: 'reset' }
  | { type: 'show-rodizio' };

export const initialMenuState: MenuState = { category: 'Todos', query: '', page: 1 };

export function menuReducer(state: MenuState, action: MenuAction): MenuState {
  switch (action.type) {
    case 'search':
      return { ...state, query: action.query, page: 1 };
    case 'select-category':
      return action.category === state.category
        ? state
        : { ...state, category: action.category, page: 1 };
    case 'go-to-page':
      return { ...state, page: action.page };
    case 'reset':
      return initialMenuState;
    case 'show-rodizio':
      return { ...initialMenuState, category: 'Rodízio' };
  }
}
