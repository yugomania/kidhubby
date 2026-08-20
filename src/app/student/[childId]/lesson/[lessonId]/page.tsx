import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { getChildProfile, assertAuthorizedForChild } from '@/features/children/utils'
import { getLessonById, getTopicById, getSubjectById } from '@/features/curriculum/service'
import { LessonReader } from '@/components/student/LessonReader'
import { AITutorModal } from '@/components/student/AITutorModal'

interface LessonPageProps {
  params: Promise<{ childId: string; lessonId: string }>
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { childId, lessonId } = await params

  // 1. Authorization check
  try {
    await assertAuthorizedForChild(childId)
  } catch {
    redirect('/auth/child-select')
  }

  const lesson = getLessonById(lessonId)
  if (!lesson) {
    notFound()
  }

  const topic = getTopicById(lesson.topicId || lesson.topic_id || '')
  const subject = topic ? getSubjectById(topic.subjectId) : undefined
  const child = await getChildProfile(childId)
  if (!child) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navigation Header */}
      <header className="bg-white border-b-2 border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <Link
            href={`/student/${child.id}/topic/${topic?.id || ''}`}
            className="inline-flex items-center space-x-2 text-xs font-black text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors border border-indigo-100"
          >
            <span>← Back to {topic?.title || 'Topic'}</span>
          </Link>
          <span className="text-xs font-extrabold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
            {subject?.name} • {topic?.title}
          </span>
        </div>
      </header>

      {/* Main Interactive Lesson Reader Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <LessonReader lesson={lesson} child={child} />
      </main>

      {/* AI Tutor Floating Modal */}
      <AITutorModal
        childId={child.id}
        displayName={child.display_name}
        subjectId={subject?.id || 'maths'}
        topicId={topic?.id || ''}
        lessonId={lesson.id}
        topicTitle={topic?.title || lesson.title}
      />
    </div>
  )
}
