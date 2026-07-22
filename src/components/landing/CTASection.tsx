import Link from 'next/link'

export function CTASection() {
  return (
    <section id="parents" className="py-20 bg-gradient-to-b from-indigo-50/60 to-sky-50/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-sky-600 rounded-3xl p-8 sm:p-14 text-white shadow-2xl relative overflow-hidden">
          {/* Background pattern circles */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-sky-400/20 rounded-full blur-xl pointer-events-none" />

          <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
            <span className="inline-block bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-sky-100">
              Start Learning Today
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Ready to Give Your Child a Confident Start?
            </h2>

            <p className="text-base sm:text-lg text-indigo-100 max-w-2xl mx-auto leading-relaxed">
              Join parents across Nigeria and the UK using KidHubby to support school learning with curriculum-aligned practice.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/auth/signup"
                className="w-full sm:w-auto px-8 py-4 bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200"
              >
                Create Parent Account
              </Link>
              <Link
                href="/auth/signin"
                className="w-full sm:w-auto px-8 py-4 bg-indigo-800/60 hover:bg-indigo-800/80 text-white font-semibold text-lg rounded-2xl border border-indigo-400/40 transition-colors"
              >
                Already registered? Sign In
              </Link>
            </div>

            <p className="text-xs text-indigo-200 pt-2">
              🔒 No credit card required • Ad-free & secure child environment
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
