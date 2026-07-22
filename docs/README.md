# Kids Learning Platform — Version 1

A curriculum-aligned web learning platform for children, initially supporting Nigerian and UK education pathways.

## Vision

Build a safe, engaging learning environment where children can:

- Select their country/curriculum
- Select their class/year
- Learn age-appropriate topics
- Complete interactive lessons
- Practice questions
- Take quizzes
- Earn stars and achievements
- Track learning progress

Parents can create accounts, add children, and monitor progress.

## Version 1 Scope

### Supported curriculum pathways

- Nigeria
  - Kindergarten / Pre-Primary structure
  - Primary 1–5
- United Kingdom
  - EYFS
  - Year 1–5

The curriculum content must be based on authoritative curriculum frameworks. Do not invent official curriculum claims.

### Initial MVP features

1. Landing page
2. Authentication
3. Parent account
4. Child profiles
5. Country/curriculum selection
6. Class/year selection
7. Student dashboard
8. Subject browsing
9. Topic browsing
10. Lesson pages
11. Interactive practice
12. Quizzes
13. Quiz results
14. Stars/points
15. Basic achievements
16. Progress tracking
17. Parent progress dashboard
18. Responsive design

### Not in the first MVP

- Voice tutoring
- AI tutor
- Real-time voice
- Teacher/school accounts
- Offline-first functionality
- Mobile native apps
- Payments/subscriptions
- Advanced adaptive learning

These are planned for later phases. Build the architecture so they can be added without rewriting the core application.

## Recommended Stack

- Next.js
- TypeScript
- Tailwind CSS
- Supabase
- PostgreSQL
- Supabase Auth
- Vercel

Use current stable versions and verify compatibility before installing dependencies.

## Core Data Flow

Country/Curriculum
→ Class/Year
→ Subject
→ Topic
→ Lesson
→ Practice
→ Quiz
→ Results
→ Progress

## Development Principles

- Build small, testable features.
- Keep components reusable.
- Keep curriculum data separate from UI code.
- Use database relationships rather than hard-coded curriculum logic.
- Design for accessibility and child safety.
- Do not expose private child information publicly.
- Use server-side authorization for parent-owned data.
- Never trust client-side permissions.
- Keep secrets in environment variables.
- Add loading, empty, and error states.
- Use seed data for development.
- Do not claim curriculum alignment until the source has been verified.

## Getting Started

1. Install Node.js LTS.
2. Create a Supabase project.
3. Configure environment variables.
4. Install dependencies.
5. Run database migrations.
6. Seed development curriculum data.
7. Start the development server.

Example environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Never commit secrets or service-role keys to Git.

## Project Structure

Suggested structure:

```text
src/
  app/
  components/
  features/
    auth/
    children/
    curriculum/
    lessons/
    quizzes/
    progress/
    achievements/
  lib/
    supabase/
  types/

supabase/
  migrations/
  seed/

docs/
  PROJECT_PLAN.md
  CURRICULUM_STRUCTURE.md
```

## Product Principle

The product should feel like a friendly learning world, not a digital textbook.

Keep the interface:

- Simple
- Colorful but not overwhelming
- Easy for young children
- Parent-friendly
- Mobile responsive
- Accessible

The first goal is to create a reliable learning experience, not to build every possible feature at once.
