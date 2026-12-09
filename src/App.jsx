import { useMemo, useState } from 'react'
import { categories, products, unitPrice, formatBRL, WHATSAPP_NUMBER } from './data/menu'
import Header from './components/Header'
import CategoryNav from './components/CategoryNav'
import ProductCard from './components/ProductCard'
import Lightbox from './components/Lightbox'
import CartBar from './components/CartBar'
import CartSheet from './components/CartSheet'

export default function App() {
  const [cart, setCart] = useState({})
  const [lightbox, setLightbox] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)

  const setQty = (id, qty) =>
    setCart((c) => {
      const next = { ...c }
      if (qty <= 0) delete next[id]
      else next[id] = qty
      return next
    })

  const items = useMemo(
    () =>
      Object.entries(cart).map(([id, qty]) => {
        const product = products.find((p) => p.id === id)
        const price = unitPrice(product, qty)
        return { product, qty, price, subtotal: price * qty }
      }),
    [cart],
  )
  const total = items.reduce((s, i) => s + i.subtotal, 0)
  const count = items.reduce((s, i) => s + i.qty, 0)

  const orderLink = useMemo(() => {
    const lines = items.map(
      (i) => `• ${i.qty}x ${i.product.name} (${formatBRL(i.price)} ${i.product.unit || 'un.'}) = ${formatBRL(i.subtotal)}`,
    )
    const text = ['Olá, Doces Adonai! 💜 Gostaria de fazer um pedido:', '', ...lines, '', `*Total: ${formatBRL(total)}*`].join('\n')
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
  }, [items, total])

  return (
    <div className="min-h-dvh pb-28">
      <Header />
      <CategoryNav categories={categories} />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {categories.map((cat) => {
          const list = products.filter((p) => p.category === cat.id)
          if (!list.length) return null
          return (
            <section key={cat.id} id={cat.id} className="pt-10">
              <div className="mb-5 flex items-center gap-3">
                <span className="text-2xl" aria-hidden>{cat.emoji}</span>
                <h2 className="font-serif text-2xl font-bold text-choco-700 sm:text-3xl">{cat.name}</h2>
                <span className="h-px flex-1 bg-gradient-to-r from-lilac-300 to-transparent" />
              </div>
              <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3">
                {list.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    qty={cart[p.id] || 0}
                    onQty={(q) => setQty(p.id, q)}
                    onOpenImage={() => setLightbox(p)}
                  />
                ))}
              </div>
            </section>
          )
        })}

        <footer className="mt-16 flex flex-col items-center gap-2 border-t border-lilac-200 pt-8 text-center text-sm text-choco-500">
          <img src={`${import.meta.env.BASE_URL}img/logo.png`} alt="" className="h-16 w-16" />
          <p className="font-script text-3xl text-lilac-600">Doces Adonai</p>
          <p>Sabor que transforma momentos em memórias</p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Oi, vim pelo site e queria saber mais.')}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 font-semibold text-lilac-600 underline-offset-4 hover:underline"
          >
            Fale com a gente no WhatsApp
          </a>
          <p className="mt-4 text-xs text-choco-500/70">© {new Date().getFullYear()} Doces Adonai</p>
        </footer>
      </main>

      <CartBar count={count} total={total} onOpen={() => setCartOpen(true)} />
      <CartSheet
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={items}
        total={total}
        onQty={setQty}
        orderLink={orderLink}
      />
      {lightbox && <Lightbox product={lightbox} onClose={() => setLightbox(null)} />}
    </div>
  )
}
