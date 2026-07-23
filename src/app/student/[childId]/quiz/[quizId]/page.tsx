import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getChildProfile } from '@/features/children/utils'
import { QUIZZES } from '@/features/curriculum/data/content'
import { QuizRunner } from '@/components/student/QuizRunner'

interface QuizPageProps {
  params: Promise<{ childId: string; quizId: string }>
}

export default async function QuizPage({ params }: QuizPageProps) {
  const { childId, quizId } = await params

  const quiz = QUIZZES.find((q) => q.id === quizId)
  if (!quiz) {
    notFound()
  }

  const child = await getChildProfile(childId)

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href={`/student/${child.id}`}
            className="inline-flex items-center space-x-2 text-xs font-bold text-indigo-600 hover:text-indigo-700"
          >
            <span>← Exit Quiz</span>
          </Link>
          <span className="text-xs font-semibold text-slate-500">
            Quiz Challenge for {child.display_name}
          </span>
        </div>
      </header>

      {/* Main Quiz Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <QuizRunner quiz={quiz} child={child} />
      </main>
    </div>
  )
}
