import { ChildProgressSummary } from '@/features/progress/utils'
import Link from 'next/link'

interface ParentProgressOverviewProps {
  summaries: ChildProgressSummary[]
}

export function ParentProgressOverview({ summaries }: ParentProgressOverviewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2">
          <span>📊</span>
          <span>Learning Progress & Insights</span>
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Real-time completion metrics, quiz scores, and recommended practice topics for your children
        </p>
      </div>

      <div className="space-y-8">
        {summaries.map((summary) => (
          <div
            key={summary.childId}
            className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6"
          >
            {/* Child Header Summary */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 font-extrabold text-xl flex items-center justify-center">
                  {summary.displayName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{summary.displayName}&apos;s Progress</h3>
                  <div className="text-xs text-slate-500 font-medium">
                    {summary.totalCompletedLessons} Lessons Completed • Overall Progress: {summary.overallPercentage}%
                  </div>
                </div>
              </div>

              {/* Stats badges */}
              <div className="flex items-center space-x-3">
                <div className="px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 text-xs font-bold flex items-center space-x-1">
                  <span>⭐</span>
                  <span>{summary.totalStars} Stars</span>
                </div>
                <div className="px-3 py-1.5 bg-indigo-50 border border-indigo-200 rounded-2xl text-indigo-900 text-xs font-bold flex items-center space-x-1">
                  <span>🏆</span>
                  <span>{summary.badgesCount} Badges</span>
                </div>
                <Link
                  href={`/student/${summary.childId}`}
                  className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-bold text-xs rounded-xl shadow transition-all"
                >
                  View Student Hub 🚀
                </Link>
              </div>
            </div>

            {/* Subject Progress Grid */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Subject Completion Breakdown
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {summary.subjectProgress.map((sub) => (
                  <div key={sub.subjectId} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                      <span className="flex items-center space-x-1.5">
                        <span>{sub.icon}</span>
                        <span>{sub.subjectName}</span>
                      </span>
                      <span>{sub.percentage}%</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${sub.percentage}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium">
                      {sub.completedLessons} of {sub.totalLessons} lessons completed
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Practice Section */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Targeted Learning Recommendations
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {summary.recommendations.map((rec, index) => {
                  const isNeedsPractice = rec.status === 'needs_practice'
                  const isMastered = rec.status === 'mastered'

                  return (
                    <div
                      key={index}
                      className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
                        isNeedsPractice
                          ? 'bg-amber-50 border-amber-200 text-amber-950'
                          : isMastered
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-indigo-50/60 border-indigo-100 text-indigo-950'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span>{rec.subjectName}</span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wide font-extrabold ${
                            isNeedsPractice
                              ? 'bg-amber-200 text-amber-900'
                              : isMastered
                              ? 'bg-emerald-200 text-emerald-900'
                              : 'bg-indigo-200 text-indigo-900'
                          }`}
                        >
                          {isNeedsPractice ? 'Needs Practice' : isMastered ? 'Mastered 🎉' : 'Recommended'}
                        </span>
                      </div>
                      <div className="font-extrabold text-slate-900 text-sm">{rec.topicTitle}</div>
                      <p className="text-[11px] opacity-90 leading-relaxed">{rec.reason}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
