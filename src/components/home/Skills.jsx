const skillGroups = [
  { title: 'Languages & Programming', items: ['Python', 'C / C++', 'SQL', 'VHDL'] },
  { title: 'ML & Data Science', items: ['Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib', 'Gradio', 'Model Evaluation'] },
  { title: 'Data Engineering', items: ['Azure Data Factory', 'Synapse', 'Databricks', 'Spark', 'Hadoop', 'Kafka', 'Airflow', 'ETL / ELT', 'Selenium'] },
  { title: 'Industrial & Control', items: ['PLC', 'DCS', 'Instrumentation', 'Industrial Automation', 'Industrial Networking'] },
  { title: 'Cloud & IT', items: ['Salesforce CRM', 'TCP / IP Fundamentals'] },
  { title: 'Tools & Platforms', items: ['Git', 'Docker', 'MATLAB', 'Arduino IDE', 'Proteus', 'Multisim', 'Tinkercad', 'Quartus', 'ModelSim', 'AutoCAD', 'SSMS'] },
]

function Skills() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24" id="skills">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal-on-scroll mb-12 max-w-2xl">
          <p className="section-kicker">Technical skills</p>
          <h2 className="section-title mt-3">Tools for turning ideas into working systems.</h2>
        </div>
        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div className="reveal-on-scroll border-t border-slate-200 pt-5" key={group.title}>
              <h3 className="font-display text-base font-bold text-slate-900">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span className="rounded-sm bg-white px-2.5 py-1.5 text-sm font-medium text-slate-600 ring-1 ring-slate-200" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="reveal-on-scroll mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <span><strong className="font-semibold text-slate-800">Arabic</strong> · Native</span>
          <span><strong className="font-semibold text-slate-800">English</strong> · Full professional proficiency</span>
        </div>
      </div>
    </section>
  )
}

export default Skills