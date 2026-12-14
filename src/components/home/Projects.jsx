import { ArrowUpRight, Database, HeartPulse } from 'lucide-react'

const projects = [
  {
    title: 'KemetMate',
    subtitle: 'AI trip assistant for Egypt',
    date: 'Nov 2025 – Jul 2026',
    url: 'https://github.com/yousef-788/KemetMate',
    icon: Database,
    description: 'An AI-powered trip assistant backed by a web-scraping pipeline for Egyptian tourism and travel data. Designed a bronze, silver, and gold Medallion architecture to curate data for the API and frontend, then containerized the stack with Docker.',
    tools: ['Python', 'Docker', 'Jupyter', 'Data pipelines', 'Medallion architecture'],
  },
  {
    title: 'Heart Failure Prediction',
    subtitle: 'End-to-end machine learning app',
    date: 'Jul 2025',
    url: 'https://github.com/yousef-788/NTI_Final_Project',
    icon: HeartPulse,
    description: 'A clinical-data ML pipeline covering preprocessing, feature engineering, model training, and evaluation. Deployed a Gradio interface for real-time predictions and compared Logistic Regression, Random Forest, and SVM models.',
    tools: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Gradio'],
  },
]

function Projects() {
  return (
    <section className="bg-white py-20 sm:py-24" id="projects">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal-on-scroll mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2 className="section-title mt-3">Projects</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-500">A couple of applied projects across data products and machine learning.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map(({ title, subtitle, date, url, icon: Icon, description, tools }) => (
            <article className="reveal-on-scroll flex h-full flex-col border border-slate-200 bg-white p-6 sm:p-8" key={title}>
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex size-11 items-center justify-center rounded-md bg-blue-50 text-blue-600"><Icon aria-hidden="true" size={21} /></span>
                <span className="text-xs font-semibold text-slate-500">{date}</span>
              </div>
              <h3 className="font-display mt-7 text-2xl font-bold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm font-semibold text-blue-700">{subtitle}</p>
              <p className="mt-5 flex-1 text-sm leading-7 text-slate-600">{description}</p>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                {tools.map((tool) => <span className="text-xs font-semibold text-slate-500" key={tool}>{tool}<span className="ml-2 text-blue-300">/</span></span>)}
              </div>
              <a className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-slate-800 transition hover:text-blue-600" href={url} rel="noreferrer" target="_blank">
                View project on GitHub <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects