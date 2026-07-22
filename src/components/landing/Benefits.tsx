export function Benefits() {
  const benefitsList = [
    {
      icon: '🎯',
      title: 'Curriculum-Aligned Learning',
      description:
        'Structured directly around Nigerian (NERDC) and UK (EYFS / Key Stage 1 & 2) standards so children stay on track with school expectations.',
      color: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    },
    {
      icon: '🛡️',
      title: 'Child-Safe & Private',
      description:
        'No public profiles, no ads, and strict Supabase Row Level Security ensures child data is visible only to their verified parent.',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    },
    {
      icon: '⭐',
      title: 'Reward & Star System',
      description:
        'Children earn stars and unlock achievement badges as they complete practice activities and quizzes, fostering consistent learning habits.',
      color: 'bg-amber-50 text-amber-700 border-amber-100',
    },
    {
      icon: '📊',
      title: 'Parent Progress Insights',
      description:
        'Parents gain clear visibility into completed lessons, quiz scores, strengths, and targeted practice recommendations.',
      color: 'bg-sky-50 text-sky-700 border-sky-100',
    },
  ]

  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
            Why Choose KidHubby
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Designed for Children, Trusted by Parents
          </h3>
          <p className="text-base sm:text-lg text-slate-600">
            A safe, structured digital environment that transforms learning into an engaging journey of discovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefitsList.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-3xl bg-slate-50/70 border border-slate-200/80 hover:border-indigo-200 hover:bg-white hover:shadow-xl transition-all duration-300 flex items-start space-x-5"
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 border ${item.color}`}
              >
                {item.icon}
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
