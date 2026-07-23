'use server'

import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { ChildProfile } from '@/types'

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

  const parentId = user?.id || 'demo-parent-id'

  // Always save to Supabase if connected
  if (user) {
    const { error } = await supabase.from('children').insert({
      parent_id: parentId,
      display_name: displayName,
      age_range: ageRange,
      country,
      curriculum_pathway: curriculumPathway,
      class_level: classLevel,
      avatar,
    })
    if (error) {
      console.warn('Supabase DB Insert note:', error.message)
    }
  }

  // Also persist in local demo cookie so UI displays exact child name dynamically
  const cookieStore = await cookies()
  const demoChildrenCookie = cookieStore.get('sb-demo-children')?.value
  let currentList: ChildProfile[] = []

  if (demoChildrenCookie) {
    try {
      currentList = JSON.parse(demoChildrenCookie)
    } catch {
      currentList = []
    }
  }

  const newChild: ChildProfile = {
    id: `child-${Date.now()}`,
    parent_id: parentId,
    display_name: displayName,
    age_or_dob: ageRange,
    country,
    curriculum_pathway_id: curriculumPathway,
    class_level_id: classLevel,
    avatar,
    created_at: new Date().toISOString(),
  }

  currentList.unshift(newChild)

  cookieStore.set('sb-demo-children', JSON.stringify(currentList), {
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })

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
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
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
      .eq('parent_id', user.id)

    if (error) {
      console.warn('Supabase DB Update note:', error.message)
    }
  }

  // Update demo cookie
  const cookieStore = await cookies()
  const demoChildrenCookie = cookieStore.get('sb-demo-children')?.value
  if (demoChildrenCookie) {
    try {
      const currentList: ChildProfile[] = JSON.parse(demoChildrenCookie)
      const updatedList = currentList.map((c) =>
        c.id === childId
          ? {
              ...c,
              display_name: displayName,
              age_or_dob: ageRange,
              country,
              curriculum_pathway_id: curriculumPathway,
              class_level_id: classLevel,
              avatar,
            }
          : c
      )
      cookieStore.set('sb-demo-children', JSON.stringify(updatedList), {
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
      })
    } catch {
      // Ignore
    }
  }

  redirect('/dashboard')
}

export async function deleteChildAction(childId: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    await supabase.from('children').delete().eq('id', childId).eq('parent_id', user.id)
  }

  // Update demo cookie
  const cookieStore = await cookies()
  const demoChildrenCookie = cookieStore.get('sb-demo-children')?.value
  if (demoChildrenCookie) {
    try {
      const currentList: ChildProfile[] = JSON.parse(demoChildrenCookie)
      const updatedList = currentList.filter((c) => c.id !== childId)
      cookieStore.set('sb-demo-children', JSON.stringify(updatedList), {
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
      })
    } catch {
      // Ignore
    }
  }

  redirect('/dashboard')
}
