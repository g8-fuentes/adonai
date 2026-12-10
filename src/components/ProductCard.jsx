import { formatBRL } from '../data/menu'
import QtyControl from './QtyControl'

export default function ProductCard({ product, qty, onQty, onOpenImage }) {
  const { name, description, price, images, badge, bulk, unit, imagePosition } = product
  return (
    <article
      onClick={onOpenImage}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_-12px_rgba(75,42,32,0.25)] ring-1 ring-lilac-200/60 transition hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-12px_rgba(126,78,156,0.35)]">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onOpenImage()
        }}
        className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-cream-200"
        aria-label={`Ver foto de ${name}`}
      >
        <img
          src={images[0]}
          alt={name}
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-lilac-600/95 px-3 py-1 text-xs font-bold text-white shadow">
            {badge}
          </span>
        )}
        {images.length > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-xs font-semibold text-white">
            +{images.length - 1} {images.length > 2 ? 'fotos' : 'foto'}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-serif text-xl font-medium leading-snug tracking-wide text-choco-700 sm:text-[1.35rem]">{name}</h3>
        <p className="text-sm text-choco-500">{description}</p>
        {bulk && (
          <p className="w-fit rounded-lg bg-lilac-100 px-2.5 py-1 text-xs font-bold text-lilac-700">
            🎉 {bulk.label}
          </p>
        )}
        <div className="mt-auto flex cursor-default items-center justify-between pt-3" onClick={(e) => e.stopPropagation()}>
          <p className="text-2xl font-extrabold text-lilac-600">
            {formatBRL(price)}
            {(bulk || unit) && <span className="ml-1 text-sm font-semibold text-choco-500">/{unit || 'un.'}</span>}
          </p>
          {qty > 0 ? (
            <QtyControl qty={qty} onQty={onQty} />
          ) : (
            <button
              type="button"
              onClick={() => onQty(1)}
              className="rounded-full bg-lilac-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-lilac-700 active:scale-95"
            >
              Adicionar
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
