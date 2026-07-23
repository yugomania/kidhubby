import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getChildProfile } from '@/features/children/utils'
import { TOPICS, LESSONS, ALL_SUBJECTS } from '@/features/curriculum/data/content'

interface TopicPageProps {
  params: Promise<{ childId: string; topicId: string }>
}

export default async function TopicDetailPage({ params }: TopicPageProps) {
  const { childId, topicId } = await params

  const topic = TOPICS.find((t) => t.id === topicId)
  if (!topic) {
    notFound()
  }

  const subject = ALL_SUBJECTS.find((s) => s.id === topic.subject_id)
  const topicLessons = LESSONS.filter((l) => l.topic_id === topicId)
  const child = await getChildProfile(childId)

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Header Navigation */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href={`/student/${child.id}/subject/${topic.subject_id}`}
            className="inline-flex items-center space-x-2 text-xs font-bold text-indigo-600 hover:text-indigo-700"
          >
            <span>← Back to {subject?.name || 'Subject'}</span>
          </Link>
          <span className="text-xs font-semibold text-slate-500">
            Topic #{topic.display_order} • {child.display_name}
          </span>
        </div>
      </header>

      {/* Main Topic Lessons Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold border border-indigo-100">
            {subject?.name} Topic
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{topic.title}</h1>
          <p className="text-sm text-slate-600 leading-relaxed">{topic.description}</p>
        </div>

        {/* Lessons List */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900">Lessons in this Topic</h2>

          <div className="space-y-4">
            {topicLessons.map((lesson, idx) => (
              <div
                key={lesson.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 font-black text-lg flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{lesson.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{lesson.summary}</p>
                  </div>
                </div>

                <Link
                  href={`/student/${child.id}/lesson/${lesson.id}`}
                  className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-bold text-xs rounded-xl shadow transition-all shrink-0 w-full sm:w-auto text-center"
                >
                  Open Lesson 📖
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
