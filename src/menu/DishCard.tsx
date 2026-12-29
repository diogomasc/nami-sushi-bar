import { useRef } from 'react';
import { money, type Dish } from './menu-data';
export function DishCard({ dish }: { dish: Dish }) {
  const preview = useRef<HTMLDialogElement>(null);
  const photo = `${import.meta.env.BASE_URL}food/${dish.id}.jpg`;
  const portion =
    typeof dish.quantity === 'number'
      ? `${dish.quantity} ${dish.quantity === 1 ? 'peça' : 'peças'}`
      : dish.quantity;
  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-xl bg-card">
      <div className="dish-photo relative overflow-hidden bg-panel">
        <img
          src={photo}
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
        <button
          type="button"
          className="enlarge"
          aria-label={`Ampliar foto de ${dish.name}`}
          aria-haspopup="dialog"
          onClick={() => preview.current?.showModal()}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l6 6M7 10h6M10 7v6" />
          </svg>
        </button>
      </div>
      <dialog ref={preview} className="dish-preview" aria-label={dish.name}>
        <form method="dialog">
          <button className="button button-outline cursor-pointer">Fechar ×</button>
        </form>
        <img src={photo} alt={dish.alt} loading="lazy" />
        <div className="p-5">
          <p className="eyebrow">
            {dish.category}
            {dish.rodizio && ' · Rodízio'}
          </p>
          <p className="font-serif text-2xl">{dish.name}</p>
          <p className="text-muted">{dish.description}</p>
          <p className="mt-3 text-accent">
            {portion} · {money.format(dish.price)}
          </p>
        </div>
      </dialog>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-serif text-lg leading-snug text-balance sm:text-xl">{dish.name}</h3>
        <p className="mt-2 text-sm text-pretty text-muted">{dish.description}</p>
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-t border-line pt-3 tabular-nums">
            <span className="text-sm text-muted">{portion}</span>
            <strong className="text-lg whitespace-nowrap text-accent">
              {money.format(dish.price)}
            </strong>
          </div>
        </div>
      </div>
    </li>
  );
}
