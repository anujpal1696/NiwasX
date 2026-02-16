'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {

  const [language, setLanguage] = useState('EN')

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* ===== LOGO */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-tight">
            <span className="text-black">NIWAS</span>
            <span className="text-blue-600">AI</span>
          </span>
          <span className="text-[10px] px-2 py-[2px] bg-blue-600 text-white rounded-full font-semibold">
            BETA
          </span>
        </div>

        {/* ===== MENU */}
        <div className="hidden md:flex items-center gap-8">

          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-black">
            Home
          </Link>

          <Link href="/layout-planner" className="text-sm font-medium text-gray-700 hover:text-black">
            Layout AI
          </Link>

          <Link href="/roadmap" className="text-sm font-medium text-gray-700 hover:text-black">
            Construction Roadmap
          </Link>

          <Link href="/quote-analyzer" className="text-sm font-medium text-gray-700 hover:text-black">
            Quote Analyzer
          </Link>

          <Link href="/bharat-ai" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            BharatAI ✨
          </Link>

        </div>

        {/* ===== RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* Language */}
          <div className="hidden md:flex items-center gap-1 bg-gray-100 rounded-lg px-2 py-1">
            <button
              onClick={() => setLanguage('EN')}
              className={`px-2 py-1 text-xs rounded ${
                language === 'EN' ? 'bg-black text-white' : 'text-gray-600'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('HI')}
              className={`px-2 py-1 text-xs rounded ${
                language === 'HI' ? 'bg-black text-white' : 'text-gray-600'
              }`}
            >
              हिंदी
            </button>
          </div>

          {/* CTA */}
          <Link href="/estimate">
            <button className="bg-black text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-gray-900 transition">
              Start Estimate
            </button>
          </Link>

        </div>
      </div>
    </nav>
  )
}
