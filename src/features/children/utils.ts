import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { ChildProfile } from '@/types'

export async function getChildProfile(childId: string): Promise<ChildProfile> {
  const supabase = await createClient()

  // 1. Attempt Supabase Database Fetch
  const { data: fetchedChild } = await supabase
    .from('children')
    .select('*')
    .eq('id', childId)
    .single()

  if (fetchedChild) {
    return {
      id: fetchedChild.id,
      parent_id: fetchedChild.parent_id,
      display_name: fetchedChild.display_name,
      age_or_dob: fetchedChild.age_range,
      country: fetchedChild.country,
      curriculum_pathway_id: fetchedChild.curriculum_pathway,
      class_level_id: fetchedChild.class_level,
      avatar: fetchedChild.avatar,
      created_at: fetchedChild.created_at,
    }
  }

  // 2. Attempt Demo Cookie Fetch for locally created profiles
  const cookieStore = await cookies()
  const demoChildrenCookie = cookieStore.get('sb-demo-children')?.value

  if (demoChildrenCookie) {
    try {
      const demoChildren: ChildProfile[] = JSON.parse(demoChildrenCookie)
      const found = demoChildren.find((c) => c.id === childId)
      if (found) {
        return found
      }
    } catch {
      // Ignore parse error
    }
  }

  // 3. Fallback Built-in Profiles or URL parameter parsing
  if (childId === 'demo-2') {
    return {
      id: 'demo-2',
      parent_id: 'demo-parent',
      display_name: 'Daniel',
      age_or_dob: 'Ages 5-6',
      country: 'GB',
      curriculum_pathway_id: 'UK National Curriculum',
      class_level_id: 'Year 1',
      avatar: 'avatar_rocket',
      created_at: new Date().toISOString(),
    }
  }

  // If childId is a custom string (e.g. "tobi" or UUID), derive display name cleanly
  const formattedName = childId.startsWith('demo-')
    ? 'Sarah'
    : childId.charAt(0).toUpperCase() + childId.slice(1).replace(/[-_]/g, ' ')

  return {
    id: childId,
    parent_id: 'demo-parent',
    display_name: formattedName,
    age_or_dob: 'Ages 6-7',
    country: 'NG',
    curriculum_pathway_id: 'Nigerian Basic Education',
    class_level_id: 'Primary 2',
    avatar: 'avatar_star',
    created_at: new Date().toISOString(),
  }
}

export async function getChildrenForParent(parentId: string): Promise<ChildProfile[]> {
  const supabase = await createClient()

  // 1. Try Supabase fetch
  const { data: fetchedChildren } = await supabase
    .from('children')
    .select('*')
    .eq('parent_id', parentId)
    .order('created_at', { ascending: false })

  if (fetchedChildren && fetchedChildren.length > 0) {
    return fetchedChildren.map((c) => ({
      id: c.id,
      parent_id: c.parent_id,
      display_name: c.display_name,
      age_or_dob: c.age_range,
      country: c.country,
      curriculum_pathway_id: c.curriculum_pathway,
      class_level_id: c.class_level,
      avatar: c.avatar,
      created_at: c.created_at,
    }))
  }

  // 2. Try Demo Cookie fetch
  const cookieStore = await cookies()
  const demoChildrenCookie = cookieStore.get('sb-demo-children')?.value

  if (demoChildrenCookie) {
    try {
      const demoChildren: ChildProfile[] = JSON.parse(demoChildrenCookie)
      if (demoChildren.length > 0) {
        return demoChildren
      }
    } catch {
      // Ignore parse error
    }
  }

  // 3. Fallback Default Demo Children
  return [
    {
      id: 'demo-1',
      parent_id: parentId,
      display_name: 'Sarah',
      age_or_dob: 'Ages 6-7',
      country: 'NG',
      curriculum_pathway_id: 'Nigerian Basic Education',
      class_level_id: 'Primary 2',
      avatar: 'avatar_star',
      created_at: new Date().toISOString(),
    },
    {
      id: 'demo-2',
      parent_id: parentId,
      display_name: 'Daniel',
      age_or_dob: 'Ages 5-6',
      country: 'GB',
      curriculum_pathway_id: 'UK National Curriculum',
      class_level_id: 'Year 1',
      avatar: 'avatar_rocket',
      created_at: new Date().toISOString(),
    },
  ]
}
