import { dishes, money } from './menu-data';
import { Root, useMenu } from './MenuContext';
import { restaurant } from '../content/restaurant';
import { Filters } from './Filters';
import { Results } from './Results';
function Search() {
  const { query, search, resultsId } = useMenu();
  return (
    <input
      type="search"
      aria-label="Buscar prato ou ingrediente"
      aria-controls={resultsId}
      className="min-h-12 w-full rounded-full border border-line bg-panel px-5 text-base placeholder:text-muted sm:w-80"
      placeholder="Buscar prato ou ingrediente"
      value={query}
      onChange={(event) => search(event.target.value)}
    />
  );
}

const includedCount = dishes.filter((dish) => dish.rodizio).length;

function Rodizio({ id }: { id?: string }) {
  const { showRodizio } = useMenu();
  return (
    <section
      id={id}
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
        <strong className="text-2xl text-accent tabular-nums">
          {money.format(restaurant.rodizioPrice)}
        </strong>{' '}
        por pessoa
      </p>
      <button type="button" className="button button-primary cursor-pointer" onClick={showRodizio}>
        Ver pratos incluídos ↑
      </button>
    </section>
  );
}
export const Menu = { Root, Filters, Results, Search, Rodizio };
