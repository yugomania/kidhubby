// Core Domain Types for Kids Learning Platform

export type CountryCode = 'NG' | 'GB'

export interface CurriculumPathway {
  id: string
  country: CountryCode
  name: string
  description: string
  created_at?: string
}

export interface CurriculumLevel {
  id: string
  pathway_id: string
  name: string
  code: string
  display_order: number
}

export interface Subject {
  id: string
  name: string
  description: string
  icon: string
  color: string
}

export interface Topic {
  id: string
  level_id: string
  subject_id: string
  title: string
  description: string
  display_order: number
  lessonsCount?: number
}

export interface InteractiveBlock {
  type: 'text' | 'concept' | 'example' | 'tip' | 'activity'
  title?: string
  content: string
  highlightText?: string
  options?: string[]
  correctAnswer?: string
  explanation?: string
}

export interface Lesson {
  id: string
  topic_id: string
  title: string
  summary: string
  objective: string
  blocks: InteractiveBlock[]
  display_order: number
  quiz_id?: string
}

export interface Question {
  id: string
  quiz_id: string
  question_text: string
  question_type: 'multiple_choice' | 'true_false'
  options: string[]
  correct_answer: string
  explanation: string
  display_order: number
}

export interface Quiz {
  id: string
  lesson_id: string
  title: string
  pass_percentage: number
  questions: Question[]
}

export interface ChildProfile {
  id: string
  parent_id: string
  display_name: string
  age_or_dob?: string
  country: CountryCode
  curriculum_pathway_id: string
  curriculum_pathway?: string
  class_level_id: string
  class_level?: string
  avatar: string
  stars_count?: number
  created_at: string
}

export interface LessonProgress {
  child_id: string
  lesson_id: string
  status: 'in_progress' | 'completed'
  stars_earned: number
  completed_at: string
}

export interface QuizAttempt {
  id: string
  child_id: string
  quiz_id: string
  score: number
  total_questions: number
  percentage: number
  passed: boolean
  stars_awarded: number
  created_at: string
}
