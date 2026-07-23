'use server'

import { createClient } from '@/lib/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

function isSupabaseConfigured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  return (
    url &&
    key &&
    !url.includes('placeholder') &&
    !url.includes('your-supabase-project') &&
    !key.includes('placeholder') &&
    !key.includes('your-supabase-anon-key')
  )
}

export async function signUpAction(prevState: unknown, formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string
  const fullName = formData.get('fullName') as string

  if (!email || !password || !confirmPassword || !fullName) {
    return { error: 'Please fill in all required fields.' }
  }

  if (password !== confirmPassword) {
    return { error: 'Passwords do not match. Please check and try again.' }
  }

  if (password.length < 6) {
    return { error: 'Password must be at least 6 characters long.' }
  }

  if (!isSupabaseConfigured()) {
    // Local Demo Auth Mode fallback
    const cookieStore = await cookies()
    cookieStore.set('sb-demo-auth-token', JSON.stringify({ email, fullName }), {
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    })
    redirect('/auth/child-select')
  }

  const supabase = await createClient()

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  })

  if (error) {
    return { error: error.message }
  }

  redirect('/auth/child-select')
}

export async function signInAction(prevState: unknown, formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: 'Please enter both email and password.' }
  }

  if (!isSupabaseConfigured()) {
    // Local Demo Auth Mode fallback
    const cookieStore = await cookies()
    cookieStore.set(
      'sb-demo-auth-token',
      JSON.stringify({ email, fullName: email.split('@')[0] }),
      {
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      }
    )
    redirect('/auth/child-select')
  }

  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: error.message }
  }

  redirect('/auth/child-select')
}

export async function signOutAction() {
  const cookieStore = await cookies()
  cookieStore.delete('sb-demo-auth-token')

  if (isSupabaseConfigured()) {
    const supabase = await createClient()
    await supabase.auth.signOut()
  }
  redirect('/')
}
