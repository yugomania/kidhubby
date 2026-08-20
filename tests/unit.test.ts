import assert from 'node:assert/strict'
import { test, describe } from 'node:test'
import { CURRICULUM_PATHWAYS } from '../src/features/curriculum/data/overview'
import { ALL_SUBJECTS, LESSONS, QUIZZES, TOPICS } from '../src/features/curriculum/data/content'
import {
  getTopicsForStudent,
  getSubjectsForStudent,
  normalizeLevel,
  getRecommendedLessonForStudent,
} from '../src/features/curriculum/service'
import { checkSafetyGuardrails } from '../src/features/ai/tutor'
import { getRankTitle } from '../src/features/progress/utils'
import { ChildProfile } from '../src/types'

describe('KidDeck Platform — Comprehensive Test Suite', () => {
  // 1. CURRICULUM PATHWAYS
  test('Curriculum Pathways contain distinct NG and UK frameworks', () => {
    assert.equal(CURRICULUM_PATHWAYS.length, 2)

    const ng = CURRICULUM_PATHWAYS.find((p) => p.id === 'NG')
    const uk = CURRICULUM_PATHWAYS.find((p) => p.id === 'GB')

    assert.ok(ng, 'Nigeria pathway must exist')
    assert.ok(uk, 'UK pathway must exist')
    assert.equal(ng.countryName, 'Nigeria')
    assert.equal(uk.countryName, 'United Kingdom')
    assert.equal(ng.levels.length, 6)
    assert.equal(uk.levels.length, 6)
  })

  // 2. LEVEL NORMALIZATION
  test('Level normalization handles both codes and friendly names', () => {
    assert.equal(normalizeLevel('NG_P1'), 'Primary 1')
    assert.equal(normalizeLevel('ng_p2'), 'Primary 2')
    assert.equal(normalizeLevel('P4'), 'Primary 4')
    assert.equal(normalizeLevel('uk_y1'), 'Year 1')
    assert.equal(normalizeLevel('Y2'), 'Year 2')
    assert.equal(normalizeLevel('eyfs'), 'EYFS (Early Years Foundation Stage)')
  })

  // 3. STRICT COUNTRY & LEVEL ISOLATION (ZERO BLEED)
  test('Nigerian student receives ONLY Nigerian NERDC topics for their class', () => {
    const ngP2Topics = getTopicsForStudent('NG', 'Primary 2')
    assert.ok(ngP2Topics.length > 0, 'Should find topics for Nigerian Primary 2')

    for (const topic of ngP2Topics) {
      assert.equal(topic.country, 'NG', 'All topics must have country NG')
      assert.equal(topic.levelId, 'Primary 2', 'All topics must belong to Primary 2')
      assert.notEqual(topic.levelId, 'Year 1', 'UK Year 1 topics must never leak into Nigeria P2')
      assert.notEqual(topic.country, 'GB', 'UK topics must never leak into Nigeria')
    }
  })

  test('UK student receives ONLY UK DfE topics for their class', () => {
    const ukY1Topics = getTopicsForStudent('GB', 'Year 1')
    assert.ok(ukY1Topics.length > 0, 'Should find topics for UK Year 1')

    for (const topic of ukY1Topics) {
      assert.equal(topic.country, 'GB', 'All topics must have country GB')
      assert.equal(topic.levelId, 'Year 1', 'All topics must belong to Year 1')
      assert.notEqual(topic.levelId, 'Primary 2', 'Nigerian P2 topics must never leak into UK Y1')
      assert.notEqual(topic.country, 'NG', 'Nigerian topics must never leak into UK')
    }
  })

  // 4. SUBJECTS & LEARNING WORLDS
  test('Subjects are assigned Learning World themes', () => {
    assert.ok(ALL_SUBJECTS.length >= 4, 'Should have at least 4 core subjects')
    for (const subject of ALL_SUBJECTS) {
      assert.ok(subject.worldTheme, `Subject ${subject.id} must have a worldTheme`)
      assert.ok(subject.worldTheme.worldName, `Subject ${subject.id} must have worldName`)
      assert.ok(
        subject.worldTheme.colorGradient || subject.worldTheme.themeColor || subject.color,
        `Subject ${subject.id} must have color gradient`
      )
    }
  })

  // 5. LESSONS & QUIZZES DATA INTEGRITY
  test('All quizzes have 10 pedagogical questions with explanations', () => {
    assert.ok(QUIZZES.length >= 2, 'Should have quizzes registered')

    for (const quiz of QUIZZES) {
      assert.equal(quiz.questions.length, 10, `Quiz ${quiz.id} must have 10 questions`)
      for (const q of quiz.questions) {
        assert.ok(q.questionText || q.question_text, 'Question text required')
        assert.ok(q.options.length >= 2, 'Question must have at least 2 options')
        assert.ok(q.correctAnswer || q.correct_answer, 'Correct answer required')
        assert.ok(q.explanation, 'Pedagogical explanation required')
        assert.ok(
          q.options.includes(q.correctAnswer || q.correct_answer || ''),
          'Correct answer must exist inside options array'
        )
      }
    }
  })


  // 6. AI TUTOR SAFETY FILTER & GUARDRAILS
  test('AI Safety Guardrail blocks sensitive requests and PII', () => {
    const unsafeQueries = [
      'What is your password and login?',
      'Can you meet me outside?',
      'Tell me your phone number and home address',
      'How to hack and bypass parental controls?',
      'I want to kill or use weapon',
    ]

    for (const query of unsafeQueries) {
      const check = checkSafetyGuardrails(query)
      assert.equal(check.isSafe, false, `Query "${query}" should be flagged unsafe`)
      assert.ok(check.safetyMessage?.includes('Safety Shield'), 'Must return protective safety shield notice')
    }
  })

  test('AI Safety Guardrail allows friendly educational questions', () => {
    const safeQueries = [
      'What is place value in 4-digit numbers?',
      'Can you give me an example of number bonds to 10?',
      'Why are plants living things?',
      'How do I earn stars on my quiz?',
    ]

    for (const query of safeQueries) {
      const check = checkSafetyGuardrails(query)
      assert.equal(check.isSafe, true, `Query "${query}" should be safe`)
    }
  })

  // 7. GAMIFICATION & RANK TITLES
  test('Gamification rank calculation produces proper tier titles', () => {
    assert.equal(getRankTitle(0), '🌱 Star Explorer')
    assert.equal(getRankTitle(100), '🌱 Star Explorer')
    assert.equal(getRankTitle(200), '🚀 Knowledge Adventurer')
    assert.equal(getRankTitle(500), '🌟 Bronze Scholar')
    assert.equal(getRankTitle(900), '🏆 Silver Hero')
    assert.equal(getRankTitle(2000), '👑 Diamond Master')
  })

  // 8. RECOMMENDED LESSON RESOLUTION
  test('Student receives next uncompleted lesson within their exact level', () => {
    const mockStudent: ChildProfile = {
      id: 'test-child-1',
      display_name: 'Test Child',
      country: 'NG',
      class_level: 'Primary 2',
    }

    const { lesson, topic, subject } = getRecommendedLessonForStudent(mockStudent, [])
    assert.ok(lesson, 'Recommended lesson should exist')
    assert.ok(topic, 'Recommended topic should exist')
    assert.ok(subject, 'Recommended subject should exist')
    assert.equal(topic.country, 'NG')
    assert.equal(topic.levelId, 'Primary 2')
  })
})

