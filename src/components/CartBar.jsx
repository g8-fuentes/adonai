import { formatBRL } from '../data/menu'

export default function CartBar({ count, total, onOpen }) {
  if (!count) return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <button
        type="button"
        onClick={onOpen}
        className="mx-auto flex w-full max-w-xl items-center justify-between rounded-2xl bg-choco-700 px-5 py-4 text-white shadow-2xl transition hover:bg-choco-900"
      >
        <span className="flex items-center gap-3">
          <span className="grid h-8 min-w-8 place-items-center rounded-full bg-lilac-400 px-2 text-sm font-extrabold">
            {count}
          </span>
          <span className="font-bold">Ver pedido</span>
        </span>
        <span className="text-lg font-extrabold">{formatBRL(total)}</span>
      </button>
    </div>
  )
}
