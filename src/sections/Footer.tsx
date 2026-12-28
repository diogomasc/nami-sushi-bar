import { FaInstagram, FaWhatsapp } from 'react-icons/fa6';
import { restaurant, socialLinks } from '../content/restaurant';

const { address, hours, email } = restaurant;
const destination = encodeURIComponent(address.mapQuery);
const socialIcons = { instagram: FaInstagram, whatsapp: FaWhatsapp };

export function Footer() {
  return (
    <footer id="localizacao" className="border-t border-line bg-panel">
      <div className="page-wrap grid gap-8 py-12 lg:grid-cols-2 lg:items-center lg:py-16">
        <div>
          <h2 className="section-title">Visite o Nami</h2>
          <address className="leading-relaxed text-muted not-italic">
            <strong className="text-paper">{address.venue}</strong>
            <br />
            {address.street}, {address.neighborhood}
            <br />
            {address.city}, {address.region} · CEP {address.postalCode}
          </address>
          <a
            className="inline-flex min-h-11 items-center gap-2 text-accent underline underline-offset-4"
            href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`}
          >
            Traçar rota no Google Maps <span aria-hidden="true">↗</span>
          </a>
          <div className="mt-5 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
            <div>
              <h3 className="eyebrow mb-3">Horários</h3>
              <p className="leading-relaxed text-muted tabular-nums">
                {hours.days}
                <br />
                {hours.time}
              </p>
            </div>
            <div id="contato">
              <h3 className="eyebrow mb-1">Contato</h3>
              {socialLinks.map(({ id, name, url }) => {
                const Icon = socialIcons[id];
                return (
                  <a
                    key={name}
                    href={url || undefined}
                    role="link"
                    aria-disabled={!url}
                    className="flex min-h-11 w-fit items-center gap-3 hover:text-accent aria-disabled:text-muted"
                  >
                    <Icon aria-hidden="true" size={22} />
                    {name}
                  </a>
                );
              })}
              {email && (
                <a className="wrap-anywhere underline underline-offset-4" href={`mailto:${email}`}>
                  {email}
                </a>
              )}
            </div>
          </div>
        </div>
        <iframe
          className="h-72 w-full rounded-xl lg:h-88"
          src={`https://maps.google.com/maps?q=${destination}&z=16&output=embed`}
          title={`${address.venue} em ${address.city} no Google Maps`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <div className="page-wrap flex flex-wrap items-center justify-between gap-4 border-t border-line py-5 text-sm text-muted">
        <span>© Nami Sushi Bar</span>
        <span>
          © 2026{' '}
          <a
            className="underline underline-offset-4 hover:text-accent"
            href="https://www.linkedin.com/in/diogomasc/"
          >
            Diogo Mascarenhas
          </a>
          . Todos os direitos reservados.
        </span>
        <a className="py-3 hover:text-accent" href="#inicio">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  );
}
