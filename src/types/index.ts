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
}

export interface Topic {
  id: string
  level_id: string
  subject_id: string
  title: string
  description: string
  display_order: number
}

export interface Lesson {
  id: string
  topic_id: string
  title: string
  summary: string
  content: string
  display_order: number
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
  created_at: string
}
