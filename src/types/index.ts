// Core Domain Types for KidDeck Learning Platform

export type CountryCode = 'NG' | 'GB' | 'GH' | 'US'

export interface CurriculumPathway {
  id: string
  country: CountryCode
  countryName: string
  flag: string
  name: string
  subtitle: string
  frameworkSource: string
  description: string
  created_at?: string
}

export interface CurriculumLevel {
  id: string
  pathwayId: string
  country: CountryCode
  code: string // e.g. 'NG_P2', 'UK_Y1'
  name: string // e.g. 'Primary 2', 'Year 1'
  ageRange: string
  description: string
  displayOrder: number
  keySubjects?: string[]
}

export interface Subject {
  id: string
  pathwayId: string // 'NG' | 'GB' | 'GLOBAL'
  country: CountryCode | 'ALL'
  name: string
  shortName?: string
  description: string
  icon: string
  color: string
  worldTheme?: {
    worldName: string
    worldEmoji: string
    worldBg: string
    worldBanner: string
  }
  displayOrder: number
}

export interface Topic {
  id: string
  pathwayId: string
  country: CountryCode
  levelId: string // Level name (e.g. 'Primary 2', 'Year 1')
  levelCode?: string
  subjectId: string
  term?: 1 | 2 | 3
  title: string
  description: string
  displayOrder: number
  lessonsCount?: number
  learningObjectives?: string[]
}

export interface InteractiveBlock {
  type: 'concept' | 'example' | 'tip' | 'activity' | 'summary' | 'fun_fact' | 'text'
  title?: string
  content: string
  highlightText?: string
  options?: string[]
  correctAnswer?: string
  explanation?: string
  illustrationEmoji?: string
}

export interface Lesson {
  id: string
  topicId: string
  topic_id?: string // Compatibility alias
  subjectId: string
  pathwayId: string
  country: CountryCode
  levelId: string // Level name or code
  title: string
  summary: string
  objective: string
  durationMinutes?: number
  difficulty?: 'beginner' | 'intermediate' | 'advanced'
  blocks: InteractiveBlock[]
  displayOrder: number
  display_order?: number // Compatibility alias
  quizId?: string
  quiz_id?: string // Compatibility alias
}

export interface Question {
  id: string
  quizId: string
  quiz_id?: string // Compatibility alias
  questionText: string
  question_text?: string // Compatibility alias
  questionType: 'multiple_choice' | 'true_false'
  question_type?: 'multiple_choice' | 'true_false' // Compatibility alias
  options: string[]
  correctAnswer: string
  correct_answer?: string // Compatibility alias
  explanation: string
  displayOrder: number
  display_order?: number // Compatibility alias
  hint?: string
}

export interface Quiz {
  id: string
  lessonId: string
  lesson_id?: string // Compatibility alias
  title: string
  passPercentage: number
  pass_percentage?: number // Compatibility alias
  questions: Question[]
}

export interface ChildProfile {
  id: string
  parentId?: string
  parent_id?: string // Compatibility alias
  displayName?: string
  display_name: string // Core compatibility
  ageOrDob?: string
  age_or_dob?: string // Compatibility alias
  country: CountryCode
  curriculumPathwayId?: string
  curriculum_pathway_id?: string // Compatibility alias
  curriculum_pathway?: string
  classLevelId?: string
  class_level_id?: string // Compatibility alias
  classLevel?: string
  class_level?: string // Compatibility alias
  avatar: string
  starsCount?: number
  stars_count?: number
  streakDays?: number
  createdAt?: string
  created_at?: string
}

export interface LessonProgress {
  childId?: string
  child_id?: string
  lessonId?: string
  lesson_id?: string
  status: 'in_progress' | 'completed'
  starsEarned?: number
  stars_earned?: number
  completedAt?: string
  completed_at?: string
}

export interface QuizAttempt {
  id: string
  childId?: string
  child_id?: string
  quizId?: string
  quiz_id?: string
  score: number
  totalQuestions?: number
  total_questions?: number
  percentage: number
  passed: boolean
  starsAwarded?: number
  stars_awarded?: number
  createdAt?: string
  created_at?: string
}

export interface AchievementBadge {
  id: string
  title: string
  description: string
  icon: string
  category?: 'starter' | 'maths' | 'english' | 'science' | 'streak' | 'mastery'
  unlockedAt?: string
  isUnlocked?: boolean
}

export interface DailyMission {
  id: string
  title: string
  description: string
  icon: string
  starsReward: number
  target: number
  progress: number
  isCompleted: boolean
  actionUrl?: string
}

export interface SubjectProgressInfo {
  subjectId: string
  subjectName: string
  icon: string
  color: string
  completedLessons: number
  totalLessons: number
  percentage: number
  topicsCount?: number
}

export interface PracticeRecommendation {
  subjectId?: string
  subjectName: string
  topicId?: string
  topicTitle: string
  lessonId?: string
  reason: string
  status: 'needs_practice' | 'mastered' | 'recommended'
  priority?: 'high' | 'medium' | 'low'
}

export interface ChildProgressSummary {
  childId: string
  displayName: string
  avatar?: string
  country?: CountryCode
  classLevel?: string
  totalStars: number
  xp: number
  rankTitle?: string
  streakDays?: number
  badgesCount: number
  badges: AchievementBadge[]
  dailyMissions?: DailyMission[]
  totalCompletedLessons: number
  totalAvailableLessons?: number
  overallPercentage: number
  subjectProgress: SubjectProgressInfo[]
  recommendations: PracticeRecommendation[]
  recentQuizzes?: QuizAttempt[]
}
