import { dishes } from './menu-data';
import { DishCard } from './DishCard';
import { useMenu, returnToMenu } from './MenuContext';

const pageSize = 9;

type PaginationProps = { page: number; totalPages: number; changePage: (next: number) => void };
function Pagination({ page, totalPages, changePage }: PaginationProps) {
  return (
    <nav
      aria-label="Páginas do cardápio"
      className="mt-7 flex items-center justify-center gap-4 text-sm tabular-nums"
    >
      <button
        type="button"
        aria-label="Página anterior"
        aria-controls="pratos"
        disabled={page === 1}
        className="button button-outline cursor-pointer text-xl disabled:cursor-default disabled:opacity-40"
        onClick={() => changePage(page - 1)}
      >
        ←
      </button>
      <span>
        Página {page} de {totalPages}
      </span>
      <button
        type="button"
        aria-label="Próxima página"
        aria-controls="pratos"
        disabled={page === totalPages}
        className="button button-outline cursor-pointer text-xl disabled:cursor-default disabled:opacity-40"
        onClick={() => changePage(page + 1)}
      >
        →
      </button>
    </nav>
  );
}
function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();
}
const dishGrid = 'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3';

export function Results() {
  const { page, setPage, category, pending, query, setQuery, select } = useMenu();
  const term = normalize(query);
  const matches = dishes.filter((dish) => {
    if (category === 'Rodízio' && !dish.rodizio) return false;
    if (category !== 'Todos' && category !== 'Rodízio' && dish.category !== category) return false;
    if (!term) return true;
    const searchable = [dish.name, dish.description, dish.category, dish.quantity].join(' ');
    return normalize(searchable).includes(term);
  });
  const totalPages = Math.ceil(matches.length / pageSize);
  const start = (page - 1) * pageSize;
  const visible = matches.slice(start, start + pageSize);

  function changePage(next: number) {
    setPage(next);
    returnToMenu();
  }

  return (
    <>
      <p className="sr-only" role="status">
        {pending
          ? 'Atualizando o cardápio.'
          : `${category}: ${matches.length} ${matches.length === 1 ? 'prato encontrado' : 'pratos encontrados'}. ${totalPages ? `Página ${page} de ${totalPages}.` : ''}`}
      </p>
      <div className="min-w-0 scroll-mt-4" id="pratos" aria-busy={pending}>
        {!pending && !visible.length && (
          <div className="rounded-xl bg-panel p-6">
            <p>Nenhum prato encontrado com esses filtros.</p>
            <button
              className="button button-outline mt-4 cursor-pointer"
              onClick={() => {
                setQuery('');
                select('Todos');
              }}
            >
              Limpar filtros
            </button>
          </div>
        )}
        <ul className={dishGrid} aria-label="Pratos encontrados">
          {visible.map((dish) => (
            <DishCard key={dish.id} dish={dish} pending={pending} />
          ))}
        </ul>
        {totalPages > 1 && (
          <Pagination page={page} totalPages={totalPages} changePage={changePage} />
        )}
      </div>
    </>
  );
}
