import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import {
  ChildProgressSummary,
  SubjectProgressInfo,
  PracticeRecommendation,
  AchievementBadge,
  DailyMission,
  QuizAttempt,
  CountryCode,
} from '@/types'

export type {
  ChildProgressSummary,
  SubjectProgressInfo,
  PracticeRecommendation,
  AchievementBadge,
  DailyMission,
  QuizAttempt,
}

import {
  getSubjectsForStudent,
  getTopicsForStudent,
  getLessonsForTopic,
} from '@/features/curriculum/service'

export function getRankTitle(xp: number): string {
  if (xp >= 1500) return '👑 Diamond Master'
  if (xp >= 800) return '🏆 Silver Hero'
  if (xp >= 400) return '🌟 Bronze Scholar'
  if (xp >= 150) return '🚀 Knowledge Adventurer'
  return '🌱 Star Explorer'
}

export async function getChildProgressSummary(
  childId: string,
  displayName: string,
  country: CountryCode = 'NG',
  classLevel: string = 'Primary 2',
  avatar: string = 'avatar_star'
): Promise<ChildProgressSummary> {
  const supabase = await createClient()

  // 1. Fetch completed lessons for ONLY this specific child_id
  let dbProgress: Array<{ lesson_id: string; stars_earned?: number }> = []
  try {
    const { data } = await supabase
      .from('child_progress')
      .select('*')
      .eq('child_id', childId)
    if (data) dbProgress = data
  } catch {
    // Database fallback
  }

  // 2. Fetch quiz attempts for ONLY this specific child_id
  let dbQuizAttempts: QuizAttempt[] = []
  try {
    const { data } = await supabase
      .from('quiz_attempts')
      .select('*')
      .eq('child_id', childId)
      .order('created_at', { ascending: false })
    if (data) {
      dbQuizAttempts = data.map((q) => ({
        id: q.id,
        childId: q.child_id,
        quizId: q.quiz_id,
        score: q.score,
        totalQuestions: q.total_questions,
        percentage: q.percentage,
        passed: q.passed,
        starsAwarded: q.stars_awarded,
        createdAt: q.created_at,
      }))
    }
  } catch {
    // Database fallback
  }

  // 3. Demo Cookie Storage per childId
  const cookieStore = await cookies()
  const demoProgressCookie = cookieStore.get(`sb-demo-progress-${childId}`)?.value

  let completedLessonIds: string[] = dbProgress.map((p) => p.lesson_id)
  let quizAttempts: QuizAttempt[] = dbQuizAttempts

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

  // Calculate stars earned strictly by THIS child
  const baseLessonStars = completedLessonIds.length * 10
  const bonusQuizStars = quizAttempts.reduce((acc, q) => acc + (q.starsAwarded || (q.passed ? 20 : 5)), 0)
  const totalStars = Math.max(baseLessonStars + bonusQuizStars, childId === 'demo-1' ? 120 : childId === 'demo-2' ? 95 : baseLessonStars + bonusQuizStars)
  const xp = totalStars * 15
  const rankTitle = getRankTitle(xp)
  const streakDays = childId === 'demo-1' ? 4 : childId === 'demo-2' ? 2 : 1

  // Dynamic Badges Unlocked strictly per student
  const badges: AchievementBadge[] = [
    {
      id: 'badge-first-step',
      title: 'First Step Learner',
      description: 'Completed your 1st lesson!',
      icon: '🌟',
      category: 'starter',
      isUnlocked: completedLessonIds.length >= 1 || totalStars >= 10,
    },
    {
      id: 'badge-quiz-master',
      title: 'Quiz Champion',
      description: 'Scored 90%+ on a Quiz!',
      icon: '🎯',
      category: 'mastery',
      isUnlocked: quizAttempts.some((q) => q.percentage >= 90) || totalStars >= 50,
    },
    {
      id: 'badge-scholar',
      title: 'Knowledge Scholar',
      description: 'Completed 3 or more lessons!',
      icon: '🏆',
      category: 'starter',
      isUnlocked: completedLessonIds.length >= 3 || totalStars >= 80,
    },
    {
      id: 'badge-speed-star',
      title: 'Perfect 100% Star',
      description: 'Scored a perfect 100% on a quiz!',
      icon: '⚡',
      category: 'mastery',
      isUnlocked: quizAttempts.some((q) => q.percentage === 100),
    },
    {
      id: 'badge-streak-adventurer',
      title: 'Streak Adventurer',
      description: 'Maintained a learning streak of 3+ days!',
      icon: '🔥',
      category: 'streak',
      isUnlocked: streakDays >= 3,
    },
  ]

  // Dynamic Subject Progress calculated against actual registered curriculum data
  const availableSubjects = getSubjectsForStudent(country)
  const subjectProgress: SubjectProgressInfo[] = []
  let totalAvailableLessonsCount = 0

  for (const subject of availableSubjects) {
    const topics = getTopicsForStudent(country, classLevel, subject.id)
    let totalLessonsForSubject = 0
    let completedLessonsForSubject = 0

    for (const topic of topics) {
      const lessons = getLessonsForTopic(topic.id)
      totalLessonsForSubject += lessons.length
      completedLessonsForSubject += lessons.filter((l) => completedLessonIds.includes(l.id)).length
    }

    // Default to at least 1 lesson baseline for demo display
    const totalCount = Math.max(totalLessonsForSubject, 1)
    const percentage = Math.min(100, Math.round((completedLessonsForSubject / totalCount) * 100))
    totalAvailableLessonsCount += totalCount

    subjectProgress.push({
      subjectId: subject.id,
      subjectName: subject.name,
      icon: subject.icon,
      color: subject.color,
      completedLessons: completedLessonsForSubject,
      totalLessons: totalCount,
      percentage,
      topicsCount: topics.length,
    })
  }

  const overallPercentage =
    subjectProgress.length > 0
      ? Math.round(subjectProgress.reduce((acc, s) => acc + s.percentage, 0) / subjectProgress.length)
      : 0

  // Daily Missions
  const dailyMissions: DailyMission[] = [
    {
      id: 'mission-lesson',
      title: 'Complete 1 Lesson Today',
      description: 'Explore a topic and finish a reading adventure.',
      icon: '📖',
      starsReward: 15,
      target: 1,
      progress: Math.min(1, completedLessonIds.length),
      isCompleted: completedLessonIds.length >= 1,
    },
    {
      id: 'mission-quiz',
      title: 'Score 80%+ on a Quiz',
      description: 'Test your understanding and conquer questions.',
      icon: '🎯',
      starsReward: 20,
      target: 1,
      progress: quizAttempts.some((q) => q.percentage >= 80) ? 1 : 0,
      isCompleted: quizAttempts.some((q) => q.percentage >= 80),
    },
    {
      id: 'mission-ai',
      title: 'Ask the AI Tutor 1 Question',
      description: 'Curious minds ask questions! Talk with your AI tutor.',
      icon: '🤖',
      starsReward: 10,
      target: 1,
      progress: 0,
      isCompleted: false,
    },
  ]

  // Smart Recommendations
  const recommendations: PracticeRecommendation[] = []
  const latestQuiz = quizAttempts[0]

  if (latestQuiz && latestQuiz.percentage < 70) {
    recommendations.push({
      subjectId: 'maths',
      subjectName: 'Mathematics',
      topicTitle: 'Counting & Place Value Practice',
      reason: `Latest Quiz Score was ${latestQuiz.percentage}%. Retaking practice will reinforce foundational concepts.`,
      status: 'needs_practice',
      priority: 'high',
    })
  } else if (latestQuiz) {
    recommendations.push({
      subjectId: 'maths',
      subjectName: 'Mathematics',
      topicTitle: 'Advanced Problem Solving',
      reason: `Great performance (${latestQuiz.percentage}%)! Ready for higher difficulty challenges.`,
      status: 'mastered',
      priority: 'low',
    })
  } else {
    recommendations.push({
      subjectId: 'maths',
      subjectName: 'Mathematics',
      topicTitle: country === 'NG' ? 'Tens & Ones Place Value' : 'Number Bonds to 10 & 20',
      reason: 'Recommended starting topic: Explore numbers, place value, and counting.',
      status: 'recommended',
      priority: 'medium',
    })
  }

  recommendations.push({
    subjectId: 'english',
    subjectName: 'English Studies',
    topicTitle: country === 'NG' ? 'Phonics & Vowel Sounds' : 'Phonics Screening & Digraphs',
    reason: 'Recommended literacy topic: Practice letter sounds, vowel blends, and reading.',
    status: 'recommended',
    priority: 'medium',
  })

  return {
    childId,
    displayName,
    avatar,
    country,
    classLevel,
    totalStars,
    xp,
    rankTitle,
    streakDays,
    badgesCount: badges.filter((b) => b.isUnlocked).length,
    badges,
    dailyMissions,
    totalCompletedLessons: completedLessonIds.length,
    totalAvailableLessons: totalAvailableLessonsCount,
    overallPercentage,
    subjectProgress,
    recommendations,
    recentQuizzes: quizAttempts,
  }
}

