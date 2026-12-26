const channels = [
  {
    id: '99food',
    accent: 'text-[#ffcf70]',
    name: '99Food',
    discount: 'R$ 15 de desconto',
    coupon: 'NAMI99',
    alt: 'Entregador de jaqueta amarela ao lado de uma moto, segurando o capacete.',
    url: import.meta.env.VITE_99FOOD_URL,
  },
  {
    id: 'ifood',
    accent: 'text-[#ff9a93]',
    name: 'iFood',
    discount: 'R$ 20 de desconto',
    coupon: 'NAMI20',
    alt: 'Entregador de jaqueta vermelha com mochila térmica ao lado de uma moto.',
    url: import.meta.env.VITE_IFOOD_URL,
  },
  {
    id: 'online',
    accent: 'text-[#c1d5aa]',
    name: 'Cardápio Online',
    discount: 'R$ 10 de desconto',
    coupon: 'NAMI10',
    alt: 'Entregadora junto a uma scooter com caixa térmica verde, segurando o capacete.',
    url: import.meta.env.VITE_CARDAPIO_URL,
  },
];

export function Delivery() {
  return (
    <section className="page-wrap py-10 md:py-16" id="delivery" aria-labelledby="delivery-title">
      <h2 className="section-title" id="delivery-title">
        Peça em casa
      </h2>
      <p className="leading-relaxed text-muted">
        Use o cupom do seu canal preferido no primeiro pedido.
      </p>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {channels.map((channel) => (
          <li
            className="relative isolate flex min-h-97.5 items-end overflow-hidden rounded-xl border border-line bg-panel after:absolute after:inset-0 after:-z-10 after:bg-linear-to-t after:from-[#17130f] after:from-10% after:via-[#17130fe8] after:via-33% after:to-transparent md:min-h-110"
            key={channel.id}
          >
            <img
              src={`${import.meta.env.BASE_URL}delivery/${channel.id}.jpg`}
              alt={channel.alt}
              loading="lazy"
              className="absolute inset-0 -z-20 size-full object-cover object-[center_30%]"
            />
            <div className="p-6 leading-normal text-pretty tabular-nums">
              <h3
                className={`mb-3 font-serif text-[clamp(1.8rem,3vw,2.75rem)] leading-tight ${channel.accent}`}
              >
                {channel.name}
              </h3>
              <p>
                <strong>{channel.discount}</strong> no primeiro pedido
              </p>
              <p className={`mt-2 ${channel.accent}`}>
                Cupom <strong>{channel.coupon}</strong>
              </p>
              <a
                className="button button-outline mt-4 aria-disabled:cursor-default"
                href={channel.url || undefined}
                role={channel.url ? undefined : 'link'}
                aria-disabled={channel.url ? undefined : true}
                aria-label={
                  channel.url ? `Pedir via ${channel.name}` : `${channel.name}, link em breve`
                }
              >
                Acessar {channel.name} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
