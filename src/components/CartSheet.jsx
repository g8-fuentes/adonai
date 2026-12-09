import { useEffect } from 'react'
import { formatBRL } from '../data/menu'
import QtyControl from './QtyControl'
import WhatsAppIcon from './WhatsAppIcon'

export default function CartSheet({ open, onClose, items, total, onQty, orderLink }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  useEffect(() => {
    if (open && items.length === 0) onClose()
  }, [open, items.length, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-choco-900/50 sm:items-center" onClick={onClose}>
      <div
        className="flex max-h-[88dvh] w-full max-w-lg flex-col rounded-t-3xl bg-cream-50 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Seu pedido"
      >
        <div className="flex items-center justify-between border-b border-lilac-200 px-5 py-4">
          <h2 className="font-serif text-2xl font-bold">Seu pedido</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full text-2xl text-choco-500 hover:bg-lilac-100"
            aria-label="Fechar"
          >
            ×
          </button>
        </div>

        <ul className="flex-1 divide-y divide-lilac-100 overflow-y-auto px-5">
          {items.map(({ product, qty, price, subtotal }) => (
            <li key={product.id} className="flex items-center gap-3 py-4">
              <img src={product.images[0]} alt="" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{product.name}</p>
                <p className="text-sm text-choco-500">
                  {formatBRL(price)} {product.unit || 'un.'} · <span className="font-semibold text-lilac-600">{formatBRL(subtotal)}</span>
                </p>
              </div>
              <QtyControl size="sm" qty={qty} onQty={(q) => onQty(product.id, q)} />
            </li>
          ))}
        </ul>

        <div className="border-t border-lilac-200 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
          <div className="mb-4 flex items-center justify-between text-lg">
            <span className="font-semibold">Total</span>
            <span className="text-2xl font-extrabold text-lilac-600">{formatBRL(total)}</span>
          </div>
          <a
            href={orderLink}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-4 text-lg font-extrabold text-white shadow-lg transition hover:brightness-95"
          >
            <WhatsAppIcon className="h-6 w-6" />
            Enviar pedido pelo WhatsApp
          </a>
          <p className="mt-2 text-center text-xs text-choco-500">Você será levado ao WhatsApp com o pedido já escrito.</p>
        </div>
      </div>
    </div>
  )
}
