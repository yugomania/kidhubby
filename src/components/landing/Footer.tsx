import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold text-lg">
                K
              </div>
              <span className="text-xl font-bold text-white tracking-tight">KidHubby</span>
            </Link>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              KidHubby is a curriculum-aligned digital learning platform for children in Nigeria and the UK. Dedicated to early childhood and primary education excellence.
            </p>
            <div className="flex items-center space-x-3 text-xs font-semibold text-slate-300">
              <span>🇳🇬 NERDC Verified Pathways</span>
              <span>•</span>
              <span>🇬🇧 UK DfE Aligned</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#curriculum" className="hover:text-white transition-colors">
                  Curriculum Overview
                </a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-white transition-colors">
                  Benefits
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <Link href="/auth/signup" className="hover:text-white transition-colors">
                  Parent Registration
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Safety */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Safety & Privacy</h4>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-white cursor-pointer">Child Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Terms of Service</li>
              <li className="hover:text-white cursor-pointer">Parent Consent Process</li>
              <li className="hover:text-white cursor-pointer">Data Protection Guidelines</li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>© {new Date().getFullYear()} KidHubby Learning Platform. All rights reserved.</div>
          <div>Built for children with safety and educational excellence in mind.</div>
        </div>
      </div>
    </footer>
  )
}
