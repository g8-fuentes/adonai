import { useEffect, useRef, useState } from 'react'

export default function Lightbox({ product, onClose }) {
  const [i, setI] = useState(0)
  const n = product.images.length
  const touchX = useRef(null)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setI((v) => (v + 1) % n)
      if (e.key === 'ArrowLeft') setI((v) => (v - 1 + n) % n)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [n, onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-choco-900/85 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25"
        aria-label="Fechar"
      >
        ×
      </button>
      {n > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setI((v) => (v - 1 + n) % n)
            }}
            className="absolute left-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-lilac-700 shadow-lg transition hover:bg-white sm:left-6"
            aria-label="Foto anterior"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setI((v) => (v + 1) % n)
            }}
            className="absolute right-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-lilac-700 shadow-lg transition hover:bg-white sm:right-6"
            aria-label="Próxima foto"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </>
      )}
      <img
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null || n < 2) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) setI((v) => (v + (dx < 0 ? 1 : -1) + n) % n)
          touchX.current = null
        }}
        src={product.images[i]}
        alt={product.name}
        className="max-h-[78dvh] max-w-full rounded-2xl object-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      <p className="mt-4 font-serif text-xl text-white">{product.name}</p>
      {n > 1 && <p className="mt-1 text-sm text-white/70">{i + 1} de {n}</p>}
      {n > 1 && (
        <div className="mt-3 flex gap-2" onClick={(e) => e.stopPropagation()}>
          {product.images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setI(idx)}
              aria-label={`Foto ${idx + 1}`}
              className={`h-2.5 w-2.5 rounded-full ${idx === i ? 'bg-lilac-300' : 'bg-white/40'}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
