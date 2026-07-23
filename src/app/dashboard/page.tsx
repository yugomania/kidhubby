import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { SignOutButton } from '@/components/auth/SignOutButton'
import { ChildCard } from '@/components/children/ChildCard'
import { ParentProgressOverview } from '@/components/dashboard/ParentProgressOverview'
import { getChildrenForParent } from '@/features/children/utils'
import { getChildProgressSummary, ChildProgressSummary } from '@/features/progress/utils'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user: supabaseUser },
  } = await supabase.auth.getUser()

  const cookieStore = await cookies()
  const demoCookie = cookieStore.get('sb-demo-auth-token')?.value
  let demoUser: { email: string; fullName: string } | null = null
  if (demoCookie) {
    try {
      demoUser = JSON.parse(demoCookie)
    } catch {
      demoUser = { email: 'parent@example.com', fullName: 'Demo Parent' }
    }
  }

  const user =
    supabaseUser ||
    (demoUser
      ? { id: 'demo-parent-id', email: demoUser.email, user_metadata: { full_name: demoUser.fullName } }
      : null)

  if (!user) {
    redirect('/auth/signin')
  }

  const parentName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Parent'

  // Fetch children profiles owned by this parent (with demo fallback)
  const children = await getChildrenForParent(user.id)

  // Fetch progress summaries for each child profile
  const progressSummaries: ChildProgressSummary[] = await Promise.all(
    children.map((c) => getChildProgressSummary(c.id, c.display_name))
  )

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Dashboard Top Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold text-lg">
              K
            </div>
            <span className="text-xl font-bold text-slate-900">KidHubby</span>
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
              Parent Dashboard
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            <span className="text-xs text-slate-500 font-medium hidden sm:inline">
              Signed in as <strong className="text-slate-800">{user.email}</strong>
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-sky-500 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">Welcome, {parentName}! 👋</h1>
            <p className="text-sm text-indigo-100 mt-1">
              Manage your child profiles, select curriculum pathways, and monitor learning progress.
            </p>
          </div>
          <Link
            href="/dashboard/children/new"
            className="px-5 py-2.5 bg-white text-indigo-700 font-bold text-xs sm:text-sm rounded-xl shadow hover:bg-indigo-50 transition-all shrink-0"
          >
            + Add Child Profile
          </Link>
        </div>

        {/* Child Profiles Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">Child Profiles</h2>
              <p className="text-xs text-slate-500">
                Children registered under your parent account ({children.length})
              </p>
            </div>
            <Link
              href="/dashboard/children/new"
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700"
            >
              + Add another child
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {children.map((child) => (
              <ChildCard key={child.id} child={child} />
            ))}
          </div>
        </div>

        {/* Milestone 11 & 12: Parent Progress & Practice Recommendations */}
        <ParentProgressOverview summaries={progressSummaries} />

        {/* Security & Isolation Status */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <div className="font-bold text-slate-900 text-sm">🔒 Child Privacy & Row Level Security (RLS)</div>
            <p className="text-slate-500">
              Each child profile is tied directly to your parent account (`parent_id = auth.uid()`). No sensitive child details are publicly exposed.
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full font-bold shrink-0">
            RLS Active
          </span>
        </div>
      </main>
    </div>
  )
}
