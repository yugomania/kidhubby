'use client'

import { useState } from 'react'
import { Lesson, ChildProfile } from '@/types'
import { completeLessonAction } from '@/features/student/actions'
import { soundFX } from '@/lib/sound'
import { Confetti } from '@/components/ui/Confetti'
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
  const [showConfetti, setShowConfetti] = useState(false)

  async function handleCompleteLesson() {
    setIsPending(true)
    try {
      await completeLessonAction(child.id, lesson.id, 10)
      setIsCompleted(true)
      setShowConfetti(true)
      soundFX.playFanfare()
    } finally {
      setIsPending(false)
    }
  }

  function handlePracticeSelect(opt: string, correctAnswer?: string) {
    setSelectedPracticeOption(opt)
    setPracticeSubmitted(true)
    if (opt === correctAnswer) {
      soundFX.playCorrect()
    } else {
      soundFX.playSelect()
    }
  }

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <Confetti active={showConfetti} />

      {/* Lesson Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-indigo-100 shadow-md space-y-4 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="px-4 py-1.5 bg-amber-100 text-amber-900 rounded-full text-xs font-black border border-amber-300 flex items-center space-x-1.5 shadow-xs">
            <span className="text-base">⭐</span>
            <span>Reward: +10 Stars</span>
          </span>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            Adventurer: {child.display_name}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
          {lesson.title}
        </h1>

        <div className="p-4 bg-sky-50 border-2 border-sky-200 rounded-2xl text-xs sm:text-sm font-semibold text-sky-950 flex items-start space-x-3 shadow-xs">
          <span className="text-2xl shrink-0">🎯</span>
          <div>
            <strong className="block text-sky-900 font-extrabold uppercase text-[11px] tracking-wider mb-0.5">
              Mission Objective:
            </strong>
            {lesson.objective}
          </div>
        </div>
      </div>

      {/* Interactive Lesson Blocks */}
      <div className="space-y-6">
        {lesson.blocks.map((block, index) => {
          if (block.type === 'concept') {
            return (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-100 shadow-sm space-y-4 hover:border-indigo-200 transition-colors"
              >
                {block.title && (
                  <h2 className="text-xl font-black text-slate-900 flex items-center space-x-2">
                    {block.illustrationEmoji && <span className="text-2xl">{block.illustrationEmoji}</span>}
                    <span>{block.title}</span>
                  </h2>
                )}
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium whitespace-pre-line">
                  {block.content}
                </p>
                {block.highlightText && (
                  <div className="p-4 bg-indigo-50 border-2 border-indigo-200 rounded-2xl text-indigo-950 text-sm sm:text-base font-black text-center shadow-xs">
                    {block.highlightText}
                  </div>
                )}
              </div>
            )
          }

          if (block.type === 'example') {
            return (
              <div
                key={index}
                className="bg-emerald-50/80 p-6 sm:p-8 rounded-3xl border-2 border-emerald-200 space-y-3 shadow-sm"
              >
                {block.title && (
                  <h2 className="text-lg font-black text-emerald-950 flex items-center space-x-2">
                    <span>💡</span>
                    <span>{block.title}</span>
                  </h2>
                )}
                <p className="text-sm sm:text-base text-emerald-950 whitespace-pre-line leading-relaxed font-semibold">
                  {block.content}
                </p>
              </div>
            )
          }

          if (block.type === 'activity' && block.options) {
            const isCorrect = selectedPracticeOption === block.correctAnswer

            return (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-3xl border-3 border-indigo-500 shadow-lg space-y-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg sm:text-xl font-black text-indigo-950 flex items-center space-x-2">
                    <span className="text-2xl">✍️</span>
                    <span>{block.title || 'Interactive Practice Challenge'}</span>
                  </h2>
                  <span className="text-xs font-black text-indigo-700 bg-indigo-100 px-3.5 py-1 rounded-full uppercase tracking-wide">
                    Try it! 🚀
                  </span>
                </div>

                <p className="text-base font-bold text-slate-900">{block.content}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {block.options.map((opt) => {
                    const isSelected = selectedPracticeOption === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handlePracticeSelect(opt, block.correctAnswer)}
                        className={`p-4 rounded-2xl border-2 text-sm sm:text-base font-bold text-left transition-all transform active:scale-95 ${
                          isSelected
                            ? isCorrect
                              ? 'bg-emerald-500 text-white border-emerald-600 shadow-md scale-[1.02]'
                              : 'bg-red-500 text-white border-red-600 shadow-md'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-indigo-50 hover:border-indigo-300 shadow-xs'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>

                {practiceSubmitted && (
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm font-bold animate-in fade-in ${
                      isCorrect
                        ? 'bg-emerald-50 text-emerald-950 border-2 border-emerald-300'
                        : 'bg-amber-50 text-amber-950 border-2 border-amber-300'
                    }`}
                  >
                    <div className="text-base font-black mb-1">
                      {isCorrect ? '🎉 Correct! Wonderful effort!' : '💪 Almost there! Give it another shot!'}
                    </div>
                    {block.explanation && <p className="font-medium">{block.explanation}</p>}
                  </div>
                )}
              </div>
            )
          }

          if (block.type === 'tip') {
            return (
              <div
                key={index}
                className="bg-amber-50 p-6 rounded-3xl border-2 border-amber-200 text-amber-950 flex items-start space-x-3 text-xs sm:text-sm font-bold shadow-xs"
              >
                <span className="text-2xl">⭐</span>
                <div>
                  {block.title && <div className="font-black text-amber-900 text-sm">{block.title}</div>}
                  <p className="mt-0.5 font-medium">{block.content}</p>
                </div>
              </div>
            )
          }

          return null
        })}
      </div>

      {/* Completion Banner & Quiz Trigger */}
      <div className="bg-gradient-to-r from-indigo-600 via-sky-500 to-teal-400 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-xl sm:text-2xl font-black">
            {isCompleted ? '🎉 Lesson Mastered!' : 'Finished Reading?'}
          </h3>
          <p className="text-xs sm:text-sm text-sky-100 font-medium max-w-md">
            {isCompleted
              ? 'Awesome job! You collected +10 Stars. Ready to test your skills in the Quiz?'
              : 'Complete this lesson to collect 10 stars and unlock your quiz adventure!'}
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0 w-full sm:w-auto justify-center">
          {!isCompleted ? (
            <button
              type="button"
              onClick={handleCompleteLesson}
              disabled={isPending}
              className="w-full sm:w-auto px-7 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <span>{isPending ? 'Saving Stars...' : 'Mark Lesson Complete ⭐'}</span>
            </button>
          ) : (lesson.quizId || lesson.quiz_id) ? (
            <Link
              href={`/student/${child.id}/quiz/${lesson.quizId || lesson.quiz_id}`}
              className="w-full sm:w-auto px-8 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 text-center flex items-center justify-center space-x-2"
            >
              <span>Take Quiz Challenge 🎯</span>
              <span>→</span>
            </Link>
          ) : (
            <Link
              href={`/student/${child.id}`}
              className="w-full sm:w-auto px-7 py-4 bg-white text-indigo-700 font-black text-sm rounded-2xl shadow hover:bg-slate-50 transition-all text-center"
            >
              Back to Learning World 🚀
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

