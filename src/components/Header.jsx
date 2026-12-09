import { WHATSAPP_CONTACT_LINK } from '../data/menu'
import WhatsAppIcon from './WhatsAppIcon'

export default function Header() {
  const logo = `${import.meta.env.BASE_URL}img/logo.png`
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-lilac-200 via-lilac-100 to-cream-100">
      <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-lilac-300/30 blur-2xl" />
      <div className="pointer-events-none absolute -right-10 top-10 h-40 w-40 rounded-full bg-lilac-400/20 blur-2xl" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 pb-8 pt-10 text-center sm:flex-row sm:gap-8 sm:px-6 sm:pt-12 sm:text-left">
        <img
          src={logo}
          alt="Logo Doces Adonai"
          className="h-36 w-36 shrink-0 drop-shadow-xl sm:h-44 sm:w-44"
        />
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-lilac-600">Cardápio</p>
          <h1 className="leading-none">
            <span className="block font-serif text-4xl font-bold text-choco-700 sm:text-5xl">Doces</span>
            <span className="block font-script text-6xl text-lilac-600 sm:text-7xl">Adonai</span>
          </h1>
          <p className="mt-3 max-w-md text-choco-500">
            Sabor que transforma momentos em memórias. Monte seu pedido e envie direto pelo WhatsApp. 💜
          </p>
          <a
            href={WHATSAPP_CONTACT_LINK}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-extrabold text-white shadow-lg transition hover:brightness-95 active:scale-95"
          >
            <WhatsAppIcon className="h-6 w-6" />
            Fale com a gente no WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}
