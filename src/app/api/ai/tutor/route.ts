import { NextRequest, NextResponse } from 'next/server'
import { processAITutorQuery } from '@/features/ai/tutor'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { childId, subjectId, topicId, lessonId, userQuestion } = body

    if (!childId || !subjectId || !topicId || !userQuestion) {
      return NextResponse.json(
        { error: 'Missing required parameters: childId, subjectId, topicId, and userQuestion.' },
        { status: 400 }
      )
    }

    const result = await processAITutorQuery({
      childId,
      subjectId,
      topicId,
      lessonId,
      userQuestion,
    })

    return NextResponse.json(result)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to process AI tutor request.'
    const status = message.toLowerCase().includes('unauthorized') ? 403 : 500
    return NextResponse.json({ error: message }, { status })
  }
}

