'use client'

import { signOutAction } from '@/app/auth/actions'

export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
      >
        Sign Out 🚪
      </button>
    </form>
  )
}
