import { categoryGroups, type Category } from './menu-data';
import { useMenu } from './MenuContext';

export function Filters() {
  const { category, select } = useMenu();

  function chooseCategory(next: Category) {
    if (next === category) return;
    // Uma lista curta solta a barra lateral. Alinhe a grade antes de trocar os cards.
    const results = document.getElementById('pratos');
    if (results && results.getBoundingClientRect().top < 0) {
      results.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    select(next);
  }

  return (
    <>
      <label className="grid gap-2 text-sm text-muted md:hidden">
        Categoria
        <select
          className="min-h-12 rounded-xl border border-line bg-panel px-4 text-base text-paper"
          value={category}
          onChange={(event) => select(event.target.value as Category)}
          aria-controls="pratos"
        >
          {categoryGroups.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.items.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <div
        role="group"
        aria-label="Categorias do cardápio"
        className="sticky top-4 hidden max-h-[70dvh] divide-y divide-line overflow-y-auto overscroll-contain pr-3 [scrollbar-width:thin] md:block"
      >
        {categoryGroups.map((group) => (
          <fieldset key={group.label} className="min-w-0 py-4 first:pt-0">
            <legend className="sr-only">{group.label}</legend>
            <p className="eyebrow mb-2 pl-3" aria-hidden="true">
              {group.label}
            </p>
            {group.items.map((item) => (
              <button
                type="button"
                key={item}
                aria-controls="pratos"
                aria-pressed={category === item}
                className="block min-h-11 w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm text-muted hover:bg-panel hover:text-paper focus-visible:-outline-offset-2 aria-pressed:bg-accent aria-pressed:font-semibold aria-pressed:text-ink"
                onClick={() => chooseCategory(item)}
              >
                {item}
              </button>
            ))}
          </fieldset>
        ))}
      </div>
    </>
  );
}
