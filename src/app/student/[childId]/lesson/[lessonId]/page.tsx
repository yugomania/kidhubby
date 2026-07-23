import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getChildProfile } from '@/features/children/utils'
import { LESSONS, TOPICS } from '@/features/curriculum/data/content'
import { LessonReader } from '@/components/student/LessonReader'
import { AITutorModal } from '@/components/student/AITutorModal'

interface LessonPageProps {
  params: Promise<{ childId: string; lessonId: string }>
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { childId, lessonId } = await params

  const lesson = LESSONS.find((l) => l.id === lessonId)
  if (!lesson) {
    notFound()
  }

  const topic = TOPICS.find((t) => t.id === lesson.topic_id)
  const child = await getChildProfile(childId)

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans relative">
      {/* Navigation Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href={topic ? `/student/${child.id}/topic/${topic.id}` : `/student/${child.id}`}
            className="inline-flex items-center space-x-2 text-xs font-bold text-indigo-600 hover:text-indigo-700"
          >
            <span>← Back to {topic?.title || 'Lessons'}</span>
          </Link>
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
            Learning Reader for {child.display_name} ({child.class_level_id || child.class_level})
          </span>
        </div>
      </header>

      {/* Main Lesson Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <LessonReader lesson={lesson} child={child} />
      </main>

      {/* Interactive AI Tutor Component */}
      <AITutorModal
        childId={child.id}
        displayName={child.display_name}
        subjectId={topic?.subject_id || 'maths'}
        topicId={topic?.id || 'maths-numbers-p2'}
        lessonId={lesson.id}
        topicTitle={lesson.title}
      />
    </div>
  )
}
