import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/80 via-white to-indigo-50/40 pt-12 pb-20 lg:pt-20 lg:pb-32">
      {/* Decorative Background Circles */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-sky-200/30 via-indigo-200/30 to-purple-200/30 blur-3xl -z-10 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-indigo-100/80 backdrop-blur-sm border border-indigo-200/60 px-4 py-1.5 rounded-full text-indigo-800 text-xs sm:text-sm font-semibold shadow-sm">
            <span className="animate-pulse">✨</span>
            <span>Supporting Nigerian (NERDC) & UK National Curriculum Pathways</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.15]">
            Where Learning Feels Like an{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-sky-500 to-amber-500 bg-clip-text text-transparent">
              Adventure! 🚀
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed">
            Empower your child with structured, age-appropriate lessons from Kindergarten/EYFS to Primary 5 / Year 5. Complete interactive lessons, earn stars, and track progress together.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/auth/signup"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-bold text-lg rounded-2xl shadow-xl shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <span>Get Started Free</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>

            <a
              href="#curriculum"
              className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-lg rounded-2xl shadow-sm hover:shadow transition-all duration-200 text-center"
            >
              Browse Curriculum
            </a>
          </div>

          {/* Feature Highlights */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm font-semibold text-slate-600">
            <div className="flex items-center space-x-2">
              <span className="text-emerald-500 text-base">✓</span>
              <span>🇳🇬 Nigerian NERDC Aligned</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-emerald-500 text-base">✓</span>
              <span>🇬🇧 UK National Curriculum</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-emerald-500 text-base">✓</span>
              <span>🛡️ Safe & Ad-Free</span>
            </div>
          </div>
        </div>

        {/* Dashboard Interactive Mock Preview Card */}
        <div className="mt-14 max-w-4xl mx-auto rounded-3xl bg-white p-4 sm:p-6 shadow-2xl border border-indigo-100/80 ring-1 ring-slate-900/5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl">
                👧
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-slate-800">Hi, Sarah! 👋</div>
                <div className="text-xs text-indigo-600 font-medium">Primary 2 • Nigerian Pathway</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200/60">
              <span className="text-amber-500 text-sm">⭐</span>
              <span className="text-xs font-bold text-amber-900">120 Stars</span>
            </div>
          </div>

          {/* Sample Progress Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-100">
              <div className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1">Mathematics</div>
              <div className="text-sm font-bold text-slate-800 mb-2">Adding Two-Digit Numbers</div>
              <div className="w-full bg-indigo-200/60 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-600 h-full w-4/5 rounded-full" />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
              <div className="text-xs font-bold text-emerald-500 uppercase tracking-wider mb-1">English Studies</div>
              <div className="text-sm font-bold text-slate-800 mb-2">Phonics & Blending Sounds</div>
              <div className="w-full bg-emerald-200/60 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-600 h-full w-3/5 rounded-full" />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100">
              <div className="text-xs font-bold text-purple-500 uppercase tracking-wider mb-1">Basic Science</div>
              <div className="text-sm font-bold text-slate-800 mb-2">Living and Non-Living Things</div>
              <div className="w-full bg-purple-200/60 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-600 h-full w-full rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
