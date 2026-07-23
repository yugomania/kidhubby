'use client'

import { useState } from 'react'
import { Quiz, ChildProfile } from '@/types'
import { submitQuizAttemptAction } from '@/features/student/actions'
import Link from 'next/link'

interface QuizRunnerProps {
  quiz: Quiz
  child: ChildProfile
}

export function QuizRunner({ quiz, child }: QuizRunnerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({})
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [score, setScore] = useState(0)
  const [starsAwarded, setStarsAwarded] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentQuestion = quiz.questions[currentIndex]
  const totalQuestions = quiz.questions.length
  const selectedOption = selectedAnswers[currentQuestion.id]

  function handleSelectOption(option: string) {
    if (showFeedback) return
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }))
    setShowFeedback(true)
  }

  async function handleNextQuestion() {
    setShowFeedback(false)

    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      // Calculate total score
      let finalScore = 0
      quiz.questions.forEach((q) => {
        if (selectedAnswers[q.id] === q.correct_answer) {
          finalScore += 1
        }
      })
      setScore(finalScore)

      setIsSubmitting(true)
      try {
        const result = await submitQuizAttemptAction(child.id, quiz.id, finalScore, totalQuestions)
        setStarsAwarded(result.starsAwarded)
      } finally {
        setIsSubmitting(false)
        setIsCompleted(true)
      }
    }
  }

  const isCurrentCorrect = selectedOption === currentQuestion.correct_answer

  if (isCompleted) {
    const percentage = Math.round((score / totalQuestions) * 100)
    const passed = percentage >= quiz.pass_percentage

    return (
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl max-w-2xl mx-auto text-center space-y-6">
        <div className="text-6xl animate-bounce">{passed ? '🏆' : '💪'}</div>

        <div className="space-y-2">
          <span className="px-3 py-1 bg-amber-50 text-amber-800 rounded-full text-xs font-bold border border-amber-200">
            Quiz Completed!
          </span>
          <h1 className="text-3xl font-black text-slate-900">
            {passed ? `Super job, ${child.display_name}!` : `Nice effort, ${child.display_name}!`}
          </h1>
          <p className="text-sm text-slate-600">
            {passed
              ? 'You passed the quiz with flying colors!'
              : 'Keep practicing to master all questions!'}
          </p>
        </div>

        {/* Score Card */}
        <div className="grid grid-cols-2 gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <div>
            <div className="text-xs text-slate-400 font-bold uppercase">Your Score</div>
            <div className="text-3xl font-black text-slate-900 mt-1">
              {score} / {totalQuestions}
            </div>
            <div className="text-xs font-bold text-indigo-600 mt-0.5">{percentage}%</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 font-bold uppercase">Stars Awarded</div>
            <div className="text-3xl font-black text-amber-500 mt-1">+{starsAwarded} ⭐</div>
            <div className="text-xs font-bold text-amber-700 mt-0.5">Keep it up!</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              setCurrentIndex(0)
              setSelectedAnswers({})
              setShowFeedback(false)
              setIsCompleted(false)
            }}
            className="w-full sm:w-auto px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors"
          >
            🔄 Try Quiz Again
          </button>
          <Link
            href={`/student/${child.id}`}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-bold text-xs rounded-xl shadow transition-all"
          >
            Back to Learning World 🚀
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Quiz Progress Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            {quiz.title}
          </span>
          <span className="text-xs font-bold text-slate-500">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-indigo-600 to-sky-500 h-full transition-all duration-300 rounded-full"
            style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
        <h2 className="text-xl font-extrabold text-slate-900 leading-snug">
          {currentQuestion.question_text}
        </h2>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOption === option
            const isCorrectOption = option === currentQuestion.correct_answer

            let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-indigo-50 hover:border-indigo-300'

            if (showFeedback) {
              if (isCorrectOption) {
                btnStyle = 'bg-emerald-500 text-white border-emerald-600 shadow-md'
              } else if (isSelected) {
                btnStyle = 'bg-red-500 text-white border-red-600 shadow-md'
              } else {
                btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
              }
            }

            return (
              <button
                key={option}
                type="button"
                disabled={showFeedback}
                onClick={() => handleSelectOption(option)}
                className={`w-full p-4 rounded-2xl border text-sm font-bold text-left transition-all ${btnStyle}`}
              >
                {option}
              </button>
            )
          })}
        </div>

        {/* Feedback Section */}
        {showFeedback && (
          <div className="space-y-4 pt-2">
            <div
              className={`p-4 rounded-2xl text-xs sm:text-sm font-bold ${
                isCurrentCorrect
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  : 'bg-amber-50 text-amber-900 border border-amber-200'
              }`}
            >
              <div className="text-base mb-1">{isCurrentCorrect ? '🎉 Correct!' : '💡 Not quite!'}</div>
              <p className="font-medium text-slate-700">{currentQuestion.explanation}</p>
            </div>

            <button
              type="button"
              onClick={handleNextQuestion}
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-bold text-sm rounded-xl shadow-md transition-all"
            >
              {currentIndex + 1 === totalQuestions
                ? isSubmitting
                  ? 'Calculating Score...'
                  : 'Finish Quiz & View Results 🎉'
                : 'Next Question →'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
