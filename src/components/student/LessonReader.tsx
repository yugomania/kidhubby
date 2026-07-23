'use client'

import { useState } from 'react'
import { Lesson, ChildProfile } from '@/types'
import { completeLessonAction } from '@/features/student/actions'
import Link from 'next/link'

interface LessonReaderProps {
  lesson: Lesson
  child: ChildProfile
}

export function LessonReader({ lesson, child }: LessonReaderProps) {
  const [selectedPracticeOption, setSelectedPracticeOption] = useState<string | null>(null)
  const [practiceSubmitted, setPracticeSubmitted] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [isPending, setIsPending] = useState(false)

  async function handleCompleteLesson() {
    setIsPending(true)
    try {
      await completeLessonAction(child.id, lesson.id, 10)
      setIsCompleted(true)
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      {/* Lesson Header */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 bg-amber-50 text-amber-800 rounded-full text-xs font-bold border border-amber-200 flex items-center space-x-1">
            <span>⭐</span>
            <span>Reward: +10 Stars</span>
          </span>
          <span className="text-xs text-slate-400 font-medium">Child Profile: {child.display_name}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">{lesson.title}</h1>
        
        <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl text-xs sm:text-sm font-semibold text-sky-900 flex items-start space-x-3">
          <span className="text-xl shrink-0">🎯</span>
          <div>
            <strong className="block text-sky-950 font-bold uppercase text-[11px] tracking-wider mb-0.5">
              Learning Objective:
            </strong>
            {lesson.objective}
          </div>
        </div>
      </div>

      {/* Lesson Blocks */}
      <div className="space-y-6">
        {lesson.blocks.map((block, index) => {
          if (block.type === 'concept') {
            return (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                {block.title && <h2 className="text-xl font-bold text-slate-900">{block.title}</h2>}
                <p className="text-sm text-slate-700 leading-relaxed font-medium">{block.content}</p>
                {block.highlightText && (
                  <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-2xl text-indigo-900 text-sm font-bold text-center shadow-xs">
                    {block.highlightText}
                  </div>
                )}
              </div>
            )
          }

          if (block.type === 'example') {
            return (
              <div key={index} className="bg-emerald-50/70 p-6 sm:p-8 rounded-3xl border border-emerald-200 space-y-3">
                {block.title && <h2 className="text-lg font-bold text-emerald-900 flex items-center space-x-2"><span>💡</span><span>{block.title}</span></h2>}
                <p className="text-sm text-emerald-950 whitespace-pre-line leading-relaxed">{block.content}</p>
              </div>
            )
          }

          if (block.type === 'activity' && block.options) {
            const isCorrect = selectedPracticeOption === block.correctAnswer

            return (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-indigo-500 shadow-md space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-indigo-950 flex items-center space-x-2">
                    <span>✍️</span>
                    <span>{block.title || 'Interactive Practice'}</span>
                  </h2>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    Try it out!
                  </span>
                </div>

                <p className="text-sm font-bold text-slate-900">{block.content}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {block.options.map((opt) => {
                    const isSelected = selectedPracticeOption === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setSelectedPracticeOption(opt)
                          setPracticeSubmitted(true)
                        }}
                        className={`p-4 rounded-2xl border text-sm font-bold text-left transition-all ${
                          isSelected
                            ? isCorrect
                              ? 'bg-emerald-500 text-white border-emerald-600 shadow-md scale-[1.02]'
                              : 'bg-red-500 text-white border-red-600 shadow-md'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-indigo-50 hover:border-indigo-300'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>

                {practiceSubmitted && (
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm font-bold ${
                      isCorrect ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-amber-50 text-amber-900 border border-amber-200'
                    }`}
                  >
                    {isCorrect ? '🎉 Correct! Wonderful effort!' : '💪 Almost there! Give it another try!'}
                    {block.explanation && <p className="mt-1 font-medium">{block.explanation}</p>}
                  </div>
                )}
              </div>
            )
          }

          if (block.type === 'tip') {
            return (
              <div key={index} className="bg-amber-50 p-6 rounded-3xl border border-amber-200 text-amber-950 flex items-start space-x-3 text-xs sm:text-sm font-semibold">
                <span className="text-xl">⭐</span>
                <div>
                  {block.title && <div className="font-bold text-amber-900">{block.title}</div>}
                  <p>{block.content}</p>
                </div>
              </div>
            )
          }

          return null
        })}
      </div>

      {/* Completion Banner & Quiz Trigger */}
      <div className="bg-gradient-to-r from-indigo-600 to-sky-500 p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-xl font-black">
            {isCompleted ? '🎉 Lesson Completed!' : 'Finished Reading?'}
          </h3>
          <p className="text-xs text-sky-100 font-medium">
            {isCompleted
              ? 'Awesome job! You earned +10 Stars. Ready for the Quiz?'
              : 'Mark this lesson as complete to collect your 10 stars and unlock the quiz!'}
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          {!isCompleted ? (
            <button
              type="button"
              onClick={handleCompleteLesson}
              disabled={isPending}
              className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-xs sm:text-sm rounded-2xl shadow-lg transition-all disabled:opacity-50"
            >
              {isPending ? 'Marking Complete...' : 'Mark Lesson Complete ⭐'}
            </button>
          ) : lesson.quiz_id ? (
            <Link
              href={`/student/${child.id}/quiz/${lesson.quiz_id}`}
              className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-xs sm:text-sm rounded-2xl shadow-lg transition-all"
            >
              Take Quiz Now 🎯
            </Link>
          ) : (
            <Link
              href={`/student/${child.id}`}
              className="px-6 py-3.5 bg-white text-indigo-700 font-black text-xs sm:text-sm rounded-2xl shadow transition-all"
            >
              Back to Dashboard 🚀
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
