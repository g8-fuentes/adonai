export default function QtyControl({ qty, onQty, size = 'md' }) {
  const btn =
    size === 'sm'
      ? 'h-8 w-8 text-lg'
      : 'h-10 w-10 text-xl'
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Diminuir"
        onClick={() => onQty(qty - 1)}
        className={`${btn} grid place-items-center rounded-full border border-lilac-300 bg-white font-bold text-lilac-700 transition hover:bg-lilac-100`}
      >
        −
      </button>
      <span className="min-w-6 text-center font-bold tabular-nums">{qty}</span>
      <button
        type="button"
        aria-label="Aumentar"
        onClick={() => onQty(qty + 1)}
        className={`${btn} grid place-items-center rounded-full bg-lilac-600 font-bold text-white transition hover:bg-lilac-700`}
      >
        +
      </button>
    </div>
  )
}
