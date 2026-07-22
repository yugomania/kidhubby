'use '

'use client'

import { useActionState } from 'react'
import { signUpAction } from '../actions'
import { AuthCard } from '@/components/auth/AuthCard'

export default function SignUpPage() {
  const [state, formAction, isPending] = useActionState(signUpAction, null)

  return (
    <AuthCard
      title="Create Parent Account"
      subtitle="Register as a parent to manage child profiles and monitor learning"
      footerPrompt="Already have an account?"
      footerLinkText="Sign In"
      footerLinkHref="/auth/signin"
    >
      <form action={formAction} className="space-y-5">
        {state?.error && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs font-semibold text-red-700">
            ⚠️ {state.error}
          </div>
        )}

        <div>
          <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Parent / Guardian Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="e.g. Adewale Johnson"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Email Address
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
          <span className="text-[11px] text-slate-400 mt-1 block">Must be at least 6 characters long.</span>
        </div>

        <div className="flex items-start space-x-2 pt-1">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label htmlFor="consent" className="text-xs text-slate-600 leading-normal">
            I confirm I am a parent or legal guardian and agree to the{' '}
            <span className="font-semibold text-slate-800">Child Privacy & Safety Policy</span>.
          </label>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all disabled:opacity-50"
        >
          {isPending ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
    </AuthCard>
  )
}
