import { updateChildAction } from '../../actions'
import { ChildForm } from '@/components/children/ChildForm'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

interface EditChildPageProps {
  params: Promise<{ id: string }>
}

export default async function EditChildPage({ params }: EditChildPageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: child } = await supabase
    .from('children')
    .select('*')
    .eq('id', id)
    .single()

  const initialValues = child
    ? {
        id: child.id,
        displayName: child.display_name,
        ageRange: child.age_range,
        country: child.country as 'NG' | 'GB',
        classLevel: child.class_level,
        avatar: child.avatar,
      }
    : {
        id,
        displayName: 'Sarah',
        ageRange: 'Ages 6-7',
        country: 'NG' as const,
        classLevel: 'Primary 2',
        avatar: 'avatar_star',
      }

  const handleUpdate = updateChildAction.bind(null, id)

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto mb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center space-x-2 text-xs font-bold text-indigo-600 hover:text-indigo-700"
        >
          <span>← Back to Parent Dashboard</span>
        </Link>
      </div>

      <ChildForm initialValues={initialValues} onSubmitAction={handleUpdate} isEditing />
    </div>
  )
}
