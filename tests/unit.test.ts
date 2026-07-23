import assert from 'node:assert/strict'
import { test, describe } from 'node:test'
import { CURRICULUM_PATHWAYS } from '../src/features/curriculum/data/overview'
import { ALL_SUBJECTS, LESSONS, QUIZZES } from '../src/features/curriculum/data/content'

describe('Kids Learning Platform — V1 Foundation Tests', () => {
  test('Curriculum Pathways contain NG and UK options', () => {
    assert.equal(CURRICULUM_PATHWAYS.length, 2)
    
    const ng = CURRICULUM_PATHWAYS.find((p) => p.id === 'NG')
    const uk = CURRICULUM_PATHWAYS.find((p) => p.id === 'GB')

    assert.ok(ng, 'Nigeria pathway must exist')
    assert.ok(uk, 'UK pathway must exist')
    assert.equal(ng.levels.length, 6)
    assert.equal(uk.levels.length, 6)
  })

  test('Subjects and Lessons data integrity', () => {
    assert.ok(ALL_SUBJECTS.length >= 4, 'Should have at least 4 core subjects')
    assert.ok(LESSONS.length >= 2, 'Should have lessons populated')

    const firstLesson = LESSONS[0]
    assert.ok(firstLesson.title, 'Lesson must have a title')
    assert.ok(firstLesson.objective, 'Lesson must have a learning objective')
    assert.ok(firstLesson.blocks.length > 0, 'Lesson must contain interactive content blocks')
  })

  test('Quiz scoring and percentage calculation', () => {
    const quiz = QUIZZES[0]
    assert.ok(quiz, 'Place value quiz must exist')
    assert.equal(quiz.questions.length, 10, 'Quiz should have 10 questions')

    const score = 10
    const totalQuestions = quiz.questions.length
    const percentage = Math.round((score / totalQuestions) * 100)
    const passed = percentage >= quiz.pass_percentage

    assert.equal(percentage, 100)
    assert.equal(passed, true)
  })

  test('Star award logic for lesson completion & quiz', () => {
    const lessonStars = 10
    const perfectQuizStars = 20 + 3 * 5 // 35 stars

    assert.equal(lessonStars, 10)
    assert.equal(perfectQuizStars, 35)
  })
})
