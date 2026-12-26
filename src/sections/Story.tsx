export function Story() {
  return (
    <section
      className="page-wrap grid items-center gap-6 border-y border-line py-10 md:grid-cols-2"
      id="historia"
      aria-labelledby="history-title"
    >
      <img
        src={`${import.meta.env.BASE_URL}fachada-nami.jpg`}
        alt="Fachada aberta do Nami ao anoitecer, com mesas e cadeiras de madeira, plantas e luminárias de luz âmbar."
        width="1536"
        height="1024"
        loading="lazy"
        className="h-auto w-full rounded-xl"
      />
      <div className="p-6 md:p-10 [&>p]:mt-3.5 [&>p]:leading-relaxed [&>p]:text-muted">
        <h2 className="section-title" id="history-title">
          Nossa história
        </h2>
        <p>
          O Nami nasceu de jantares entre amigos em Feira de Santana. Enquanto os guiozas douravam
          na frigideira, a gente moldava os primeiros nigiris à mão e passava os pratos de um lado
          para o outro da mesa.
        </p>
        <p>
          Foi desse jeito de receber que surgiu a nossa casa. Hoje, servimos à la carte e em
          rodízio, com tempo para compartilhar os pratos e escolher a próxima rodada.
        </p>
      </div>
    </section>
  );
}
