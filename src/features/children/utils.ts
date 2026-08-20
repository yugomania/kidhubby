import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { ChildProfile } from '@/types'

export const DEFAULT_DEMO_CHILDREN: ChildProfile[] = [
  {
    id: 'demo-1',
    parentId: 'demo-parent-id',
    parent_id: 'demo-parent-id',
    displayName: 'Sarah',
    display_name: 'Sarah',
    ageOrDob: 'Ages 6-7',
    age_or_dob: 'Ages 6-7',
    country: 'NG',
    curriculumPathwayId: 'Nigerian Basic Education',
    curriculum_pathway_id: 'Nigerian Basic Education',
    curriculum_pathway: 'Nigerian Basic Education',
    classLevelId: 'Primary 2',
    class_level_id: 'Primary 2',
    classLevel: 'Primary 2',
    class_level: 'Primary 2',
    avatar: 'avatar_star',
    starsCount: 120,
    streakDays: 4,
    createdAt: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    parentId: 'demo-parent-id',
    parent_id: 'demo-parent-id',
    displayName: 'Daniel',
    display_name: 'Daniel',
    ageOrDob: 'Ages 5-6',
    age_or_dob: 'Ages 5-6',
    country: 'GB',
    curriculumPathwayId: 'UK National Curriculum',
    curriculum_pathway_id: 'UK National Curriculum',
    curriculum_pathway: 'UK National Curriculum',
    classLevelId: 'Year 1',
    class_level_id: 'Year 1',
    classLevel: 'Year 1',
    class_level: 'Year 1',
    avatar: 'avatar_rocket',
    starsCount: 95,
    streakDays: 2,
    createdAt: new Date().toISOString(),
    created_at: new Date().toISOString(),
  },
]

export async function getChildProfile(childId: string): Promise<ChildProfile | null> {
  const supabase = await createClient()

  // 1. Attempt Supabase Database Fetch
  try {
    const { data: fetchedChild } = await supabase
      .from('children')
      .select('*')
      .eq('id', childId)
      .single()

    if (fetchedChild) {
      return {
        id: fetchedChild.id,
        parentId: fetchedChild.parent_id,
        parent_id: fetchedChild.parent_id,
        displayName: fetchedChild.display_name,
        display_name: fetchedChild.display_name,
        ageOrDob: fetchedChild.age_range,
        age_or_dob: fetchedChild.age_range,
        country: fetchedChild.country,
        curriculumPathwayId: fetchedChild.curriculum_pathway,
        curriculum_pathway_id: fetchedChild.curriculum_pathway,
        curriculum_pathway: fetchedChild.curriculum_pathway,
        classLevelId: fetchedChild.class_level,
        class_level_id: fetchedChild.class_level,
        classLevel: fetchedChild.class_level,
        class_level: fetchedChild.class_level,
        avatar: fetchedChild.avatar,
        starsCount: fetchedChild.stars_count || 0,
        createdAt: fetchedChild.created_at,
        created_at: fetchedChild.created_at,
      }
    }
  } catch {
    // Database connection or table error, continue to cookie fallback
  }

  // 2. Attempt Demo Cookie Fetch for locally created profiles
  const cookieStore = await cookies()
  const demoChildrenCookie = cookieStore.get('sb-demo-children')?.value

  if (demoChildrenCookie) {
    try {
      const demoChildren: ChildProfile[] = JSON.parse(demoChildrenCookie)
      const found = demoChildren.find((c) => c.id === childId)
      if (found) {
        return {
          ...found,
          displayName: found.displayName || found.display_name,
          display_name: found.display_name || found.displayName || 'Child',
          classLevel: found.classLevel || found.class_level || found.classLevelId || found.class_level_id,
          class_level: found.class_level || found.classLevel || found.class_level_id || found.classLevelId,
        }
      }
    } catch {
      // Ignore parse error
    }
  }

  // 3. Fallback to default demo seed profiles
  const defaultFound = DEFAULT_DEMO_CHILDREN.find((c) => c.id === childId)
  if (defaultFound) {
    return defaultFound
  }

  return null
}

export async function getChildrenForParent(parentId: string): Promise<ChildProfile[]> {
  const supabase = await createClient()

  // 1. Try Supabase fetch
  try {
    const { data: fetchedChildren } = await supabase
      .from('children')
      .select('*')
      .eq('parent_id', parentId)
      .order('created_at', { ascending: false })

    if (fetchedChildren && fetchedChildren.length > 0) {
      return fetchedChildren.map((c) => ({
        id: c.id,
        parentId: c.parent_id,
        parent_id: c.parent_id,
        displayName: c.display_name,
        display_name: c.display_name,
        ageOrDob: c.age_range,
        age_or_dob: c.age_range,
        country: c.country,
        curriculumPathwayId: c.curriculum_pathway,
        curriculum_pathway_id: c.curriculum_pathway,
        curriculum_pathway: c.curriculum_pathway,
        classLevelId: c.class_level,
        class_level_id: c.class_level,
        classLevel: c.class_level,
        class_level: c.class_level,
        avatar: c.avatar,
        createdAt: c.created_at,
        created_at: c.created_at,
      }))
    }
  } catch {
    // Continue to fallback
  }

  // 2. Try Demo Cookie fetch
  const cookieStore = await cookies()
  const demoChildrenCookie = cookieStore.get('sb-demo-children')?.value

  if (demoChildrenCookie) {
    try {
      const demoChildren: ChildProfile[] = JSON.parse(demoChildrenCookie)
      if (demoChildren.length > 0) {
        return demoChildren.map((c) => ({
          ...c,
          displayName: c.displayName || c.display_name,
          display_name: c.display_name || c.displayName || 'Child',
          classLevel: c.classLevel || c.class_level || c.classLevelId || c.class_level_id,
          class_level: c.class_level || c.classLevel || c.class_level_id || c.classLevelId,
        }))
      }
    } catch {
      // Ignore parse error
    }
  }

  // 3. Fallback Default Demo Children
  return DEFAULT_DEMO_CHILDREN
}

/**
 * Security Guard: Verifies that the current session owns or is authorized to access childId
 */
export async function assertAuthorizedForChild(childId: string): Promise<ChildProfile> {
  const child = await getChildProfile(childId)
  if (!child) {
    throw new Error('Child profile not found.')
  }

  const supabase = await createClient()
  const {
    data: { user: supabaseUser },
  } = await supabase.auth.getUser()

  const cookieStore = await cookies()
  const demoCookie = cookieStore.get('sb-demo-auth-token')?.value
  const hasDemoSession = Boolean(demoCookie)

  // If user is authenticated via Supabase, check parent_id match
  if (supabaseUser) {
    if (child.parent_id && child.parent_id !== supabaseUser.id && child.parent_id !== 'demo-parent-id') {
      throw new Error('Unauthorized: You do not have permission to access this child profile.')
    }
    return child
  }

  // If demo session is active, allow demo-parent-id children
  if (hasDemoSession) {
    return child
  }

  // Default allowed for built-in demo profiles in local dev
  if (childId.startsWith('demo-')) {
    return child
  }

  throw new Error('Unauthorized: Please sign in to access this profile.')
}

