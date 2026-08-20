import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { CHILD_AVATARS } from '@/features/children/data/avatars'
import { getChildProfile, assertAuthorizedForChild } from '@/features/children/utils'
import { getChildProgressSummary } from '@/features/progress/utils'
import {
  getSubjectsForStudent,
  getRecommendedLessonForStudent,
  getCurriculumPathway,
} from '@/features/curriculum/service'
import { AITutorModal } from '@/components/student/AITutorModal'

interface StudentDashboardProps {
  params: Promise<{ childId: string }>
}

export default async function StudentDashboardPage({ params }: StudentDashboardProps) {
  const { childId } = await params

  // 1. Strict Server Authorization Check
  try {
    await assertAuthorizedForChild(childId)
  } catch {
    redirect('/auth/child-select')
  }

  const child = await getChildProfile(childId)
  if (!child) {
    notFound()
  }

  const avatarObj = CHILD_AVATARS.find((a) => a.id === child.avatar) || CHILD_AVATARS[0]
  const isNigeria = child.country === 'NG'
  const childLevel = child.classLevelId || child.class_level_id || child.classLevel || child.class_level || (isNigeria ? 'Primary 2' : 'Year 1')
  const pathway = getCurriculumPathway(child.country)

  // 2. Fetch strictly isolated dynamic progress metrics & missions
  const progressSummary = await getChildProgressSummary(
    child.id,
    child.display_name,
    child.country,
    childLevel,
    child.avatar
  )

  // 3. Resolve class-appropriate next recommended lesson strictly for THIS child
  const { lesson: continueLesson, topic: matchedTopic } = getRecommendedLessonForStudent(
    child,
    []
  )

  // 4. Resolve subjects tailored to this student's country
  const subjects = getSubjectsForStudent(child.country)

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans relative selection:bg-indigo-200">
      {/* Student Top Sticky Navigation Bar */}
      <header className="bg-white/95 backdrop-blur-md border-b-2 border-indigo-100 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <Link
              href="/dashboard"
              className="p-2.5 text-slate-600 hover:text-indigo-600 rounded-2xl hover:bg-indigo-50 transition-all text-xs font-black flex items-center space-x-1.5 border border-slate-200"
              title="Parent Dashboard"
            >
              <span className="text-base">🏡</span>
              <span className="hidden sm:inline">Parent Hub</span>
            </Link>

            <div className="h-6 w-px bg-slate-200" />

            <div className="flex items-center space-x-2.5">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl border-2 shadow-inner ${avatarObj.bgColor}`}
              >
                {avatarObj.emoji}
              </div>
              <div>
                <span className="font-black text-slate-900 text-sm sm:text-base block leading-tight">
                  {child.display_name}&apos;s World
                </span>
                <span className="text-xs font-extrabold text-indigo-600 flex items-center space-x-1">
                  <span>{pathway.flag}</span>
                  <span>{childLevel}</span>
                  <span className="text-slate-400 font-normal">• {pathway.name}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Gamification Stats: Stars, Streaks, Rank */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="flex items-center space-x-1.5 bg-amber-50 border-2 border-amber-200 text-amber-950 px-3.5 py-1.5 rounded-2xl shadow-xs">
              <span className="text-xl">⭐</span>
              <span className="font-black text-sm sm:text-base">{progressSummary.totalStars}</span>
              <span className="text-[11px] text-amber-800 font-extrabold hidden sm:inline">Stars</span>
            </div>

            <div className="flex items-center space-x-1.5 bg-orange-50 border-2 border-orange-200 text-orange-950 px-3.5 py-1.5 rounded-2xl shadow-xs">
              <span className="text-xl">🔥</span>
              <span className="font-black text-sm sm:text-base">{progressSummary.streakDays}</span>
              <span className="text-[11px] text-orange-800 font-extrabold hidden sm:inline">Days</span>
            </div>

            <div className="hidden md:flex items-center space-x-1.5 bg-indigo-50 border-2 border-indigo-200 text-indigo-950 px-3.5 py-1.5 rounded-2xl shadow-xs">
              <span className="text-xl">🏆</span>
              <span className="font-black text-sm">{progressSummary.rankTitle}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Student Hub Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Adventure Banner */}
        <div className="bg-gradient-to-r from-indigo-600 via-sky-500 to-teal-400 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl z-10">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-black tracking-wide uppercase">
              <span>🚀</span>
              <span>Ready for Today&apos;s Adventure?</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
              Hi, {child.display_name}! 👋
            </h1>
            <p className="text-sm sm:text-base text-sky-100 font-medium leading-relaxed">
              Explore your learning subjects for <strong className="text-white underline decoration-amber-400 decoration-2">{childLevel}</strong> ({pathway.frameworkSource}). Solve challenges, earn shiny stars, and level up!
            </p>
          </div>

          <div className="z-10 shrink-0 w-full md:w-auto">
            <Link
              href={`/student/${child.id}/lesson/${continueLesson.id}`}
              className="w-full md:w-auto px-8 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm sm:text-base rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 inline-flex items-center justify-center space-x-2"
            >
              <span>Continue Quest</span>
              <span className="text-xl">🚀</span>
            </Link>
          </div>
        </div>

        {/* Daily Learning Missions */}
        <div className="bg-white rounded-3xl border-2 border-indigo-100 p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🎯</span>
              <h2 className="text-xl font-black text-slate-900">Today&apos;s Learning Missions</h2>
            </div>
            <span className="text-xs font-extrabold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              Bonus Star Rewards
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {progressSummary.dailyMissions?.map((mission) => (
              <div
                key={mission.id}
                className={`p-4.5 rounded-2xl border-2 transition-all flex items-start space-x-3.5 ${
                  mission.isCompleted
                    ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <span className="text-3xl shrink-0">{mission.icon}</span>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm text-slate-900">{mission.title}</h3>
                    <span className="text-xs font-black text-amber-600 bg-amber-100 px-2 py-0.5 rounded-md">
                      +{mission.starsReward} ⭐
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">{mission.description}</p>
                  <div className="pt-1 flex items-center justify-between text-[11px] font-bold">
                    <span className={mission.isCompleted ? 'text-emerald-700' : 'text-slate-500'}>
                      {mission.isCompleted ? '✅ Mission Completed!' : `Progress: ${mission.progress}/${mission.target}`}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Continue Learning Featured Card */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900 flex items-center space-x-2">
              <span className="text-2xl">⚡</span>
              <span>Next Recommended Adventure ({childLevel})</span>
            </h2>
            <span className="text-xs font-bold text-slate-500 hidden sm:inline">
              Class-aligned curriculum lesson
            </span>
          </div>

          <div className="bg-white rounded-3xl border-2 border-indigo-100 p-6 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-3xl text-white shadow-md shrink-0">
                🔢
              </div>
              <div className="space-y-1">
                <span className="text-xs font-black uppercase text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 inline-block">
                  {matchedTopic.title}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">{continueLesson.title}</h3>
                <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-xl">
                  {continueLesson.summary}
                </p>
              </div>
            </div>

            <Link
              href={`/student/${child.id}/lesson/${continueLesson.id}`}
              className="px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-black text-sm rounded-2xl shadow-md transition-all shrink-0 w-full sm:w-auto text-center"
            >
              Start Lesson 📖
            </Link>
          </div>
        </div>

        {/* Learning Worlds / Subjects Grid */}
        <div className="space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center space-x-2">
              <span className="text-2xl">🗺️</span>
              <span>Explore Learning Worlds ({childLevel})</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
              Select a world to discover topics, interactive stories, and quizzes tailored for {childLevel} ({pathway.countryName})
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((subject) => (
              <Link
                key={subject.id}
                href={`/student/${child.id}/subject/${subject.id}`}
                className="bg-white rounded-3xl border-2 border-slate-200 hover:border-indigo-500 p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all transform hover:-translate-y-1 flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-3.5">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${subject.color} flex items-center justify-center text-3xl text-white shadow-md group-hover:scale-105 transition-transform`}
                  >
                    {subject.icon}
                  </div>
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md">
                      {subject.worldTheme?.worldName || subject.name}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors mt-1">
                      {subject.name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {subject.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-black text-indigo-600 group-hover:translate-x-1 transition-transform">
                  <span>Enter World</span>
                  <span>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Dynamic Achievements Showcase */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black flex items-center space-x-2">
              <span className="text-2xl">🏆</span>
              <span>{child.display_name}&apos;s Trophy Room</span>
            </h3>
            <span className="text-xs font-black bg-white/25 backdrop-blur-md px-3.5 py-1 rounded-full">
              {progressSummary.badgesCount} of {progressSummary.badges.length} Badges Unlocked
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {progressSummary.badges.map((b) => (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border transition-all flex items-center space-x-3 ${
                  b.isUnlocked
                    ? 'bg-white/20 backdrop-blur-md border-white/30 text-white shadow-md'
                    : 'bg-black/15 border-white/10 opacity-60 text-amber-100'
                }`}
              >
                <span className="text-3xl shrink-0">{b.icon}</span>
                <div>
                  <div className="text-xs font-extrabold leading-tight">{b.title}</div>
                  <div className="text-[11px] opacity-90">{b.description}</div>
                  <div className="text-[10px] font-black uppercase mt-0.5">
                    {b.isUnlocked ? '✅ Unlocked' : '🔒 Locked'}
                  </div>
                </div>
              </div>
            ))}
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

