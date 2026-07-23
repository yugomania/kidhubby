import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'

export interface SubjectProgressInfo {
  subjectId: string
  subjectName: string
  icon: string
  completedLessons: number
  totalLessons: number
  percentage: number
}

export interface PracticeRecommendation {
  subjectName: string
  topicTitle: string
  reason: string
  status: 'needs_practice' | 'mastered' | 'recommended'
}

export interface AchievementBadge {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt?: string
}

export interface ChildProgressSummary {
  childId: string
  displayName: string
  totalStars: number
  xp: number
  badgesCount: number
  badges: AchievementBadge[]
  totalCompletedLessons: number
  overallPercentage: number
  subjectProgress: SubjectProgressInfo[]
  recommendations: PracticeRecommendation[]
}

export async function getChildProgressSummary(childId: string, displayName: string): Promise<ChildProgressSummary> {
  const supabase = await createClient()

  // 1. Fetch completed lessons for ONLY this specific child_id
  const { data: dbProgress } = await supabase
    .from('child_progress')
    .select('*')
    .eq('child_id', childId)

  // 2. Fetch quiz attempts for ONLY this specific child_id
  const { data: dbQuizAttempts } = await supabase
    .from('quiz_attempts')
    .select('*')
    .eq('child_id', childId)
    .order('created_at', { ascending: false })

  // 3. Fallback to isolated demo progress cookie per childId if Supabase is in local demo mode
  const cookieStore = await cookies()
  const demoProgressCookie = cookieStore.get(`sb-demo-progress-${childId}`)?.value

  let completedLessonIds: string[] = dbProgress?.map((p) => p.lesson_id) || []
  let quizAttempts = dbQuizAttempts || []

  if (demoProgressCookie) {
    try {
      const parsed = JSON.parse(demoProgressCookie)
      if (parsed.completedLessonIds) {
        completedLessonIds = Array.from(new Set([...completedLessonIds, ...parsed.completedLessonIds]))
      }
      if (parsed.quizAttempts) {
        quizAttempts = [...quizAttempts, ...parsed.quizAttempts]
      }
    } catch {
      // Ignore parse error
    }
  }

  // Calculate stars strictly earned by THIS child
  // Lesson completion = 10 stars each; Passed Quiz = 20 stars each
  const lessonStars = (dbProgress?.reduce((acc, p) => acc + (p.stars_earned || 10), 0) || 0) +
    (completedLessonIds.length > (dbProgress?.length || 0) ? (completedLessonIds.length - (dbProgress?.length || 0)) * 10 : 0)

  const quizStars = quizAttempts.reduce((acc, q) => acc + (q.stars_awarded || (q.passed ? 20 : 5)), 0)
  const totalStars = lessonStars + quizStars

  // XP is 1.5x of stars
  const xp = totalStars * 15

  // Dynamic Badges Unlocked strictly per student
  const badges: AchievementBadge[] = []
  if (completedLessonIds.length >= 1) {
    badges.push({
      id: 'badge-first-step',
      title: 'First Step Learner',
      description: 'Completed your 1st lesson!',
      icon: '🌟',
    })
  }
  if (quizAttempts.some((q) => q.percentage >= 90)) {
    badges.push({
      id: 'badge-quiz-master',
      title: 'Quiz Champion',
      description: 'Scored 90%+ on a Quiz!',
      icon: '🎯',
    })
  }
  if (completedLessonIds.length >= 3) {
    badges.push({
      id: 'badge-scholar',
      title: 'Knowledge Scholar',
      description: 'Completed 3 or more lessons!',
      icon: '🏆',
    })
  }

  // Subject Progress Calculations for THIS child
  const mathCompleted = completedLessonIds.filter((id) => id.includes('maths') || id.includes('place-value') || id.includes('thousands') || id.includes('counting')).length
  const englishCompleted = completedLessonIds.filter((id) => id.includes('english') || id.includes('phonics') || id.includes('grammar')).length
  const scienceCompleted = completedLessonIds.filter((id) => id.includes('science') || id.includes('living') || id.includes('digital')).length
  const socialCompleted = completedLessonIds.filter((id) => id.includes('social') || id.includes('civic')).length

  const subjectProgress: SubjectProgressInfo[] = [
    {
      subjectId: 'maths',
      subjectName: 'Mathematics',
      icon: '🔢',
      completedLessons: mathCompleted,
      totalLessons: 3,
      percentage: Math.min(100, Math.round((mathCompleted / 3) * 100)),
    },
    {
      subjectId: 'english',
      subjectName: 'English Studies',
      icon: '📚',
      completedLessons: englishCompleted,
      totalLessons: 3,
      percentage: Math.min(100, Math.round((englishCompleted / 3) * 100)),
    },
    {
      subjectId: 'science',
      subjectName: 'Basic Science & Tech',
      icon: '🧪',
      completedLessons: scienceCompleted,
      totalLessons: 2,
      percentage: Math.min(100, Math.round((scienceCompleted / 2) * 100)),
    },
    {
      subjectId: 'social',
      subjectName: 'Social Studies & Civic',
      icon: '🌍',
      completedLessons: socialCompleted,
      totalLessons: 2,
      percentage: Math.min(100, Math.round((socialCompleted / 2) * 100)),
    },
  ]

  const overallPercentage = Math.round(
    subjectProgress.reduce((acc, s) => acc + s.percentage, 0) / subjectProgress.length
  )

  // Smart Practice Recommendations based strictly on THIS child's recent score
  const recommendations: PracticeRecommendation[] = []
  const latestQuiz = quizAttempts[0]

  if (latestQuiz && latestQuiz.percentage < 70) {
    recommendations.push({
      subjectName: 'Mathematics',
      topicTitle: 'Counting & Place Value Practice',
      reason: `Latest Quiz Score was ${latestQuiz.percentage}%. Retaking practice will reinforce foundational concepts.`,
      status: 'needs_practice',
    })
  } else if (latestQuiz) {
    recommendations.push({
      subjectName: 'Mathematics',
      topicTitle: 'Advanced Problem Solving',
      reason: `Great performance (${latestQuiz.percentage}%)! Ready for higher difficulty challenges.`,
      status: 'mastered',
    })
  } else {
    recommendations.push({
      subjectName: 'Mathematics',
      topicTitle: 'Core Place Value',
      reason: 'Recommended starting topic: Explore numbers, place value, and counting.',
      status: 'recommended',
    })
  }

  recommendations.push({
    subjectName: 'English Studies',
    topicTitle: 'Phonics & Reading Comprehension',
    reason: 'Recommended next topic: Practice vowel sounds and sentence structure.',
    status: 'recommended',
  })

  return {
    childId,
    displayName,
    totalStars,
    xp,
    badgesCount: badges.length,
    badges,
    totalCompletedLessons: completedLessonIds.length,
    overallPercentage,
    subjectProgress,
    recommendations,
  }
}
