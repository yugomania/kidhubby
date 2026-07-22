import { createChildAction } from '../actions'
import { ChildForm } from '@/components/children/ChildForm'
import Link from 'next/link'

export default function NewChildPage() {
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

      <ChildForm onSubmitAction={createChildAction} />
    </div>
  )
}
