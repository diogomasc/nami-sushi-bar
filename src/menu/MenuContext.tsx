import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import type { Category } from './menu-data';

export function returnToMenu() {
  const menu = document.getElementById('cardapio');
  menu?.focus({ preventScroll: true });
  menu?.scrollIntoView({ block: 'start' });
}

const MenuContext = createContext<{
  category: Category;
  pending: boolean;
  page: number;
  setPage: (page: number) => void;
  query: string;
  setQuery: (value: string) => void;
  select: (category: Category) => void;
} | null>(null);

export function useMenu() {
  const menu = useContext(MenuContext);
  if (!menu) throw new Error('Use os componentes do cardápio dentro de Menu.Root.');
  return menu;
}

export function Root({ children }: { children: ReactNode }) {
  const [category, setCategory] = useState<Category>('Todos');
  const [page, setPage] = useState(1);
  const [query, updateQuery] = useState('');
  const [pending, setPending] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function setQuery(value: string) {
    setPage(1);
    updateQuery(value);
  }

  function select(next: Category) {
    if (next === category) return;
    window.clearTimeout(timer.current);
    setPage(1);
    setCategory(next);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPending(!reduceMotion);
    if (!reduceMotion) timer.current = window.setTimeout(() => setPending(false), 180);
  }

  return (
    <MenuContext.Provider value={{ page, setPage, category, pending, select, query, setQuery }}>
      {children}
    </MenuContext.Provider>
  );
}
