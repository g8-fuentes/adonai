import { useEffect, useRef, useState } from 'react'
import { WHATSAPP_CONTACT_LINK } from '../data/menu'
import WhatsAppIcon from './WhatsAppIcon'

export default function CategoryNav({ categories }) {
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
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <ul className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none]">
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
