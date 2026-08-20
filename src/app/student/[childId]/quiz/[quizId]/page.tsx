import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { getChildProfile, assertAuthorizedForChild } from '@/features/children/utils'
import { getQuizById } from '@/features/curriculum/service'
import { QuizRunner } from '@/components/student/QuizRunner'

interface QuizPageProps {
  params: Promise<{ childId: string; quizId: string }>
}

export default async function QuizPage({ params }: QuizPageProps) {
  const { childId, quizId } = await params

  // 1. Authorization check
  try {
    await assertAuthorizedForChild(childId)
  } catch {
    redirect('/auth/child-select')
  }

  const quiz = getQuizById(quizId)
  if (!quiz) {
    notFound()
  }

  const child = await getChildProfile(childId)
  if (!child) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b-2 border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <Link
            href={`/student/${child.id}`}
            className="inline-flex items-center space-x-2 text-xs font-black text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors border border-indigo-100"
          >
            <span>← Exit Challenge</span>
          </Link>
          <span className="text-xs font-extrabold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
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

