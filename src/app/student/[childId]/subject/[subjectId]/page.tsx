import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getChildProfile } from '@/features/children/utils'
import { ALL_SUBJECTS, TOPICS } from '@/features/curriculum/data/content'

interface SubjectPageProps {
  params: Promise<{ childId: string; subjectId: string }>
}

export default async function SubjectBrowsingPage({ params }: SubjectPageProps) {
  const { childId, subjectId } = await params

  const subject = ALL_SUBJECTS.find((s) => s.id === subjectId)
  if (!subject) {
    notFound()
  }

  const child = await getChildProfile(childId)
  const childLevel = (child.class_level_id || child.class_level || '').trim()

  // Filter topics for this subject matching the child's assigned class level
  let subjectTopics = TOPICS.filter(
    (t) => t.subject_id === subjectId && t.level_id.toLowerCase() === childLevel.toLowerCase()
  )

  // Fallback to all topics for the subject if class-level specific topics are not yet added
  if (subjectTopics.length === 0) {
    subjectTopics = TOPICS.filter((t) => t.subject_id === subjectId)
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href={`/student/${child.id}`}
            className="inline-flex items-center space-x-2 text-xs font-bold text-indigo-600 hover:text-indigo-700"
          >
            <span>← Back to {child.display_name}&apos;s Dashboard</span>
          </Link>
          <div className="text-xs font-semibold text-slate-500">
            {child.class_level_id || child.class_level} Curriculum ({child.country === 'NG' ? 'Nigeria' : 'UK'})
          </div>
        </div>
      </header>

      {/* Hero Header for Subject */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className={`bg-gradient-to-r ${subject.color} rounded-3xl p-6 sm:p-10 text-white shadow-lg space-y-3`}>
          <div className="text-5xl">{subject.icon}</div>
          <h1 className="text-3xl font-extrabold">{subject.name} — {child.class_level_id || child.class_level}</h1>
          <p className="text-sm opacity-90 max-w-2xl">{subject.description}</p>
        </div>

        {/* Topics List */}
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Learning Topics ({child.class_level_id || child.class_level})
            </h2>
            <p className="text-xs text-slate-500">Select a topic aligned with {child.display_name}&apos;s grade level</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjectTopics.map((topic) => (
              <Link
                key={topic.id}
                href={`/student/${child.id}/topic/${topic.id}`}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                      {topic.level_id} • Topic #{topic.display_order}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {topic.lessonsCount || 2} Lessons
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-slate-500">{topic.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                  <span>Start Lessons</span>
                  <span>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
