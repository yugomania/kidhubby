'use client'

import { useActionState } from 'react'
import { signInAction } from '../actions'
import { AuthCard } from '@/components/auth/AuthCard'

export default function SignInPage() {
  const [state, formAction, isPending] = useActionState(signInAction, null)

  return (
    <AuthCard
      title="Parent Sign In"
      subtitle="Sign in to access your parent dashboard and children's profiles"
      footerPrompt="Don't have an account yet?"
      footerLinkText="Sign Up Free"
      footerLinkHref="/auth/signup"
    >
      <form action={formAction} className="space-y-5">
        {state?.error && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs font-semibold text-red-700">
            ⚠️ {state.error}
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Parent Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="parent@example.com"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all disabled:opacity-50"
        >
          {isPending ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
    </AuthCard>
  )
}
