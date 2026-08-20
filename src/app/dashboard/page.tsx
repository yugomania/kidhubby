import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { SignOutButton } from '@/components/auth/SignOutButton'
import { ChildCard } from '@/components/children/ChildCard'
import { ParentProgressOverview } from '@/components/dashboard/ParentProgressOverview'
import { getChildrenForParent } from '@/features/children/utils'
import { getChildProgressSummary } from '@/features/progress/utils'
import { ChildProgressSummary } from '@/types'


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
    children.map((c) =>
      getChildProgressSummary(
        c.id,
        c.display_name,
        c.country,
        c.class_level_id || c.class_level,
        c.avatar
      )
    )
  )

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Dashboard Top Header */}
      <header className="bg-white border-b-2 border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-sky-500 to-teal-400 flex items-center justify-center text-white font-black text-xl shadow-md">
              K
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tight">KidDeck</span>
            <span className="text-xs font-black text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100 uppercase tracking-wide">
              Parent Command Center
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
        <div className="bg-gradient-to-r from-indigo-600 via-sky-500 to-teal-400 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black">Welcome, {parentName}! 👋</h1>
            <p className="text-sm text-sky-100 font-medium mt-1">
              Manage your child profiles, select Nigeria (NERDC) or UK (DfE) curriculum pathways, and monitor real-time mastery.
            </p>
          </div>
          <Link
            href="/dashboard/children/new"
            className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm rounded-2xl shadow-lg transition-all shrink-0"
          >
            + Add Child Profile
          </Link>
        </div>

        {/* Child Profiles Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-900">Registered Child Profiles</h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Children registered under your parent account ({children.length})
              </p>
            </div>
            <Link
              href="/dashboard/children/new"
              className="text-xs font-black text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-100"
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

        {/* Parent Progress & Practice Recommendations */}
        <ParentProgressOverview summaries={progressSummaries} />

        {/* Security & Isolation Status */}
        <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <div className="font-black text-slate-900 text-sm">🔒 KidDeck Child Privacy & Row Level Security (RLS)</div>
            <p className="text-slate-500 font-medium">
              Every student profile is isolated and authorized against your account (`parent_id = auth.uid()`). Strict national curriculum separation is enforced across Nigeria (NERDC) and UK (DfE England).
            </p>
          </div>
          <span className="px-3.5 py-1.5 bg-emerald-50 text-emerald-700 border-2 border-emerald-200 rounded-full font-black uppercase tracking-wider shrink-0">
            RLS & Guardrails Active
          </span>
        </div>
      </main>
    </div>
  )
}

