import Link from 'next/link'
import { CHILD_AVATARS } from '@/features/children/data/avatars'
import { ChildProfile } from '@/types'

interface ChildCardProps {
  child: ChildProfile
}

export function ChildCard({ child }: ChildCardProps) {
  const avatarObj = CHILD_AVATARS.find((a) => a.id === child.avatar) || CHILD_AVATARS[0]
  const isNigeria = child.country === 'NG'
  const classDisplay = child.class_level || child.class_level_id
  const pathwayDisplay = child.curriculum_pathway || child.curriculum_pathway_id

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col justify-between space-y-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border shadow-inner ${avatarObj.bgColor}`}
          >
            {avatarObj.emoji}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">{child.display_name}</h3>
            <p className="text-xs text-slate-500 font-medium">{classDisplay}</p>
          </div>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-bold border ${
            isNigeria ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}
        >
          {isNigeria ? '🇳🇬 Nigeria' : '🇬🇧 UK'}
        </span>
      </div>

      <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center justify-between">
        <span>Curriculum Pathway</span>
        <span className="font-semibold text-slate-800">{pathwayDisplay}</span>
      </div>

      <div className="flex items-center space-x-3 pt-2">
        <Link
          href={`/student/${child.id}`}
          className="flex-1 py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-bold text-xs rounded-xl shadow text-center transition-all flex items-center justify-center space-x-1"
        >
          <span>Open Learning World</span>
          <span>🚀</span>
        </Link>
        <Link
          href={`/dashboard/children/${child.id}/edit`}
          className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors"
        >
          Edit
        </Link>
      </div>
    </div>
  )
}
