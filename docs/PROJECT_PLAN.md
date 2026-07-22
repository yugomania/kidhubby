# Project Plan — Kids Learning Platform Version 1

## 1. Product Goal

Create a working MVP that lets a parent create a child profile, select a curriculum pathway, browse age-appropriate subjects and topics, complete lessons, take quizzes, and view progress.

## 2. Roles

### Parent

Can:

- Register and sign in
- Create child profiles
- Select a child's country/curriculum
- Select class/year
- View child progress
- View quiz results

### Child

For Version 1, the child can use a child-friendly learning dashboard connected to their parent-managed profile.

Can:

- Browse assigned curriculum
- Open lessons
- Complete activities
- Take quizzes
- Earn stars
- View achievements

### Admin

The initial admin capability may be basic/internal.

Can:

- Manage curriculum records
- Manage subjects
- Manage topics
- Manage lessons
- Manage quiz questions

Do not expose admin functionality to normal users.

---

# 3. Milestones

## Milestone 0 — Project Setup

### Tasks

- Initialize Next.js + TypeScript project.
- Configure Tailwind CSS.
- Configure linting and formatting.
- Configure Git.
- Create `.env.example`.
- Add Supabase client setup.
- Create basic folder structure.
- Add README and project documentation.

### Done when

- Project installs successfully.
- Development server runs.
- Home page loads.
- No secrets are committed.

---

## Milestone 1 — Landing Page

Create:

- Header
- Hero section
- Benefits
- How it works
- Curriculum support section
- Parent call-to-action
- Footer

### Done when

- Page is responsive.
- Navigation works.
- CTA buttons lead to appropriate routes.

---

## Milestone 2 — Authentication

Implement:

- Parent sign up
- Parent sign in
- Sign out
- Protected dashboard routes
- Basic profile

Use Supabase Auth.

### Done when

- A user can create an account.
- A user can sign in/out.
- Unauthenticated users cannot access protected parent pages.

---

## Milestone 3 — Child Profiles

A parent can:

- Add a child
- Edit a child
- Select country/curriculum
- Select class/year
- View children

Suggested child fields:

- id
- parent_id
- display_name
- date_of_birth or age range
- country
- curriculum_pathway
- class_level
- avatar
- created_at

Avoid collecting unnecessary sensitive information.

### Done when

- Parent can create at least one child.
- Child appears on parent dashboard.
- Child profile is private to the owning parent.

---

## Milestone 4 — Curriculum Selection

Create a curriculum selector:

### Nigeria

- Kindergarten / Pre-Primary
- Primary 1
- Primary 2
- Primary 3
- Primary 4
- Primary 5

### UK

- EYFS
- Year 1
- Year 2
- Year 3
- Year 4
- Year 5

Do not assume that Nigerian classes and UK year groups are officially equivalent. Store them as separate curriculum levels.

### Done when

- Parent can select a pathway and level.
- Dashboard shows the selected pathway.
- Curriculum data is loaded dynamically.

---

## Milestone 5 — Curriculum Database

Create relationships:

```text
curriculum_pathways
    ↓
levels
    ↓
subjects
    ↓
topics
    ↓
lessons
    ↓
activities
    ↓
quizzes
    ↓
questions
```

Recommended fields:

### curriculum_pathways

- id
- country
- name
- description

### levels

- id
- pathway_id
- name
- display_order

### subjects

- id
- name
- description
- icon

### topics

- id
- level_id
- subject_id
- title
- description
- display_order

### lessons

- id
- topic_id
- title
- summary
- content
- display_order

### quizzes

- id
- lesson_id
- title
- pass_percentage

### questions

- id
- quiz_id
- question_text
- question_type
- options
- correct_answer
- explanation
- display_order

Keep curriculum content in the database.

---

## Milestone 6 — Student Dashboard

Build a child-friendly dashboard.

Show:

- Child name
- Avatar
- Current level
- Subjects
- Continue learning
- Recent achievements
- Stars
- Progress

Example:

```text
Hi, Sarah! 👋

Continue Learning
[ Mathematics ]

Your Subjects
[ English ] [ Mathematics ] [ Science ]

⭐ 120 Stars
🏆 3 Badges
```

---

## Milestone 7 — Subject and Topic Browsing

Build:

```text
Dashboard
→ Subject
→ Topics
→ Lessons
```

Each topic should show:

- Title
- Description
- Number of lessons
- Completion percentage

---

## Milestone 8 — Lesson Experience

Each lesson should include:

1. Lesson title
2. Learning objective
3. Explanation
4. Examples
5. Interactive practice
6. "Mark complete" or completion trigger
7. Link to quiz

Keep lessons suitable for the child's level.

Do not rely on long blocks of text for younger children.

---

## Milestone 9 — Quiz System

Build:

- Multiple choice questions
- Immediate feedback
- Score calculation
- Results page
- Retry option

Record:

- Child
- Quiz
- Score
- Percentage
- Attempt number
- Completed timestamp

---

## Milestone 10 — Gamification

Add:

- Stars
- Basic badges
- Lesson completion rewards

Example:

- Complete lesson: +10 stars
- Complete quiz: +20 stars
- Score 80%+: Achievement

Avoid competitive leaderboards in Version 1.

---

## Milestone 11 — Progress Tracking

Track:

- Lessons completed
- Topics completed
- Quiz scores
- Total stars
- Achievements

Show simple visual progress.

---

## Milestone 12 — Parent Dashboard

Show:

- Children
- Current curriculum
- Lessons completed
- Quiz performance
- Subject progress
- Recommended practice based on simple rules

Example:

```text
Sarah's Progress

Mathematics   80%
English       65%
Science       90%

Needs Practice:
English — Phonics
```

---

## Milestone 13 — Testing and Security

Test:

- Authentication
- Parent authorization
- Child data privacy
- Curriculum selection
- Lesson completion
- Quiz scoring
- Progress calculations
- Mobile responsiveness

Use Supabase Row Level Security.

Parents must only access their own child profiles and associated progress.

---

## Milestone 14 — Deployment

Deploy the MVP.

Recommended:

- GitHub for source control
- Vercel for web hosting
- Supabase for database/authentication

Before launch:

- Add production environment variables.
- Test authentication.
- Test database security policies.
- Test on mobile.
- Add privacy policy and terms.
- Add a clear parental consent process appropriate to the target market.
- Do not collect unnecessary children's personal information.

---

# 4. Build Order

OpenCode should follow this sequence:

```text
Setup
↓
Landing Page
↓
Authentication
↓
Parent Account
↓
Child Profiles
↓
Curriculum Selection
↓
Database
↓
Student Dashboard
↓
Subjects
↓
Topics
↓
Lessons
↓
Quizzes
↓
Gamification
↓
Progress
↓
Parent Dashboard
↓
Security Testing
↓
Deployment
```

Do not skip ahead unless the current milestone works.

---

# 5. Definition of MVP Complete

Version 1 is complete when:

- Parent can sign up.
- Parent can log in.
- Parent can create a child.
- Parent can select Nigeria or UK pathway.
- Parent can select the child's class/year.
- Child dashboard loads the correct curriculum pathway.
- Child can browse subjects.
- Child can browse topics.
- Child can complete a lesson.
- Child can take a quiz.
- Quiz results are saved.
- Stars are awarded.
- Progress is saved.
- Parent can see progress.
- Database security prevents unauthorized access.
- App works on desktop and mobile.

---

# 6. Future Roadmap

After Version 1:

### Version 1.5

- Better educational games
- More curriculum content
- Interactive stories
- Daily challenges

### Version 2

- AI tutor
- Personalized learning recommendations
- AI-generated practice with strict curriculum grounding

### Version 3

- Teacher accounts
- Classroom management
- School dashboards
- Assignments

### Version 4

- Voice learning
- Text-to-speech
- Speech recognition
- Offline learning
- Native mobile apps

### Version 5

- Additional countries
- International curriculum mapping
- Subscription plans
