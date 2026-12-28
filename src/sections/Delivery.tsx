import { deliveryChannels } from '../content/restaurant';

const channelAccents = {
  '99food': 'text-[#ffcf70]',
  ifood: 'text-[#ff9a93]',
  online: 'text-[#c1d5aa]',
};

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
        {deliveryChannels.map((channel) => (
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
                className={`mb-3 font-serif text-[clamp(1.8rem,3vw,2.75rem)] leading-tight ${channelAccents[channel.id]}`}
              >
                {channel.name}
              </h3>
              <p>
                <strong>{channel.discount}</strong> no primeiro pedido
              </p>
              <p className={`mt-2 ${channelAccents[channel.id]}`}>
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
