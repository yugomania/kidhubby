'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function completeLessonAction(childId: string, lessonId: string, starsEarned = 10) {
  const supabase = await createClient()

  // Attempt database save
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

  revalidatePath(`/student/${childId}`)
  return { success: true, stars: starsEarned }
}

export async function submitQuizAttemptAction(
  childId: string,
  quizId: string,
  score: number,
  totalQuestions: number
) {
  const percentage = Math.round((score / totalQuestions) * 100)
  const passed = percentage >= 70
  const starsAwarded = passed ? 20 + score * 5 : 5

  const supabase = await createClient()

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

  revalidatePath(`/student/${childId}`)
  return { success: true, percentage, passed, starsAwarded }
}
