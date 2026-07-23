'use client'

import { useState } from 'react'
import { CHILD_AVATARS } from '@/features/children/data/avatars'
import { CURRICULUM_PATHWAYS } from '@/features/curriculum/data/overview'
import Link from 'next/link'

interface ChildFormProps {
  initialValues?: {
    id?: string
    displayName?: string
    ageRange?: string
    country?: 'NG' | 'GB'
    classLevel?: string
    avatar?: string
  }
  onSubmitAction: (formData: FormData) => Promise<{ error?: string } | void>
  isEditing?: boolean
}

export function ChildForm({ initialValues, onSubmitAction, isEditing = false }: ChildFormProps) {
  const [selectedCountry, setSelectedCountry] = useState<'NG' | 'GB'>(initialValues?.country || 'NG')
  const [selectedAvatar, setSelectedAvatar] = useState<string>(initialValues?.avatar || 'avatar_star')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)

  // Retrieve levels based on selected country
  const currentPathway = CURRICULUM_PATHWAYS.find((p) => p.id === selectedCountry)!

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrorMsg(null)
    setIsPending(true)

    const formData = new FormData(e.currentTarget)
    formData.set('country', selectedCountry)
    formData.set('avatar', selectedAvatar)
    formData.set('curriculumPathway', currentPathway.title)

    try {
      const result = await onSubmitAction(formData)
      if (result?.error) {
        setErrorMsg(result.error)
      }
    } catch (err: unknown) {
      if (
        typeof err === 'object' &&
        err !== null &&
        (('digest' in err && typeof (err as { digest?: string }).digest === 'string' && (err as { digest: string }).digest.startsWith('NEXT_REDIRECT')) ||
          (err instanceof Error && err.message === 'NEXT_REDIRECT'))
      ) {
        throw err
      }
      const message = err instanceof Error ? err.message : 'Failed to save child profile.'
      setErrorMsg(message)
    } finally {
      setIsPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-8 max-w-2xl mx-auto">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">
          {isEditing ? 'Edit Child Profile' : 'Add Child Profile'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Personalize learning settings, country curriculum, and class level for your child.
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs font-semibold text-red-700">
          ⚠️ {errorMsg}
        </div>
      )}

      {/* Child Display Name */}
      <div>
        <label htmlFor="displayName" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
          Child First Name or Nickname
        </label>
        <input
          id="displayName"
          name="displayName"
          type="text"
          required
          defaultValue={initialValues?.displayName || ''}
          placeholder="e.g. Sarah, Tobi, or Alex"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-sm text-slate-900 outline-none"
        />
        <p className="text-[11px] text-slate-400 mt-1">
          🔒 Child privacy rule: Do not use full legal last names for child safety.
        </p>
      </div>

      {/* Age / Age Range */}
      <div>
        <label htmlFor="ageRange" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
          Age or Age Group
        </label>
        <select
          id="ageRange"
          name="ageRange"
          defaultValue={initialValues?.ageRange || 'Ages 5-6'}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-sm text-slate-900 outline-none bg-white"
        >
          <option value="Ages 3-4">Ages 3 – 4</option>
          <option value="Ages 5-6">Ages 5 – 6</option>
          <option value="Ages 6-7">Ages 6 – 7</option>
          <option value="Ages 7-8">Ages 7 – 8</option>
          <option value="Ages 8-9">Ages 8 – 9</option>
          <option value="Ages 9-10">Ages 9 – 10+</option>
        </select>
      </div>

      {/* Country Pathway Selection */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
          Select Country / Curriculum Pathway
        </label>
        <div className="grid grid-cols-2 gap-4">
          {CURRICULUM_PATHWAYS.map((p) => {
            const isSelected = p.id === selectedCountry
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedCountry(p.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center space-x-3 ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/80 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <span className="text-2xl">{p.flag}</span>
                <div>
                  <div className="text-sm font-bold text-slate-900">{p.country}</div>
                  <div className="text-[11px] text-slate-500">{p.id === 'NG' ? 'NERDC Framework' : 'UK DfE Framework'}</div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Class Level / Year Selection */}
      <div>
        <label htmlFor="classLevel" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
          Select Class Level / Year Group ({currentPathway.country})
        </label>
        <select
          id="classLevel"
          name="classLevel"
          defaultValue={initialValues?.classLevel || currentPathway.levels[0].name}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-sm text-slate-900 outline-none bg-white font-medium"
        >
          {currentPathway.levels.map((level) => (
            <option key={level.code} value={level.name}>
              {level.name} ({level.ageRange})
            </option>
          ))}
        </select>
      </div>

      {/* Avatar Selection */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
          Choose a Friendly Avatar
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {CHILD_AVATARS.map((av) => {
            const isSelected = av.id === selectedAvatar
            return (
              <button
                key={av.id}
                type="button"
                onClick={() => setSelectedAvatar(av.id)}
                title={av.name}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border transition-transform ${av.bgColor} ${
                  isSelected ? 'ring-4 ring-indigo-500 scale-110 shadow-md' : 'hover:scale-105 opacity-80 hover:opacity-100'
                }`}
              >
                {av.emoji}
              </button>
            )
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end space-x-4 pt-4 border-t border-slate-100">
        <Link
          href="/dashboard"
          className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 rounded-xl transition-colors"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isPending}
          className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-bold text-sm rounded-xl shadow-md transition-all disabled:opacity-50"
        >
          {isPending ? 'Saving...' : isEditing ? 'Update Child Profile' : 'Save Child Profile'}
        </button>
      </div>
    </form>
  )
}
