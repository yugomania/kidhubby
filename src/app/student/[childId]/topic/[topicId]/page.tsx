import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { getChildProfile, assertAuthorizedForChild } from '@/features/children/utils'
import {
  getTopicById,
  getSubjectById,
  getLessonsForTopic,
} from '@/features/curriculum/service'

interface TopicPageProps {
  params: Promise<{ childId: string; topicId: string }>
}

export default async function TopicDetailPage({ params }: TopicPageProps) {
  const { childId, topicId } = await params

  // 1. Authorization check
  try {
    await assertAuthorizedForChild(childId)
  } catch {
    redirect('/auth/child-select')
  }

  const topic = getTopicById(topicId)
  if (!topic) {
    notFound()
  }

  const subject = getSubjectById(topic.subjectId)
  const topicLessons = getLessonsForTopic(topicId)
  const child = await getChildProfile(childId)
  if (!child) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Header Navigation */}
      <header className="bg-white border-b-2 border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <Link
            href={`/student/${child.id}/subject/${topic.subjectId}`}
            className="inline-flex items-center space-x-2 text-xs font-black text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors border border-indigo-100"
          >
            <span>← Back to {subject?.name || 'Subject'}</span>
          </Link>
          <span className="text-xs font-extrabold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
            Topic #{topic.displayOrder} • {child.display_name} ({topic.levelId})
          </span>
        </div>
      </header>

      {/* Main Topic Lessons Quest Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-indigo-100 shadow-md space-y-4">
          <div className="flex items-center space-x-2">
            <span className="px-3.5 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-black border border-indigo-100">
              {subject?.name} Adventure
            </span>
            <span className="text-xs font-bold text-slate-400">• Term {topic.term || 1}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">{topic.title}</h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
            {topic.description}
          </p>

          {topic.learningObjectives && topic.learningObjectives.length > 0 && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-700 block">
                🎯 Key Learning Goals:
              </span>
              <ul className="text-xs sm:text-sm text-slate-600 font-medium space-y-1 list-disc list-inside">
                {topic.learningObjectives.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Lessons Quest Path */}
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center space-x-2">
            <span>🗺️</span>
            <span>Lessons in this Quest</span>
          </h2>

          <div className="space-y-4">
            {topicLessons.map((lesson, idx) => (
              <div
                key={lesson.id}
                className="bg-white p-6 rounded-3xl border-2 border-slate-200 hover:border-indigo-500 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-700 font-black text-xl flex items-center justify-center shrink-0 shadow-inner">
                    {idx + 1}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-black text-slate-900">{lesson.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">{lesson.summary}</p>
                    <div className="flex items-center space-x-3 text-xs font-bold text-slate-400 pt-1">
                      <span>⏱️ {lesson.durationMinutes || 10} mins</span>
                      <span>⭐ +10 Stars</span>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/student/${child.id}/lesson/${lesson.id}`}
                  className="px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-black text-xs sm:text-sm rounded-2xl shadow transition-all shrink-0 w-full sm:w-auto text-center"
                >
                  Start Lesson 📖
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

