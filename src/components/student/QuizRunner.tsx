'use client'

import { useState } from 'react'
import { Quiz, ChildProfile } from '@/types'
import { submitQuizAttemptAction } from '@/features/student/actions'
import { soundFX } from '@/lib/sound'
import { Confetti } from '@/components/ui/Confetti'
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
  const [showConfetti, setShowConfetti] = useState(false)

  const currentQuestion = quiz.questions[currentIndex]
  const totalQuestions = quiz.questions.length
  const questionId = currentQuestion.id
  const correctAnswer = currentQuestion.correctAnswer || currentQuestion.correct_answer || ''
  const selectedOption = selectedAnswers[questionId]

  function handleSelectOption(option: string) {
    if (showFeedback) return
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: option }))
    setShowFeedback(true)

    if (option === correctAnswer) {
      soundFX.playCorrect()
    } else {
      soundFX.playSelect()
    }
  }

  async function handleNextQuestion() {
    setShowFeedback(false)

    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      // Calculate total score
      let finalScore = 0
      quiz.questions.forEach((q) => {
        const correct = q.correctAnswer || q.correct_answer
        if (selectedAnswers[q.id] === correct) {
          finalScore += 1
        }
      })
      setScore(finalScore)

      const passThreshold = quiz.passPercentage || quiz.pass_percentage || 70
      const isPassed = Math.round((finalScore / totalQuestions) * 100) >= passThreshold

      if (isPassed) {
        setShowConfetti(true)
        soundFX.playFanfare()
      }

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

  const isCurrentCorrect = selectedOption === correctAnswer

  if (isCompleted) {
    const passThreshold = quiz.passPercentage || quiz.pass_percentage || 70
    const percentage = Math.round((score / totalQuestions) * 100)
    const passed = percentage >= passThreshold

    return (
      <div className="bg-white p-6 sm:p-12 rounded-3xl border-3 border-indigo-200 shadow-2xl max-w-2xl mx-auto text-center space-y-6 relative overflow-hidden">
        <Confetti active={showConfetti} />

        <div className="text-7xl animate-bounce">{passed ? '🏆' : '💪'}</div>

        <div className="space-y-2">
          <span className="px-4 py-1.5 bg-amber-100 text-amber-900 rounded-full text-xs font-black border border-amber-300 uppercase tracking-wide">
            Challenge Completed!
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
            {passed ? `Super Champion, ${child.display_name}!` : `Nice Effort, ${child.display_name}!`}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            {passed
              ? 'You mastered the quiz with flying colors! Your brain power leveled up!'
              : 'Great try! Practice makes perfect. You can retake the quiz anytime to earn maximum stars!'}
          </p>
        </div>

        {/* Score & Rewards Card */}
        <div className="grid grid-cols-2 gap-4 p-6 bg-gradient-to-br from-indigo-50 to-sky-50 rounded-3xl border-2 border-indigo-100">
          <div>
            <div className="text-xs text-indigo-900 font-black uppercase tracking-wider">Your Score</div>
            <div className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
              {score} / {totalQuestions}
            </div>
            <div className="text-xs font-bold text-indigo-600 mt-0.5">{percentage}% Accuracy</div>
          </div>
          <div>
            <div className="text-xs text-amber-900 font-black uppercase tracking-wider">Stars Earned</div>
            <div className="text-3xl sm:text-4xl font-black text-amber-500 mt-1">+{starsAwarded} ⭐</div>
            <div className="text-xs font-bold text-amber-700 mt-0.5">Added to your total!</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              setCurrentIndex(0)
              setSelectedAnswers({})
              setShowFeedback(false)
              setIsCompleted(false)
              setShowConfetti(false)
            }}
            className="w-full sm:w-auto px-7 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-2xl transition-all"
          >
            🔄 Retake Quiz Challenge
          </button>
          <Link
            href={`/student/${child.id}`}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-black text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all"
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
      <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-indigo-700 uppercase tracking-wider">
            {quiz.title}
          </span>
          <span className="text-xs font-black text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className="bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400 h-full transition-all duration-300 rounded-full shadow-xs"
            style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-indigo-100 shadow-xl space-y-6">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
          {currentQuestion.questionText || currentQuestion.question_text}
        </h2>

        {/* Options */}
        <div className="space-y-3.5">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOption === option
            const isCorrectOption = option === correctAnswer

            let btnStyle =
              'bg-slate-50 border-2 border-slate-200 text-slate-800 hover:bg-indigo-50 hover:border-indigo-300 shadow-xs'

            if (showFeedback) {
              if (isCorrectOption) {
                btnStyle = 'bg-emerald-500 text-white border-2 border-emerald-600 shadow-md scale-[1.01]'
              } else if (isSelected) {
                btnStyle = 'bg-red-500 text-white border-2 border-red-600 shadow-md'
              } else {
                btnStyle = 'bg-slate-50 border-2 border-slate-200 text-slate-400 opacity-60'
              }
            }

            return (
              <button
                key={option}
                type="button"
                disabled={showFeedback}
                onClick={() => handleSelectOption(option)}
                className={`w-full p-4.5 rounded-2xl text-base font-bold text-left transition-all transform active:scale-98 ${btnStyle}`}
              >
                {option}
              </button>
            )
          })}
        </div>

        {/* Feedback Section */}
        {showFeedback && (
          <div className="space-y-4 pt-2 animate-in fade-in">
            <div
              className={`p-4.5 rounded-2xl text-sm font-bold ${
                isCurrentCorrect
                  ? 'bg-emerald-50 text-emerald-950 border-2 border-emerald-300'
                  : 'bg-amber-50 text-amber-950 border-2 border-amber-300'
              }`}
            >
              <div className="text-base font-black mb-1">
                {isCurrentCorrect ? '🎉 Fantastic! Correct!' : '💡 Nice Try! Here is the explanation:'}
              </div>
              <p className="font-semibold text-slate-800">{currentQuestion.explanation}</p>
            </div>

            <button
              type="button"
              onClick={handleNextQuestion}
              disabled={isSubmitting}
              className="w-full py-4 px-6 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-black text-sm sm:text-base rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            >
              <span>
                {currentIndex + 1 === totalQuestions
                  ? isSubmitting
                    ? 'Calculating Final Score...'
                    : 'Finish Quiz & View Results 🎉'
                  : 'Next Question →'}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

