import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { getChildProfile, assertAuthorizedForChild } from '@/features/children/utils'
import {
  getSubjectById,
  getTopicsForStudent,
  getCurriculumPathway,
} from '@/features/curriculum/service'

interface SubjectPageProps {
  params: Promise<{ childId: string; subjectId: string }>
}

export default async function SubjectBrowsingPage({ params }: SubjectPageProps) {
  const { childId, subjectId } = await params

  // 1. Authorization check
  try {
    await assertAuthorizedForChild(childId)
  } catch {
    redirect('/auth/child-select')
  }

  const subject = getSubjectById(subjectId)
  if (!subject) {
    notFound()
  }

  const child = await getChildProfile(childId)
  if (!child) {
    notFound()
  }

  const childLevel = child.classLevelId || child.class_level_id || child.classLevel || child.class_level || (child.country === 'NG' ? 'Primary 2' : 'Year 1')
  const pathway = getCurriculumPathway(child.country)

  // 2. Filter topics strictly matching the child's country and assigned class level
  const subjectTopics = getTopicsForStudent(child.country, childLevel, subjectId)

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b-2 border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <Link
            href={`/student/${child.id}`}
            className="inline-flex items-center space-x-2 text-xs font-black text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors border border-indigo-100"
          >
            <span>← Back to {child.display_name}&apos;s World</span>
          </Link>
          <div className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
            {pathway.flag} {childLevel} • {pathway.name}
          </div>
        </div>
      </header>

      {/* Hero Header for Subject / Learning World */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className={`bg-gradient-to-r ${subject.color} rounded-3xl p-6 sm:p-10 text-white shadow-xl space-y-3 relative overflow-hidden`}>
          <div className="text-6xl animate-bounce">{subject.icon}</div>
          <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full inline-block">
            {subject.worldTheme?.worldName || subject.name}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">{subject.name} — {childLevel}</h1>
          <p className="text-sm sm:text-base opacity-95 max-w-2xl font-medium">{subject.description}</p>
        </div>

        {/* Topics List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center space-x-2">
                <span>📚</span>
                <span>Curriculum Topics ({childLevel})</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                Official syllabus topics tailored for {child.display_name} in {childLevel}
              </p>
            </div>
            <span className="text-xs font-black text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100">
              {subjectTopics.length} Topics
            </span>
          </div>

          {subjectTopics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjectTopics.map((topic) => (
                <Link
                  key={topic.id}
                  href={`/student/${child.id}/topic/${topic.id}`}
                  className="bg-white p-6 sm:p-7 rounded-3xl border-2 border-slate-200 hover:border-indigo-500 shadow-sm hover:shadow-xl transition-all transform hover:-translate-y-1 space-y-5 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                        {topic.levelId} • Topic #{topic.displayOrder}
                      </span>
                      <span className="text-xs text-slate-500 font-bold">
                        {topic.lessonsCount || 1} Lesson(s)
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                      {topic.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-black text-indigo-600 group-hover:translate-x-1 transition-transform">
                    <span>Start Lessons</span>
                    <span>→</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-slate-200 text-center space-y-3">
              <span className="text-4xl">🌟</span>
              <h3 className="text-lg font-black text-slate-900">Exciting Topics Coming Soon!</h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto font-medium">
                We are actively polishing lessons for {subject.name} in {childLevel}. Check back soon or explore our other core worlds!
              </p>
              <Link
                href={`/student/${child.id}`}
                className="inline-block px-6 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl shadow mt-2"
              >
                Explore Other Subjects 🚀
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

