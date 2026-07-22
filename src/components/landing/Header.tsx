'use client'

import Link from 'next/link'
import { useState } from 'react'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-indigo-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform duration-300">
              <span className="text-2xl font-black">K</span>
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-900 via-indigo-700 to-sky-600 bg-clip-text text-transparent">
                KidHubby
              </span>
              <span className="block text-[10px] font-semibold tracking-wider text-indigo-500 uppercase">
                Kids Learning Platform
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#curriculum" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
              Curriculum
            </a>
            <a href="#benefits" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
              Benefits
            </a>
            <a href="#how-it-works" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
              How It Works
            </a>
            <a href="#parents" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
              For Parents
            </a>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/auth/signin"
              className="text-sm font-semibold text-slate-700 hover:text-indigo-600 px-4 py-2 rounded-xl transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 px-5 py-2.5 rounded-xl shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300 hover:-translate-y-0.5 transition-all duration-200"
            >
              Start Free Today
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-indigo-100 px-4 pt-2 pb-6 space-y-3">
          <a
            href="#curriculum"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
          >
            Curriculum
          </a>
          <a
            href="#benefits"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
          >
            Benefits
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
          >
            How It Works
          </a>
          <a
            href="#parents"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
          >
            For Parents
          </a>
          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-2">
            <Link
              href="/auth/signin"
              className="text-center w-full py-2.5 text-base font-semibold text-slate-700 bg-slate-100 rounded-xl"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="text-center w-full py-2.5 text-base font-semibold text-white bg-indigo-600 rounded-xl shadow-md"
            >
              Start Free Today
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
