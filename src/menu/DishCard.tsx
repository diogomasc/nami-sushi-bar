import { money, type Dish } from './menu-data';
export function DishCard({ dish, pending }: { dish: Dish; pending: boolean }) {
  return (
    <li
      className="relative flex min-w-0 flex-col overflow-hidden rounded-xl bg-card"
      aria-hidden={pending}
    >
      <div className="relative bg-panel">
        <img
          src={`${import.meta.env.BASE_URL}food/${dish.id}.jpg`}
          alt={dish.alt}
          width="768"
          height="512"
          loading="lazy"
          className="aspect-3/2 h-auto w-full object-cover"
        />
        {dish.rodizio && (
          <span className="absolute top-3 left-3 rounded-full border border-[#aa7255] bg-[#27170f] px-2 py-1 text-xs tracking-wide text-[#ffd0b2] uppercase">
            Rodízio
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-serif text-lg leading-snug text-balance sm:text-xl">{dish.name}</h3>
        <p className="mt-2 text-sm text-pretty text-muted">{dish.description}</p>
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-t border-line pt-3 tabular-nums">
            <span className="text-sm text-muted">
              {typeof dish.quantity === 'number'
                ? `${dish.quantity} ${dish.quantity === 1 ? 'peça' : 'peças'}`
                : dish.quantity}
            </span>
            <strong className="text-lg whitespace-nowrap text-accent">
              {money.format(dish.price)}
            </strong>
          </div>
        </div>
      </div>
      {pending && (
        <div className="absolute inset-0 bg-card [&>div]:motion-safe:animate-pulse">
          <div className="aspect-3/2 bg-line" />
          <div className="m-4 h-5 w-2/3 rounded bg-line" />
          <div className="mx-4 h-3 rounded bg-line" />
        </div>
      )}
    </li>
  );
}
