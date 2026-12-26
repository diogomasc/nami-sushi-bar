function Brand() {
  return (
    <a
      className="inline-flex shrink-0 items-center gap-2.5 font-serif text-2xl leading-none tracking-widest"
      href="#inicio"
      aria-label="Nami Sushi, início"
    >
      <span
        className="grid size-11 place-items-center rounded-full bg-accent text-2xl tracking-normal text-ink"
        aria-hidden="true"
      >
        波
      </span>
      <span>
        NAMI
        <small className="block font-sans text-xs leading-normal font-semibold tracking-[.2em]">
          SUSHI BAR
        </small>
      </span>
    </a>
  );
}
export function Header() {
  return (
    <header id="inicio">
      <div className="page-wrap flex min-h-20 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 lg:gap-5">
        <Brand />
        <nav
          className="order-last flex w-full flex-wrap gap-x-4 text-sm text-muted lg:order-0 lg:w-auto lg:gap-x-8 [&>a]:py-2 [&>a:hover]:text-accent"
          aria-label="Navegação principal"
        >
          <a href="#cardapio">Cardápio</a>
          <a href="#rodizio">Rodízio</a>
          <a href="#historia">Nossa história</a>
          <a href="#localizacao">Visite o Nami</a>
        </nav>
        <a className="button button-outline" href="#delivery">
          Peça em casa <span aria-hidden="true">↘</span>
        </a>
      </div>
    </header>
  );
}
