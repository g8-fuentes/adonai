import { useEffect, useRef, useState } from 'react'
import { WHATSAPP_CONTACT_LINK } from '../data/menu'
import WhatsAppIcon from './WhatsAppIcon'

export default function CategoryNav({ categories, cartCount = 0, onOpenCart }) {
  const ref = useRef(null)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (el) setStuck(el.getBoundingClientRect().top <= 0 && window.scrollY > 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      ref={ref}
      className={`sticky top-0 z-30 backdrop-blur-md transition-colors duration-300 ${
        stuck ? 'bg-lilac-500/95 shadow-lg shadow-lilac-700/20' : 'bg-cream-100/85'
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2.5 px-4 py-3 sm:flex-nowrap sm:px-6">
        <span
          className={`flex-1 font-script text-3xl leading-none sm:hidden ${stuck ? 'text-white' : 'invisible'}`}
          aria-hidden
        >
          Doces Adonai
        </span>
        <ul className="order-last -mx-4 flex min-w-0 basis-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:order-none sm:mx-0 sm:flex-1 sm:basis-auto sm:px-0">
          {categories.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                className={`flex items-center gap-1.5 rounded-full border ${stuck ? 'border-white/60 bg-white' : 'border-lilac-300 bg-white/70'} px-4 py-2 text-sm font-semibold text-lilac-700 shadow-sm transition hover:bg-lilac-600 hover:text-white`}
              >
                <span aria-hidden>{c.emoji}</span>
                {c.name}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => cartCount > 0 && onOpenCart()}
          aria-label={cartCount > 0 ? `Ver pedido (${cartCount} ${cartCount === 1 ? 'item' : 'itens'})` : 'Carrinho vazio'}
          title={cartCount > 0 ? 'Ver pedido' : 'Seu carrinho está vazio'}
          className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-lilac-700 shadow-md ring-1 ring-lilac-300 transition hover:bg-lilac-100 ${cartCount > 0 ? '' : 'opacity-80'}`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
            <path d="M2.5 3h2.6l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.9a1.5 1.5 0 0 0 1.5-1.1L21.5 7H6" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-choco-700 px-1 text-[11px] font-extrabold text-white ring-2 ring-white">
              {cartCount}
            </span>
          )}
        </button>
        <a
          href={WHATSAPP_CONTACT_LINK}
          target="_blank"
          rel="noreferrer"
          aria-label="Falar no WhatsApp"
          className="flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-3 py-2 text-sm font-bold text-white shadow-md transition hover:brightness-95 sm:px-4"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </nav>
  )
}
