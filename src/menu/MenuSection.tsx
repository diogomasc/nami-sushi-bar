import { Menu } from './Menu';
export function MenuSection() {
  return (
    <section
      className="page-wrap py-10 md:py-16"
      id="cardapio"
      tabIndex={-1}
      aria-labelledby="menu-title"
    >
      <Menu.Root>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-title" id="menu-title">
            Cardápio
          </h2>
          <Menu.Search />
        </div>
        <div className="mt-7 grid items-start [overflow-anchor:none] gap-5 md:grid-cols-[11rem_minmax(0,1fr)] lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-6">
          <Menu.Filters />
          <Menu.Results />
        </div>
        <Menu.Rodizio />
      </Menu.Root>
    </section>
  );
}
