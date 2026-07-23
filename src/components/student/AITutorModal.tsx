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
    Array<{ sender: 'user' | 'ai'; text: string; context?: string }>
  >([
    {
      sender: 'ai',
      text: `Hi ${displayName}! 🤖 I am your AI Tutor. Ask me anything about ${topicTitle}!`,
    },
  ])

  async function handleSend(e: React.FormEvent) {
    e.preventDefault()
    if (!question.trim() || loading) return

    const userText = question.trim()
    setQuestion('')
    setMessages((prev) => [...prev, { sender: 'user', text: userText }])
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
          userQuestion: userText,
        }),
      })

      const data = await res.json()
      if (res.ok && data.answer) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: data.answer,
            context: `${data.curriculumContext.level} (${data.curriculumContext.country})`,
          },
        ])
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: 'Oops! I had trouble connecting to the curriculum server. Please try again! 🚀',
          },
        ])
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Oops! Network error. Please try asking again in a moment.',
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
        className="fixed bottom-6 right-6 z-40 px-5 py-3.5 bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-extrabold text-sm rounded-full shadow-2xl flex items-center space-x-2.5 transform hover:scale-105 transition-all ring-4 ring-indigo-200"
      >
        <span className="text-xl">🤖</span>
        <span>Ask AI Tutor</span>
      </button>

      {/* Modal Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white max-w-lg w-full rounded-3xl border border-slate-200 shadow-2xl flex flex-col h-[520px] overflow-hidden">
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-indigo-600 to-sky-500 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
                  🤖
                </div>
                <div>
                  <h3 className="font-extrabold text-sm">KidHubby AI Tutor</h3>
                  <p className="text-[11px] text-sky-100 font-medium">Curriculum-Aligned Learning Assistant</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center font-bold text-sm"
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
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-indigo-600 text-white font-medium rounded-br-none shadow-xs'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.context && (
                    <span className="text-[10px] text-slate-400 mt-1 font-semibold">
                      🔒 Verified Context: {m.context}
                    </span>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex items-center space-x-2 text-xs text-slate-400 font-bold p-2">
                  <span>🤖</span>
                  <span>Thinking using verified curriculum rules...</span>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex space-x-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={`Ask a question about ${topicTitle}...`}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 text-xs text-slate-900 outline-none"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow disabled:opacity-50"
              >
                Send 🚀
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
