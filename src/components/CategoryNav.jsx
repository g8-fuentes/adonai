export default function CategoryNav({ categories }) {
  return (
    <nav className="sticky top-0 z-30 border-b border-lilac-200/70 bg-cream-100/85 backdrop-blur-md">
      <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-6">
        {categories.map((c) => (
          <li key={c.id} className="shrink-0">
            <a
              href={`#${c.id}`}
              className="flex items-center gap-1.5 rounded-full border border-lilac-300 bg-white/70 px-4 py-2 text-sm font-semibold text-lilac-700 shadow-sm transition hover:bg-lilac-600 hover:text-white"
            >
              <span aria-hidden>{c.emoji}</span>
              {c.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
