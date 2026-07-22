export function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Create Parent Account',
      description: 'Sign up in under a minute to manage your family profile safely.',
      color: 'bg-indigo-600 text-white',
    },
    {
      step: '02',
      title: 'Setup Child Profile',
      description: "Select your child's country pathway (Nigeria or UK) and target class or year group.",
      color: 'bg-sky-500 text-white',
    },
    {
      step: '03',
      title: 'Learn & Practice',
      description: 'Your child completes interactive lessons, attempts quizzes, and earns stars.',
      color: 'bg-amber-500 text-white',
    },
    {
      step: '04',
      title: 'Monitor & Celebrate',
      description: 'View real-time progress reports and celebrate earned badges together.',
      color: 'bg-emerald-500 text-white',
    },
  ]

  return (
    <section id="how-it-works" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-xs font-bold text-sky-400 uppercase tracking-widest">
            Simple 4-Step Process
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            How KidHubby Works
          </h3>
          <p className="text-base sm:text-lg text-slate-300">
            Getting started takes less than two minutes. Here is how your learning journey unfolds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div
              key={s.step}
              className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700/80 hover:border-sky-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg mb-6 shadow-md ${s.color}`}
                >
                  {s.step}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{s.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
