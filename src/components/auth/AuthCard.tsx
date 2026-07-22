import Link from 'next/link'
import { ReactNode } from 'react'

interface AuthCardProps {
  title: string
  subtitle: string
  children: ReactNode
  footerLinkText: string
  footerLinkHref: string
  footerPrompt: string
}

export function AuthCard({
  title,
  subtitle,
  children,
  footerLinkText,
  footerLinkHref,
  footerPrompt,
}: AuthCardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-indigo-50/50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        {/* Logo */}
        <Link href="/" className="inline-flex items-center space-x-3 group mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform duration-300">
            <span className="text-2xl font-black">K</span>
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-900 to-sky-600 bg-clip-text text-transparent">
            KidHubby
          </span>
        </Link>

        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
        <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl rounded-3xl border border-indigo-100/80">
          {children}

          <div className="mt-6 pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-600">
              {footerPrompt}{' '}
              <Link href={footerLinkHref} className="font-bold text-indigo-600 hover:text-indigo-700">
                {footerLinkText}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
