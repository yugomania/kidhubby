import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CHILD_AVATARS } from '@/features/children/data/avatars'
import { getChildProfile } from '@/features/children/utils'
import { getChildProgressSummary } from '@/features/progress/utils'
import { ALL_SUBJECTS, LESSONS, TOPICS } from '@/features/curriculum/data/content'
import { AITutorModal } from '@/components/student/AITutorModal'

interface StudentDashboardProps {
  params: Promise<{ childId: string }>
}

export default async function StudentDashboardPage({ params }: StudentDashboardProps) {
  const { childId } = await params
  const child = await getChildProfile(childId)

  if (!child) {
    notFound()
  }

  const avatarObj = CHILD_AVATARS.find((a) => a.id === child.avatar) || CHILD_AVATARS[0]
  const isNigeria = child.country === 'NG'
  const childLevel = (child.class_level_id || child.class_level || '').trim()

  // 1. Fetch strictly isolated progress metrics per child_id (Bug 2 Fix)
  const progressSummary = await getChildProgressSummary(child.id, child.display_name)

  // 2. Resolve class-appropriate continue learning lesson for THIS child (Bug 1 Fix)
  const matchedTopic = TOPICS.find((t) => t.level_id.toLowerCase() === childLevel.toLowerCase()) || TOPICS[0]
  const continueLesson = LESSONS.find((l) => l.topic_id === matchedTopic.id) || LESSONS[0]

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans relative">
      {/* Student Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link
              href="/dashboard"
              className="p-2 text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-colors text-xs font-bold flex items-center space-x-1"
              title="Parent Dashboard"
            >
              <span>←</span>
              <span className="hidden sm:inline">Parent Hub</span>
            </Link>
            <div className="h-5 w-px bg-slate-200" />
            <div className="flex items-center space-x-2">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-xl border ${avatarObj.bgColor}`}
              >
                {avatarObj.emoji}
              </div>
              <div>
                <span className="font-extrabold text-slate-900 text-sm block leading-tight">
                  {child.display_name}&apos;s World
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  {childLevel} • {isNigeria ? '🇳🇬 Nigeria' : '🇬🇧 UK'}
                </span>
              </div>
            </div>
          </div>

          {/* Dynamic Isolated Gamification Stats per Child */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1.5 bg-amber-50 border border-amber-200 text-amber-900 px-3 py-1.5 rounded-2xl shadow-xs">
              <span className="text-lg">⭐</span>
              <span className="font-black text-sm">{progressSummary.totalStars}</span>
              <span className="text-[11px] text-amber-700 font-bold hidden sm:inline">Stars</span>
            </div>
            <div className="flex items-center space-x-1.5 bg-indigo-50 border border-indigo-200 text-indigo-900 px-3 py-1.5 rounded-2xl shadow-xs">
              <span className="text-lg">🏆</span>
              <span className="font-black text-sm">{progressSummary.badgesCount}</span>
              <span className="text-[11px] text-indigo-700 font-bold hidden sm:inline">Badges</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Student Hub Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Greeting Banner */}
        <div className="bg-gradient-to-r from-indigo-600 via-sky-500 to-teal-400 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl z-10">
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold tracking-wide uppercase">
              Ready to Learn Today?
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Hi, {child.display_name}! 👋
            </h1>
            <p className="text-sm text-sky-100 font-medium">
              Explore your subjects for <strong className="text-white">{childLevel}</strong> ({isNigeria ? 'NERDC' : 'UK DfE'}). Earn stars, complete lessons, and unlock new badges!
            </p>
          </div>
          <div className="z-10 shrink-0">
            <Link
              href={`/student/${child.id}/lesson/${continueLesson.id}`}
              className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 inline-flex items-center space-x-2"
            >
              <span>Continue Learning</span>
              <span>🚀</span>
            </Link>
          </div>
        </div>

        {/* Featured Continue Learning Card */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2">
              <span>▶️</span>
              <span>Continue Learning ({childLevel})</span>
            </h2>
            <span className="text-xs font-semibold text-slate-500">Class-aligned recommended lesson</span>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-3xl text-white shadow-md">
                🔢
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200">
                  {matchedTopic.title}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{continueLesson.title}</h3>
                <p className="text-xs text-slate-500">{continueLesson.summary}</p>
              </div>
            </div>

            <Link
              href={`/student/${child.id}/lesson/${continueLesson.id}`}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow transition-colors shrink-0 w-full sm:w-auto text-center"
            >
              Start Lesson →
            </Link>
          </div>
        </div>

        {/* Your Subjects Grid */}
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center space-x-2">
              <span>📖</span>
              <span>Your Subjects ({childLevel})</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select a subject to view topics and lessons tailored for {childLevel}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ALL_SUBJECTS.map((subject) => (
              <Link
                key={subject.id}
                href={`/student/${child.id}/subject/${subject.id}`}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1 flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${subject.color} flex items-center justify-center text-3xl text-white shadow-md group-hover:scale-105 transition-transform`}
                  >
                    {subject.icon}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {subject.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{subject.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                  <span>Explore Topics</span>
                  <span>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Dynamic Achievements & Badges for THIS Child */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-400 rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black flex items-center space-x-2">
              <span>🏆</span>
              <span>{child.display_name}&apos;s Badges</span>
            </h3>
            <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">
              {progressSummary.badgesCount} Earned
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {progressSummary.badges.length > 0 ? (
              progressSummary.badges.map((b) => (
                <div key={b.id} className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center space-x-3">
                  <span className="text-3xl">{b.icon}</span>
                  <div>
                    <div className="text-xs font-bold text-amber-100">{b.title}</div>
                    <div className="text-sm font-extrabold">{b.description}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center text-xs font-medium text-amber-100 py-4">
                No badges earned yet! Complete your first lesson or score 90%+ on a quiz to unlock badges! 🚀
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Interactive AI Tutor Component */}
      <AITutorModal
        childId={child.id}
        displayName={child.display_name}
        subjectId="maths"
        topicId={matchedTopic.id}
        lessonId={continueLesson.id}
        topicTitle={matchedTopic.title}
      />
    </div>
  )
}
