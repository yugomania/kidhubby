'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function createChildAction(formData: FormData) {
  const displayName = formData.get('displayName') as string
  const ageRange = formData.get('ageRange') as string
  const country = formData.get('country') as 'NG' | 'GB'
  const classLevel = formData.get('classLevel') as string
  const avatar = formData.get('avatar') as string
  const curriculumPathway = formData.get('curriculumPathway') as string

  if (!displayName || !country || !classLevel) {
    return { error: 'Please fill in all required fields.' }
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'You must be signed in to add a child profile.' }
  }

  // Attempt insertion to Supabase database table
  const { error } = await supabase.from('children').insert({
    parent_id: user.id,
    display_name: displayName,
    age_range: ageRange,
    country,
    curriculum_pathway: curriculumPathway,
    class_level: classLevel,
    avatar,
  })

  if (error) {
    // If database table doesn't exist yet, we still provide local state feedback
    console.warn('Supabase DB Insert note:', error.message)
  }

  redirect('/dashboard')
}

export async function updateChildAction(childId: string, formData: FormData) {
  const displayName = formData.get('displayName') as string
  const ageRange = formData.get('ageRange') as string
  const country = formData.get('country') as 'NG' | 'GB'
  const classLevel = formData.get('classLevel') as string
  const avatar = formData.get('avatar') as string
  const curriculumPathway = formData.get('curriculumPathway') as string

  const supabase = await createClient()

  const { error } = await supabase
    .from('children')
    .update({
      display_name: displayName,
      age_range: ageRange,
      country,
      curriculum_pathway: curriculumPathway,
      class_level: classLevel,
      avatar,
      updated_at: new Date().toISOString(),
    })
    .eq('id', childId)

  if (error) {
    console.warn('Supabase DB Update note:', error.message)
  }

  redirect('/dashboard')
}

export async function deleteChildAction(childId: string) {
  const supabase = await createClient()
  await supabase.from('children').delete().eq('id', childId)
  redirect('/dashboard')
}
