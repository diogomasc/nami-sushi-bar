import { createContext, useContext, useId, useReducer, useRef } from 'react';
import type { ComponentPropsWithoutRef, RefObject } from 'react';
import { dishes, type Category } from './menu-data';
import { getMenuPage } from './menu-query';
import { initialMenuState, menuReducer } from './menu-state';

type MenuContextValue = {
  category: Category;
  query: string;
  results: ReturnType<typeof getMenuPage>;
  resultsId: string;
  resultsRef: RefObject<HTMLDivElement | null>;
  search: (query: string) => void;
  selectCategory: (category: Category) => void;
  goToPage: (page: number) => void;
  resetFilters: () => void;
  showRodizio: () => void;
};

const MenuContext = createContext<MenuContextValue | null>(null);

export function useMenu() {
  const menu = useContext(MenuContext);
  if (!menu) throw new Error('Use os componentes do cardápio dentro de Menu.Root.');
  return menu;
}

export function Root({ children, ...sectionProps }: ComponentPropsWithoutRef<'section'>) {
  const [state, dispatch] = useReducer(menuReducer, initialMenuState);
  const sectionRef = useRef<HTMLElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const resultsId = useId();
  const results = getMenuPage(dishes, state);

  function focusMenu() {
    sectionRef.current?.focus({ preventScroll: true });
    sectionRef.current?.scrollIntoView({ block: 'start' });
  }

  function selectCategory(category: Category) {
    if (category === state.category) return;

    // Uma lista curta pode soltar o filtro lateral antes de o usuário ver a nova grade.
    const resultsElement = resultsRef.current;
    if (resultsElement && resultsElement.getBoundingClientRect().top < 0) {
      resultsElement.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    dispatch({ type: 'select-category', category });
  }

  return (
    <MenuContext.Provider
      value={{
        category: state.category,
        query: state.query,
        results,
        resultsId,
        resultsRef,
        search: (query) => dispatch({ type: 'search', query }),
        selectCategory,
        goToPage: (page) => {
          dispatch({ type: 'go-to-page', page });
          focusMenu();
        },
        resetFilters: () => {
          dispatch({ type: 'reset' });
          focusMenu();
        },
        showRodizio: () => {
          dispatch({ type: 'show-rodizio' });
          focusMenu();
        },
      }}
    >
      <section {...sectionProps} ref={sectionRef} tabIndex={-1}>
        {children}
      </section>
    </MenuContext.Provider>
  );
}
