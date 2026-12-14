import { ArrowUpRight } from 'lucide-react'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <img alt="YH logo" className="h-16 w-16 object-contain" src="/logos/yh-dark.svg" />
          <p>© {currentYear} Yousef Hamdy Yassien</p>
        </div>
        <a className="inline-flex items-center gap-1 font-semibold text-slate-700 transition hover:text-blue-600" href="#home">
          Back to top <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>
    </footer>
  )
}

export default Footer