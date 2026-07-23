import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function proxy(request: NextRequest) {
  // Update Supabase auth session
  const response = await updateSession(request)

  const { pathname } = request.nextUrl

  // Protected routes: /dashboard, /student, /learn require authenticated session
  const isProtectedRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/student') || pathname.startsWith('/learn')

  // Check session status using auth cookies (Supabase cookies or local demo cookie)
  const hasAuthCookie = request.cookies.getAll().some((cookie) =>
    cookie.name === 'sb-demo-auth-token' || (cookie.name.includes('sb-') && (cookie.name.includes('-auth-token') || cookie.name.includes('auth-token')))
  )

  if (isProtectedRoute && !hasAuthCookie) {
    const url = request.nextUrl.clone()
    url.pathname = '/auth/signin'
    url.searchParams.set('redirectTo', pathname)
    return NextResponse.redirect(url)
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for static files & assets
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
