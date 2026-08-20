'use server'

import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { assertAuthorizedForChild } from '@/features/children/utils'

export async function completeLessonAction(childId: string, lessonId: string, starsEarned = 10) {
  // 1. Verify authorization server-side
  await assertAuthorizedForChild(childId)

  const supabase = await createClient()

  // 2. Attempt database save
  try {
    const { error } = await supabase.from('child_progress').upsert({
      child_id: childId,
      lesson_id: lessonId,
      status: 'completed',
      stars_earned: starsEarned,
      completed_at: new Date().toISOString(),
    })

    if (error) {
      console.warn('Supabase Progress Insert note:', error.message)
    }
  } catch {
    // Database connection error, proceed to cookie fallback
  }

  // 3. Update isolated demo cookie for this specific child
  const cookieStore = await cookies()
  const cookieName = `sb-demo-progress-${childId}`
  const existingCookie = cookieStore.get(cookieName)?.value

  let completedLessonIds: string[] = [lessonId]
  let quizAttempts: unknown[] = []

  if (existingCookie) {
    try {
      const parsed = JSON.parse(existingCookie)
      if (parsed.completedLessonIds) {
        completedLessonIds = Array.from(new Set([...parsed.completedLessonIds, lessonId]))
      }
      if (parsed.quizAttempts) {
        quizAttempts = parsed.quizAttempts
      }
    } catch {
      // Ignore
    }
  }

  cookieStore.set(
    cookieName,
    JSON.stringify({ completedLessonIds, quizAttempts }),
    {
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    }
  )

  revalidatePath(`/student/${childId}`)
  revalidatePath('/dashboard')
  return { success: true, stars: starsEarned }
}

export async function submitQuizAttemptAction(
  childId: string,
  quizId: string,
  score: number,
  totalQuestions: number
) {
  // 1. Verify authorization server-side
  await assertAuthorizedForChild(childId)

  const percentage = Math.round((score / totalQuestions) * 100)
  const passed = percentage >= 70
  const starsAwarded = passed ? 20 + score * 5 : 5

  const supabase = await createClient()

  // 2. Attempt database save
  try {
    const { error } = await supabase.from('quiz_attempts').insert({
      child_id: childId,
      quiz_id: quizId,
      score,
      total_questions: totalQuestions,
      percentage,
      passed,
      stars_awarded: starsAwarded,
    })

    if (error) {
      console.warn('Supabase Quiz Attempt Insert note:', error.message)
    }
  } catch {
    // Database connection error, proceed to cookie fallback
  }

  // 3. Update isolated demo cookie for this specific child
  const cookieStore = await cookies()
  const cookieName = `sb-demo-progress-${childId}`
  const existingCookie = cookieStore.get(cookieName)?.value

  let completedLessonIds: string[] = []
  let quizAttempts: unknown[] = []

  const newAttempt = {
    id: `quiz-attempt-${Date.now()}`,
    child_id: childId,
    childId,
    quiz_id: quizId,
    quizId,
    score,
    total_questions: totalQuestions,
    totalQuestions,
    percentage,
    passed,
    stars_awarded: starsAwarded,
    starsAwarded,
    created_at: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  }

  if (existingCookie) {
    try {
      const parsed = JSON.parse(existingCookie)
      if (parsed.completedLessonIds) {
        completedLessonIds = parsed.completedLessonIds
      }
      if (parsed.quizAttempts) {
        quizAttempts = [newAttempt, ...parsed.quizAttempts]
      } else {
        quizAttempts = [newAttempt]
      }
    } catch {
      quizAttempts = [newAttempt]
    }
  } else {
    quizAttempts = [newAttempt]
  }

  cookieStore.set(
    cookieName,
    JSON.stringify({ completedLessonIds, quizAttempts }),
    {
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    }
  )

  revalidatePath(`/student/${childId}`)
  revalidatePath('/dashboard')
  return { success: true, percentage, passed, starsAwarded }
}

