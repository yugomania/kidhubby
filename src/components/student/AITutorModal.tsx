'use client'

import { useState } from 'react'

interface AITutorModalProps {
  childId: string
  displayName: string
  subjectId: string
  topicId: string
  lessonId?: string
  topicTitle: string
}

export function AITutorModal({
  childId,
  displayName,
  subjectId,
  topicId,
  lessonId,
  topicTitle,
}: AITutorModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<
    Array<{ sender: 'user' | 'ai'; text: string; context?: string; isSafety?: boolean }>
  >([
    {
      sender: 'ai',
      text: `Hi ${displayName}! 🤖 I'm Tutor Sparky! Ask me anything about ${topicTitle}, or ask for a fun example!`,
    },
  ])

  const quickPrompts = [
    `Can you give me an example for ${topicTitle}?`,
    `Why is this topic important in real life?`,
    `How do I earn 10 stars on this lesson?`,
  ]

  async function handleSend(questionText?: string) {
    const textToSend = (questionText || question).trim()
    if (!textToSend || loading) return

    setQuestion('')
    setMessages((prev) => [...prev, { sender: 'user', text: textToSend }])
    setLoading(true)

    try {
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId,
          subjectId,
          topicId,
          lessonId,
          userQuestion: textToSend,
        }),
      })

      const data = await res.json()
      if (res.ok && data.answer) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: data.answer,
            isSafety: data.isSafetyWarning,
            context: data.curriculumContext
              ? `${data.curriculumContext.level} (${data.curriculumContext.country})`
              : undefined,
          },
        ])
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: data.error || 'Oops! I had trouble reaching the curriculum engine. Let us try again! 🚀',
          },
        ])
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Oops! Network hiccup. Please ask again in a moment! 🌟',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Floating AI Tutor Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 px-5 py-3.5 bg-gradient-to-r from-indigo-600 via-sky-500 to-teal-400 hover:from-indigo-700 hover:to-teal-500 text-white font-black text-sm rounded-full shadow-2xl flex items-center space-x-2.5 transform hover:scale-105 transition-all ring-4 ring-indigo-200 active:scale-95"
      >
        <span className="text-2xl animate-pulse">🤖</span>
        <span>Ask Tutor Sparky</span>
      </button>

      {/* Modal Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white max-w-lg w-full rounded-3xl border-2 border-indigo-200 shadow-2xl flex flex-col h-[560px] overflow-hidden">
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-indigo-600 via-sky-500 to-teal-500 text-white flex items-center justify-between shadow-md">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shadow-inner">
                  🤖
                </div>
                <div>
                  <h3 className="font-black text-sm sm:text-base flex items-center space-x-1.5">
                    <span>KidDeck AI Tutor</span>
                    <span className="text-[10px] bg-white/30 px-2 py-0.5 rounded-full font-extrabold">Sparky</span>
                  </h3>
                  <p className="text-[11px] text-sky-100 font-medium">Curriculum-Aligned Learning Companion</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center font-black text-sm transition-colors"
                title="Close"
              >
                ✕
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] p-3.5 sm:p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-indigo-600 text-white font-semibold rounded-br-none shadow-sm'
                        : m.isSafety
                        ? 'bg-amber-50 text-amber-950 border-2 border-amber-300 rounded-bl-none shadow-sm font-bold'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm font-medium'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.context && (
                    <span className="text-[10px] text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md mt-1 font-bold border border-indigo-100">
                      🔒 Verified Framework: {m.context}
                    </span>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex items-center space-x-2 text-xs text-indigo-700 font-bold p-2 bg-indigo-50 rounded-xl w-max">
                  <span className="animate-spin">🤖</span>
                  <span>Sparky is thinking using official curriculum rules...</span>
                </div>
              )}
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center space-x-2 overflow-x-auto no-scrollbar">
              {quickPrompts.map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-[11px] font-bold rounded-xl whitespace-nowrap transition-colors border border-indigo-100 shrink-0"
                >
                  💡 {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="p-3 bg-white border-t border-slate-200 flex space-x-2"
            >
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={`Ask Sparky about ${topicTitle}...`}
                className="flex-1 px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 text-xs sm:text-sm text-slate-900 outline-none font-medium"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="px-5 py-3 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-black text-xs sm:text-sm rounded-2xl shadow-md disabled:opacity-50 transition-all flex items-center space-x-1"
              >
                <span>Ask</span>
                <span>🚀</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

