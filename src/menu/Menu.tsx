import { dishes, money } from './menu-data';
import { Root, useMenu, returnToMenu } from './MenuContext';
import { Filters } from './Filters';
import { Results } from './Results';
function Search() {
  const { query, setQuery } = useMenu();
  return (
    <input
      type="search"
      aria-label="Buscar prato ou ingrediente"
      aria-controls="pratos"
      className="min-h-12 w-full rounded-full border border-line bg-panel px-5 text-base placeholder:text-muted sm:w-80"
      placeholder="Buscar prato ou ingrediente"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
    />
  );
}

const includedCount = dishes.filter((dish) => dish.rodizio).length;

function Rodizio() {
  const { select, setQuery } = useMenu();
  function showIncluded() {
    setQuery('');
    select('Rodízio');
    returnToMenu();
  }
  return (
    <section
      id="rodizio"
      className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-xl border border-[#79402b] bg-[#2d1b15] p-6 text-paper md:p-9"
    >
      <div>
        <h2 className="font-serif text-4xl leading-tight text-accent">
          Rodízio <em>da casa</em>
        </h2>
        <p className="mt-2">
          Escolha entre {includedCount} pratos à vontade, das entradas aos doces.
        </p>
      </div>
      <p>
        <strong className="text-2xl text-accent tabular-nums">{money.format(109.9)}</strong> por
        pessoa
      </p>
      <button type="button" className="button button-primary cursor-pointer" onClick={showIncluded}>
        Ver pratos incluídos ↑
      </button>
    </section>
  );
}
export const Menu = { Root, Filters, Results, Search, Rodizio };
