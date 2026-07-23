import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { getChildrenForParent } from '@/features/children/utils'
import { CHILD_AVATARS } from '@/features/children/data/avatars'

export default async function ChildSelectPage() {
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

  const children = await getChildrenForParent(user.id)

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold text-lg">
              K
            </div>
            <span className="text-xl font-bold text-slate-900">KidHubby</span>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
              Child Sign In
            </span>
          </Link>

          <Link
            href="/dashboard"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-100 transition-colors"
          >
            ⚙️ Parent Dashboard
          </Link>
        </div>
      </header>

      {/* Main Child Selection Hub */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-center">
        <div className="space-y-2">
          <span className="px-3.5 py-1.5 bg-indigo-100 text-indigo-800 rounded-full text-xs font-black uppercase tracking-wider">
            Who is Learning Today? 🚀
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Select Your Child Profile</h1>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Choose a child profile to enter their personalized learning world, complete lessons, and earn stars!
          </p>
        </div>

        {/* Child Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-4 text-left">
          {children.map((child) => {
            const avatarObj = CHILD_AVATARS.find((a) => a.id === child.avatar) || CHILD_AVATARS[0]
            const isNigeria = child.country === 'NG'

            return (
              <div
                key={child.id}
                className="bg-white rounded-3xl border-2 border-slate-200 hover:border-indigo-500 shadow-md hover:shadow-xl transition-all p-6 flex flex-col justify-between space-y-6 transform hover:-translate-y-1 group"
              >
                <div className="space-y-4">
                  {/* Top Avatar & Country Badge */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl border shadow-inner ${avatarObj.bgColor} group-hover:scale-105 transition-transform`}
                    >
                      {avatarObj.emoji}
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        isNigeria ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {isNigeria ? '🇳🇬 Nigeria' : '🇬🇧 UK'}
                    </span>
                  </div>

                  {/* Child Details: Name, Class, Age */}
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {child.display_name}
                    </h2>
                    
                    <div className="flex flex-col space-y-1 text-xs font-semibold text-slate-600">
                      <div className="flex items-center space-x-1">
                        <span className="text-slate-400">Class / Year:</span>
                        <strong className="text-slate-800">{child.class_level_id || child.class_level}</strong>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-slate-400">Age Group:</span>
                        <strong className="text-indigo-700 font-bold">{child.age_or_dob || 'Ages 6-7'}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span className="font-semibold text-slate-700">{child.curriculum_pathway_id || child.curriculum_pathway}</span>
                  </div>
                </div>

                {/* Direct Child Sign-In Button */}
                <Link
                  href={`/student/${child.id}`}
                  className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-black text-xs rounded-2xl shadow-md hover:shadow-lg transition-all text-center flex items-center justify-center space-x-1.5"
                >
                  <span>Sign In to Learn</span>
                  <span>🚀</span>
                </Link>
              </div>
            )
          })}
        </div>

        {/* Add Child Option */}
        <div className="pt-6">
          <Link
            href="/dashboard/children/new"
            className="inline-flex items-center space-x-2 text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-xs hover:bg-slate-50 transition-colors"
          >
            <span>+ Add Another Child Profile</span>
          </Link>
        </div>
      </main>
    </div>
  )
}
