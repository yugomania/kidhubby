import { Subject, Topic, Lesson, Quiz, CountryCode, ChildProfile } from '@/types'
import { CURRICULUM_PATHWAYS } from './data/overview'
import { ALL_SUBJECTS, TOPICS, LESSONS, QUIZZES } from './data/content'

// ==========================================
// CURRICULUM QUERY ENGINE & LEVEL ISOLATION
// ==========================================

export function getCurriculumPathways() {
  return CURRICULUM_PATHWAYS
}

export function getCurriculumPathway(countryCode: CountryCode) {
  return CURRICULUM_PATHWAYS.find((p) => p.id === countryCode) || CURRICULUM_PATHWAYS[0]
}

/**
 * Normalizes level strings or codes (e.g. "Primary 2", "P2", "NG_P2", "Year 1", "Y1", "UK_Y1")
 */
export function normalizeLevel(levelStr: string | undefined | null): string {
  if (!levelStr) return 'Primary 1'
  const clean = levelStr.trim().toLowerCase()

  // UK Mappings
  if (clean.includes('eyfs') || clean.includes('early years')) return 'EYFS (Early Years Foundation Stage)'
  if (clean === 'y1' || clean === 'year 1' || clean === 'uk_y1') return 'Year 1'
  if (clean === 'y2' || clean === 'year 2' || clean === 'uk_y2') return 'Year 2'
  if (clean === 'y3' || clean === 'year 3' || clean === 'uk_y3') return 'Year 3'
  if (clean === 'y4' || clean === 'year 4' || clean === 'uk_y4') return 'Year 4'
  if (clean === 'y5' || clean === 'year 5' || clean === 'uk_y5') return 'Year 5'

  // Nigeria Mappings
  if (clean.includes('kindergarten') || clean.includes('pre-primary') || clean === 'kg') return 'Kindergarten / Pre-Primary'
  if (clean === 'p1' || clean === 'primary 1' || clean === 'ng_p1') return 'Primary 1'
  if (clean === 'p2' || clean === 'primary 2' || clean === 'ng_p2') return 'Primary 2'
  if (clean === 'p3' || clean === 'primary 3' || clean === 'ng_p3') return 'Primary 3'
  if (clean === 'p4' || clean === 'primary 4' || clean === 'ng_p4') return 'Primary 4'
  if (clean === 'p5' || clean === 'primary 5' || clean === 'ng_p5') return 'Primary 5'

  return levelStr
}

/**
 * Retrieves subjects available for a given country & level
 */
export function getSubjectsForStudent(country: CountryCode): Subject[] {
  return ALL_SUBJECTS.filter((s) => s.country === 'ALL' || s.country === country)
}

export function getSubjectById(subjectId: string): Subject | undefined {
  return ALL_SUBJECTS.find((s) => s.id === subjectId)
}

/**
 * Retrieves topics strictly matching country and class level with ZERO fallback leakage
 */
export function getTopicsForStudent(
  country: CountryCode,
  levelRaw: string,
  subjectId?: string
): Topic[] {
  const normLevel = normalizeLevel(levelRaw)
  const pathwayId = country === 'NG' ? 'NG' : 'GB'

  return TOPICS.filter((t) => {
    const matchesPathway = t.pathwayId === pathwayId || t.country === country
    const matchesLevel =
      normalizeLevel(t.levelId) === normLevel ||
      (t.levelCode && normalizeLevel(t.levelCode) === normLevel)

    const matchesSubject = subjectId ? t.subjectId === subjectId : true

    return matchesPathway && matchesLevel && matchesSubject
  })
}

export function getTopicById(topicId: string): Topic | undefined {
  return TOPICS.find((t) => t.id === topicId)
}

/**
 * Retrieves lessons for a specific topic with strict validation
 */
export function getLessonsForTopic(topicId: string): Lesson[] {
  return LESSONS.filter((l) => (l.topicId || l.topic_id) === topicId)
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === lessonId)
}

export function getQuizForLesson(lessonId: string): Quiz | undefined {
  return QUIZZES.find((q) => (q.lessonId || q.lesson_id) === lessonId)
}

export function getQuizById(quizId: string): Quiz | undefined {
  return QUIZZES.find((q) => q.id === quizId)
}

/**
 * Resolves the next recommended lesson for a student based strictly on their country, level, and completed lessons
 */
export function getRecommendedLessonForStudent(
  child: ChildProfile,
  completedLessonIds: string[] = []
): { lesson: Lesson; topic: Topic; subject: Subject } {
  const country = child.country || 'NG'
  const level = child.classLevelId || child.class_level_id || child.classLevel || child.class_level || 'Primary 1'

  // Find all valid topics for this student's exact country and level
  const validTopics = getTopicsForStudent(country, level)

  // Find valid lessons in these topics
  const validLessons: { lesson: Lesson; topic: Topic }[] = []
  for (const topic of validTopics) {
    const lessons = getLessonsForTopic(topic.id)
    for (const lesson of lessons) {
      validLessons.push({ lesson, topic })
    }
  }

  // If no lessons found for exact level, find first lesson of the country
  if (validLessons.length === 0) {
    const fallbackTopic = TOPICS.find((t) => t.country === country) || TOPICS[0]
    const fallbackLesson = LESSONS.find((l) => (l.topicId || l.topic_id) === fallbackTopic.id) || LESSONS[0]
    const fallbackSubject = getSubjectById(fallbackTopic.subjectId) || ALL_SUBJECTS[0]
    return { lesson: fallbackLesson, topic: fallbackTopic, subject: fallbackSubject }
  }

  // Find first uncompleted lesson
  const uncompleted = validLessons.find((item) => !completedLessonIds.includes(item.lesson.id))
  const selected = uncompleted || validLessons[0]
  const subject = getSubjectById(selected.topic.subjectId) || ALL_SUBJECTS[0]

  return {
    lesson: selected.lesson,
    topic: selected.topic,
    subject,
  }
}
