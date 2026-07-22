'use client'

import { useState } from 'react'
import { CURRICULUM_PATHWAYS } from '@/features/curriculum/data/overview'

export function CurriculumSection() {
  const [activePathwayId, setActivePathwayId] = useState<'NG' | 'GB'>('NG')
  const currentPathway = CURRICULUM_PATHWAYS.find((p) => p.id === activePathwayId)!

  return (
    <section id="curriculum" className="py-20 bg-slate-50 border-y border-indigo-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <div className="max-w-3xl mx-auto space-y-4 mb-12">
          <h2 className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
            Curriculum Alignment
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Tailored to Official National Standards
          </h3>
          <p className="text-base sm:text-lg text-slate-600">
            We separate curriculum pathways strictly by country framework to ensure children learn accurate, age-appropriate topics.
          </p>
        </div>

        {/* Pathway Tabs */}
        <div className="inline-flex p-1.5 rounded-2xl bg-white shadow-md border border-slate-200/80 mb-12">
          {CURRICULUM_PATHWAYS.map((pathway) => {
            const isActive = pathway.id === activePathwayId
            return (
              <button
                key={pathway.id}
                type="button"
                onClick={() => setActivePathwayId(pathway.id)}
                className={`flex items-center space-x-3 px-6 py-3 rounded-xl font-bold text-sm sm:text-base transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-sky-500 text-white shadow-md'
                    : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                }`}
              >
                <span className="text-xl">{pathway.flag}</span>
                <span>{pathway.country} Pathway</span>
              </button>
            )
          })}
        </div>

        {/* Selected Pathway Info */}
        <div className="mb-8 text-center">
          <h4 className="text-2xl font-bold text-slate-900">{currentPathway.title}</h4>
          <p className="text-sm text-indigo-600 font-medium mt-1">{currentPathway.subtitle}</p>
          <p className="text-xs text-slate-500 mt-1">Source: {currentPathway.frameworkSource}</p>
        </div>

        {/* Grid of Levels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {currentPathway.levels.map((level) => (
            <div
              key={level.code}
              className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {level.code}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">{level.ageRange}</span>
                </div>
                <h5 className="text-lg font-bold text-slate-900 mb-2">{level.name}</h5>
                <p className="text-xs text-slate-600 mb-4 leading-relaxed">{level.description}</p>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Sample Subjects
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {level.keySubjects.map((subject) => (
                    <span
                      key={subject}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
