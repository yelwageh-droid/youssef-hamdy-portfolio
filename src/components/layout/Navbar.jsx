import { ArrowUpRight } from 'lucide-react'

const links = [
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
]

function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-3 px-5 py-2 sm:px-8">
        <a aria-label="Yousef Hamdy — Back to home" className="shrink-0" href="#home">
          <img
            alt="YH"
            className="h-18 w-18 object-contain"
            src="/logos/yh-dark.svg"
          />
        </a>
        <div className="order-3 flex w-full items-center justify-center gap-6 border-t border-slate-100 pt-3 md:order-0 md:w-auto md:gap-8 md:border-0 md:pt-0">
          {links.map(([label, href]) => (
            <a className="text-sm font-semibold text-slate-600 transition hover:text-blue-600" href={href} key={label}>
              {label}
            </a>
          ))}
        </div>
        <a className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700" href="#contact">
          Let&apos;s talk <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </nav>
    </header>
  )
}

export default Navbar