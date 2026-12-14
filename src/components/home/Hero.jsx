import { ArrowUpRight, CodeXml, Download, MapPin } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import cvFile from '../../assets/Yousef-Hamdy-CV.pdf'
import yousefPortrait from '../../assets/Youssef.jpeg'

function Hero() {
  return (
    <section className="overflow-hidden bg-white" id="home">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-16">
        <div>
          <p className="hero-enter mb-7 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-2 text-sm font-bold tracking-wide text-blue-700">
            <span className="size-2 rounded-full bg-emerald-500" /> ENGINEERING STUDENT · CLASS OF 2028
          </p>
          <p className="hero-enter text-base font-semibold uppercase tracking-[0.12em] text-slate-600">
            Communication &amp; Electronics Engineering Student
          </p>
          <h1 className="hero-enter-delay font-display mt-4 max-w-3xl text-5xl font-extrabold leading-[1.08] tracking-normal text-slate-900 sm:text-6xl lg:text-[5rem]">
            Yousef Hamdy <span className="text-blue-600">Yassien</span>
          </h1>
          <p className="hero-enter-delay mt-7 max-w-2xl text-xl leading-9 text-slate-700">
            I build practical machine learning and data engineering solutions, with a foundation in
            industrial automation, while pursuing a B.Eng. in Communication and Electronics Engineering.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-base font-medium text-slate-600">
            <MapPin aria-hidden="true" size={17} className="text-blue-600" /> Alexandria, Egypt
            <span className="mx-1 text-slate-300">/</span> Graduating 2028
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-base font-bold text-white transition hover:bg-blue-700" href="#projects">
              View projects <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-5 py-3 text-base font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-700" download="Yousef-Hamdy-CV.pdf" href={cvFile}>
              Download CV <Download aria-hidden="true" size={17} />
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-500">CGPA 3.5 / 4.0 · Alexandria University</p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a className="inline-flex items-center gap-2 text-base font-semibold text-slate-600 transition hover:text-blue-600" href="https://www.linkedin.com/in/yousef788" rel="noreferrer" target="_blank">
              <FaLinkedin aria-hidden="true" size={17} /> LinkedIn
            </a>
            <a className="inline-flex items-center gap-2 text-base font-semibold text-slate-600 transition hover:text-blue-600" href="https://github.com/yousef-788" rel="noreferrer" target="_blank">
              <CodeXml aria-hidden="true" size={17} /> GitHub
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-97.5 items-center justify-center">
          <div className="absolute inset-[8%] rounded-full border border-blue-100" />
          <div className="portrait-orbit absolute inset-0 rounded-full border border-dashed border-blue-200">
            <span className="absolute left-[12%] top-[18%] size-3 rounded-full bg-blue-500 ring-4 ring-blue-100" />
          </div>
          <div className="absolute inset-[17%] rounded-full bg-blue-50" />
          <div className="absolute inset-[12%] z-10 overflow-hidden rounded-full border-[6px] border-white bg-blue-50 shadow-[0_18px_48px_-24px_rgba(15,23,42,0.35)]">
            <img alt="Yousef Hamdy Yassien" className="h-full w-full object-cover object-center" src={yousefPortrait} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero