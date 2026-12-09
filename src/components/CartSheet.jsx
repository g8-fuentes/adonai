import { useEffect } from 'react'
import { formatBRL } from '../data/menu'
import QtyControl from './QtyControl'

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
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.35-.2-3.56.93.95-3.47-.23-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.43 9.43m8.03-17.47A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.3l5.72-1.5a11.3 11.3 0 0 0 5.72 1.46h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
            </svg>
            Enviar pedido pelo WhatsApp
          </a>
          <p className="mt-2 text-center text-xs text-choco-500">Você será levado ao WhatsApp com o pedido já escrito.</p>
        </div>
      </div>
    </div>
  )
}
