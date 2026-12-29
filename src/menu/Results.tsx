import { DishCard } from './DishCard';
import { useMenu } from './MenuContext';

function Pagination() {
  const { results, resultsId, goToPage } = useMenu();
  const { page, totalPages } = results;

  return (
    <nav
      aria-label="Páginas do cardápio"
      className="mt-7 flex items-center justify-center gap-4 text-sm tabular-nums"
    >
      <button
        type="button"
        aria-label="Página anterior"
        aria-controls={resultsId}
        disabled={page === 1}
        className="button button-outline cursor-pointer text-xl disabled:cursor-default disabled:opacity-40"
        onClick={() => goToPage(page - 1)}
      >
        ←
      </button>
      <span>
        Página {page} de {totalPages}
      </span>
      <button
        type="button"
        aria-label="Próxima página"
        aria-controls={resultsId}
        disabled={page === totalPages}
        className="button button-outline cursor-pointer text-xl disabled:cursor-default disabled:opacity-40"
        onClick={() => goToPage(page + 1)}
      >
        →
      </button>
    </nav>
  );
}

export function Results() {
  const { category, results, resultsId, resultsRef, resetFilters } = useMenu();
  const { items, totalItems, totalPages, page } = results;

  return (
    <>
      <div className="min-w-0 scroll-mt-4" id={resultsId} ref={resultsRef}>
        <p role="status" className="mb-3 text-sm text-muted tabular-nums">
          <strong className="text-paper">{category}</strong> · {totalItems}{' '}
          {totalItems === 1 ? 'prato encontrado' : 'pratos encontrados'}
          {totalPages > 1 && ` · Página ${page} de ${totalPages}`}
        </p>
        {items.length ? (
          <ul
            key={category}
            className="grid grid-cols-1 gap-4 motion-safe:animate-menu-enter sm:grid-cols-2 xl:grid-cols-3"
            aria-label="Pratos encontrados"
          >
            {items.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </ul>
        ) : (
          <div className="rounded-xl bg-panel p-6">
            <p>Nenhum prato encontrado com esses filtros.</p>
            <button
              type="button"
              className="button button-outline mt-4 cursor-pointer"
              onClick={resetFilters}
            >
              Limpar filtros
            </button>
          </div>
        )}
        {totalPages > 1 && <Pagination />}
      </div>
    </>
  );
}
