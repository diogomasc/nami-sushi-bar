export function Hero() {
  return (
    <section
      className="nami-hero relative isolate flex items-center lg:min-h-[calc(100svh-5rem)] overflow-hidden border-y border-[#322921] bg-[#16130f]"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-66 overflow-hidden [mask-image:linear-gradient(to_top,transparent_2px,black_12%)] md:[mask-image:linear-gradient(to_right,transparent_2px,black_12%)] after:absolute after:inset-0 after:bg-linear-to-t after:from-[#16130f] after:via-transparent md:inset-y-0 md:left-[36%] md:h-auto md:after:bg-linear-to-r md:after:via-[#16130f30] lg:after:via-[#16130f15]">
        <img
          src={`${import.meta.env.BASE_URL}food/nigiri.jpg`}
          alt="Hashis de madeira seguram um nigiri de salmão sobre um prato preto."
          fetchPriority="high"
          className="size-full object-cover"
        />
      </div>
      <div className="page-wrap flex flex-col items-start justify-center pt-58 pb-11 md:min-h-110 md:py-12">
        <p className="eyebrow">Cozinha japonesa · Feira de Santana</p>
        <h1
          className="mt-5 font-serif text-[clamp(3rem,7.6vw,7.25rem)] leading-[1.05] tracking-tight text-balance"
          id="hero-title"
        >
          Sushi feito
          <br /> <em className="text-accent">à mão.</em>
        </h1>
        <p className="mt-6 max-w-[38ch] lg:text-lg leading-relaxed text-pretty text-muted">
          Do primeiro guioza à última fatia de sashimi, escolha suas peças à la carte ou aproveite o
          rodízio da casa.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="button button-primary" href="#cardapio">
            Ver cardápio <span aria-hidden="true">↓</span>
          </a>
          <a className="button button-outline" href="#rodizio">
            Conhecer o rodízio
          </a>
        </div>
      </div>
    </section>
  );
}
