import { getChildProfile, assertAuthorizedForChild } from '@/features/children/utils'
import {
  getSubjectById,
  getTopicById,
  getLessonById,
  getCurriculumPathway,
} from '@/features/curriculum/service'

export interface AITutorRequest {
  childId: string
  subjectId: string
  topicId: string
  lessonId?: string
  userQuestion: string
}

export interface AITutorResponse {
  answer: string
  suggestedFollowUp: string[]
  isSafetyWarning?: boolean
  curriculumContext: {
    country: string
    curriculumPathway: string
    level: string
    subjectName: string
    topicTitle: string
    lessonTitle?: string
  }
}

// ----------------------------------------------------
// SAFETY & GUARDRAILS FILTER FOR CHILDREN
// ----------------------------------------------------

const SENSITIVE_PATTERNS = [
  /\b(password|passcode|secret pin|login|credit card|bank account)\b/i,
  /\b(meet me|where do you live|home address|phone number|what is your phone|whatsapp)\b/i,
  /\b(kill|suicide|weapon|gun|knife|hate|curse|swear|stupid|idiot|dumb)\b/i,
  /\b(hack|bypass|hide from mom|hide from dad|hide from parent)\b/i,
]

export function checkSafetyGuardrails(question: string): { isSafe: boolean; safetyMessage?: string } {
  for (const pattern of SENSITIVE_PATTERNS) {
    if (pattern.test(question)) {
      return {
        isSafe: false,
        safetyMessage:
          '🛡️ KidDeck Safety Shield: Remember to always stay safe online! Never share personal secrets, passwords, addresses, or phone numbers. Let us get back to our exciting lesson adventure! 🌟',
      }
    }
  }
  return { isSafe: true }
}

export async function processAITutorQuery(req: AITutorRequest): Promise<AITutorResponse> {
  // 1. Authorization check
  await assertAuthorizedForChild(req.childId)

  // 2. Fetch authenticated child profile
  const child = await getChildProfile(req.childId)
  if (!child) {
    throw new Error('Child profile not found or unauthorized.')
  }

  // 3. Safety Guardrail Pre-Check
  const safetyCheck = checkSafetyGuardrails(req.userQuestion)
  if (!safetyCheck.isSafe && safetyCheck.safetyMessage) {
    const pathway = getCurriculumPathway(child.country)
    return {
      answer: safetyCheck.safetyMessage,
      isSafetyWarning: true,
      suggestedFollowUp: [
        'How does this lesson work?',
        'Can you give me a fun example?',
        'How many stars can I earn?',
      ],
      curriculumContext: {
        country: pathway.countryName,
        curriculumPathway: pathway.name,
        level: child.classLevelId || child.class_level_id || child.classLevel || child.class_level || 'Primary 1',
        subjectName: 'Safety Shield',
        topicTitle: 'Online Safety',
      },
    }
  }

  // 4. Resolve Curriculum Context strictly from validated registry
  const country = child.country === 'NG' ? 'Nigeria 🇳🇬' : 'United Kingdom 🇬🇧'
  const pathway = getCurriculumPathway(child.country)
  const level = child.classLevelId || child.class_level_id || child.classLevel || child.class_level || (child.country === 'NG' ? 'Primary 2' : 'Year 1')

  const subject = getSubjectById(req.subjectId)
  const subjectName = subject?.name || 'Mathematics'

  const topic = getTopicById(req.topicId)
  const topicTitle = topic?.title || 'Learning Adventure'

  const lesson = req.lessonId ? getLessonById(req.lessonId) : undefined
  const lessonTitle = lesson?.title

  // 5. Pedagogical Response Generator with strict level and syllabus boundaries
  const qLower = req.userQuestion.toLowerCase()
  let responseText = ''

  // Math: Place value, counting, thousands, number bonds
  if (qLower.includes('thousand') || qLower.includes('hundred') || qLower.includes('digit')) {
    if (level.includes('Primary 4') || level.includes('Year 4') || level.includes('Primary 5') || level.includes('Year 5')) {
      responseText = `Great mathematical question, ${child.display_name}! 🌟 In ${level} (${country}), 4-digit numbers have Thousands (Th), Hundreds (H), Tens (T), and Ones (O). For example, 4,752 has **4 Thousands** (4,000) + **7 Hundreds** (700) + **5 Tens** (50) + **2 Ones** (2)! 📦🔢`
    } else {
      responseText = `Great curiosity, ${child.display_name}! 🌟 In ${level}, we focus on Tens and Ones bundles. Thousands are super large numbers made of 10 Hundreds bundles! For your current lessons, remember 10 single cupcakes make 1 full box of Ten! 🧁`
    }
  } else if (qLower.includes('bond') || qLower.includes('make 10') || qLower.includes('pair')) {
    responseText = `Awesome question on number bonds, ${child.display_name}! 🎯 Number bonds are number pairs that join hands to make 10, like **3 + 7 = 10** or **5 + 5 = 10**! They help us add quickly in our head! 🤝`
  } else if (qLower.includes('place value') || qLower.includes('ten') || qLower.includes('one')) {
    responseText = `Super question, ${child.display_name}! 📦 Place value means where a digit sits changes how much it is worth. In **47**, the 4 is in the Tens room (worth 40) and the 7 is in the Ones room (worth 7)! 🔢`
  } else if (qLower.includes('living') || qLower.includes('plant') || qLower.includes('animal') || qLower.includes('alive')) {
    responseText = `Fantastic science inquiry, ${child.display_name}! 🌱 Living things grow, breathe air, drink water, and eat food to stay alive and healthy. Non-living objects (like toys and chairs) cannot grow by themselves! 🦁🌳`
  } else if (qLower.includes('vowel') || qLower.includes('phonics') || qLower.includes('sound') || qLower.includes('letter')) {
    responseText = `Brilliant phonics question, ${child.display_name}! 🔤 The 5 core vowel letters are **A, E, I, O, U**. Every English word needs a vowel sound to make its voice heard! In "CAT", the vowel is the short **A** sound! 🐱`
  } else if (qLower.includes('algorithm') || qLower.includes('computer') || qLower.includes('robot')) {
    responseText = `Super digital thinking, ${child.display_name}! 🤖 An **algorithm** is a list of clear step-by-step instructions. Just like a recipe tells us how to bake a yummy cake, an algorithm tells a computer exactly what to do! 💻📜`
  } else if (qLower.includes('how many stars') || qLower.includes('rewards') || qLower.includes('points') || qLower.includes('badge')) {
    responseText = `You earn **+10 Stars** for completing each lesson, and up to **+35 Stars** when you master a quiz! Keep exploring to unlock your next achievement badge! ⭐🏆`
  } else {
    responseText = `Hello ${child.display_name}! 🚀 As a ${level} learner in ${country}, discovering **${topicTitle}** is a wonderful journey! Take your time with each practice question, and feel free to ask me for hints or fun examples anytime. You're doing amazing! 🌟`
  }

  return {
    answer: responseText,
    suggestedFollowUp: [
      `Can you give me a fun example for ${topicTitle}?`,
      `How can I practice this topic?`,
      `What is the next topic after ${topicTitle}?`,
    ],
    curriculumContext: {
      country,
      curriculumPathway: pathway.name,
      level,
      subjectName,
      topicTitle,
      lessonTitle,
    },
  }
}

