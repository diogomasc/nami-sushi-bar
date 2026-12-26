const destination = encodeURIComponent(
  'Viva Artemia Mall, Avenida Artêmia Pires Freitas, Feira de Santana, Bahia',
);
const email = import.meta.env.VITE_CONTACT_EMAIL;

const socials = [
  {
    name: 'Instagram',
    url: import.meta.env.VITE_INSTAGRAM_URL,
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    name: 'WhatsApp',
    url: import.meta.env.VITE_WHATSAPP_URL,
    icon: (
      <>
        <path d="M7.2 20.1 3 21.2l1.1-4.3a9.2 9.2 0 1 1 3.1 3.2Z" />
        <path
          fill="currentColor"
          stroke="none"
          d="M8 7c.3-.3 1.3-.4 1.5 0l1.1 2.5c.2.5-.6 1.2-1 1.7a7.3 7.3 0 0 0 3.4 3.2l1.2-1.4c.2-.3.5-.2.8-.1l2.2 1.1c.6.3.1 1.7-.3 2.1-1 .9-2.4 1.2-4.8 0-2-1-4.9-3.6-5.3-6.1C6.6 8.8 7.2 7.7 8 7Z"
        />
      </>
    ),
  },
];

export function Footer() {
  return (
    <footer id="localizacao" className="border-t border-line bg-panel">
      <div className="page-wrap grid gap-8 py-12 lg:grid-cols-2 lg:items-center lg:py-16">
        <div>
          <h2 className="section-title">Visite o Nami</h2>
          <address className="leading-relaxed text-muted not-italic">
            <strong className="text-paper">Viva Artemia Mall</strong>
            <br />
            Av. Artêmia Pires Freitas, Santo Antônio dos Prazeres
            <br />
            Feira de Santana, BA · CEP 40301-110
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
                Terça a domingo
                <br />
                Das 18h às 23h
              </p>
            </div>
            <div id="contato">
              <h3 className="eyebrow mb-1">Contato</h3>
              {socials.map(({ name, url, icon }) => (
                <a
                  key={name}
                  href={url || undefined}
                  role="link"
                  aria-disabled={!url}
                  className="flex min-h-11 w-fit items-center gap-3 hover:text-accent aria-disabled:text-muted"
                >
                  <svg
                    aria-hidden="true"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    {icon}
                  </svg>
                  {name}
                </a>
              ))}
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
          title="Viva Artemia Mall em Feira de Santana no Google Maps"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <div className="page-wrap flex flex-wrap items-center justify-between gap-4 border-t border-line py-5 text-sm text-muted">
        <span>© Nami Sushi Bar</span>
        <a className="py-3 hover:text-accent" href="#inicio">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  );
}
