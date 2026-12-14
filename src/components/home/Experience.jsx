import { GraduationCap } from 'lucide-react'

const roles = [
  {
    role: 'Communication Trainee', company: 'ETHYDCO', date: 'Aug 2026',
    details: [
      'Completed a 40-hour on-site placement at a petrochemical facility, working with temperature, RTD, and pressure transmitter calibration and installation.',
      'Assisted with PLC / DCS architecture, control logic, site surveys, industrial networking, fieldbus integration, and safety assessments.',
    ],
  },
  {
    role: 'Data Engineering Intern', company: 'DEPI / MCIT', date: 'Nov 2025 – May 2026',
    details: [
      'Completed hands-on training in Python, SQL, Azure, Spark, Hadoop, Kafka, and Airflow, including ETL / ELT pipelines and dimensional data models.',
      'Delivered three web-scraping projects using Python and Selenium; worked with Azure Data Factory, Synapse, and Databricks.',
    ],
  },
  {
    role: 'IT Intern — Cloud & CRM', company: 'Mantrac Group', date: 'Aug – Sep 2025',
    details: ['Maintained Salesforce CRM data integrity, access controls, and reporting workflows; investigated system performance issues to improve uptime.'],
  },
  {
    role: 'Machine Learning Engineer Intern', company: 'NTI / MCIT', date: 'Jun – Jul 2025',
    details: [
      'Completed a 120-hour machine learning program with a final score of 98%.',
      'Built and evaluated classification, regression, and clustering models with Scikit-learn, Pandas, NumPy, and Matplotlib.',
    ],
  },
  {
    role: 'Electrical Engineering Intern', company: 'AMOC', date: 'Sep – Oct 2024',
    details: ['Supported PLC and control-system maintenance, fault diagnosis, equipment calibration, and performance testing in an industrial automation environment.'],
  },
]

function Experience() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24" id="experience">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="reveal-on-scroll">
          <p className="section-kicker">Experience &amp; education</p>
          <h2 className="section-title mt-3">Learning by building and doing.</h2>
          <div className="mt-9 border-l-2 border-blue-200 pl-5">
            <GraduationCap aria-hidden="true" className="mb-3 text-blue-600" size={22} />
            <p className="font-display font-bold text-slate-900">B.Eng. — Communication &amp; Electronics Engineering</p>
            <p className="mt-1 text-sm font-medium text-slate-600">Alexandria University · 2023–2028 (Expected)</p>
            <p className="mt-2 text-sm text-slate-500">CGPA 3.5 / 4.0</p>
          </div>
          <p className="mt-7 max-w-sm text-sm leading-6 text-slate-500">
            Relevant coursework: Probability &amp; Statistics, Linear Algebra, Signals &amp; Systems, DSP, and Digital Communications.
          </p>
        </div>
        <div className="space-y-0">
          {roles.map((item) => (
            <article className="reveal-on-scroll relative border-l border-slate-200 pb-9 pl-7 last:pb-0" key={item.company}>
              <span className="absolute -left-1.25 top-1 size-2.25 rounded-full bg-blue-600 ring-4 ring-slate-50" />
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <h3 className="font-display text-lg font-bold text-slate-900">{item.role}</h3>
                <span className="shrink-0 text-xs font-semibold text-slate-500">{item.date}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-blue-700">{item.company}</p>
              <ul className="mt-3 space-y-2">
                {item.details.map((detail) => <li className="text-sm leading-6 text-slate-600" key={detail}>{detail}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience