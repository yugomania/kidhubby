# Curriculum Structure — Kids Learning Platform

## Purpose

This document defines how curriculum content should be organized in the application.

The platform initially supports two curriculum pathways:

1. Nigeria
2. United Kingdom

The curriculum system must keep these pathways separate. Shared topics may be mapped later, but the application must not claim that Nigerian and UK curricula are identical.

---

# 1. Curriculum Hierarchy

The canonical structure is:

```text
Country
  ↓
Curriculum Pathway
  ↓
Level
  ↓
Subject
  ↓
Topic
  ↓
Lesson
  ↓
Activity
  ↓
Quiz
  ↓
Question
```

Example:

```text
Nigeria
→ Nigerian Basic Education Curriculum
→ Primary 2
→ Mathematics
→ Addition
→ Adding Two-Digit Numbers
→ Practice Activity
→ Quiz
→ Questions
```

---

# 2. Nigerian Pathway

## Early Years / Pre-Primary

Use the official Nigerian early childhood/pre-primary framework as the source.

The app may present child-friendly labels such as:

- Kindergarten
- Pre-Primary

However, the exact app labels must be mapped to the official framework rather than assuming that every Nigerian school uses the same KG naming convention.

## Primary Levels

Initial target:

- Primary 1
- Primary 2
- Primary 3
- Primary 4
- Primary 5

The platform should use the current official NERDC curriculum framework as the authoritative reference.

### Primary 1–3

The current curriculum structure includes areas such as:

- English Studies
- Mathematics
- Nigerian Language
- Basic Science
- Physical and Health Education
- CRS or Islamic Studies
- Nigerian History
- Social and Citizenship Studies
- Cultural and Creative Arts
- Arabic Language where applicable/optional

### Primary 4–5

The curriculum structure includes areas such as:

- English Studies
- Mathematics
- Nigerian Language
- Basic Science and Technology
- Physical and Health Education
- Basic Digital Literacy
- CRS or Islamic Studies
- Nigerian History
- Social and Citizenship Studies
- Cultural and Creative Arts
- Pre-vocational Studies
- French where applicable/optional
- Arabic Language where applicable/optional

The exact subject availability should be configurable rather than hard-coded.

---

# 3. UK Pathway

The initial UK pathway should use the curriculum structure applicable to the selected UK nation.

For the first implementation, clearly label whether the platform is following:

- England
- Scotland
- Wales
- Northern Ireland

Do not call the entire UK curriculum a single identical curriculum.

For an initial England pathway, the structure can include:

- EYFS
- Year 1
- Year 2
- Year 3
- Year 4
- Year 5

Core subject areas can include:

- English
- Mathematics
- Science
- Computing
- History
- Geography
- Art and Design
- Design and Technology
- Physical Education
- Music
- Languages where applicable

The exact subject and topic structure must be verified against the current official framework.

---

# 4. Topic Organization

Each subject should contain topics.

Example:

```text
Primary 2
└── Mathematics
    ├── Number
    ├── Addition
    ├── Subtraction
    ├── Multiplication
    ├── Division
    ├── Fractions
    ├── Measurement
    ├── Geometry
    └── Data
```

This is an example data structure, not an official claim about the exact Nigerian Primary 2 scheme.

Official curriculum research must be completed before publishing topics as curriculum-aligned.

---

# 5. Lesson Structure

Every lesson should have:

- Lesson title
- Curriculum pathway
- Level
- Subject
- Topic
- Learning objective(s)
- Prerequisite knowledge
- Child-friendly explanation
- Examples
- Practice activity
- Quiz
- Difficulty level
- Estimated duration

Example:

```text
Country: Nigeria
Level: Primary 2
Subject: Mathematics
Topic: Addition
Lesson: Adding Two-Digit Numbers

Learning Objective:
The learner should be able to add two-digit numbers using appropriate methods.

Lesson:
[Child-friendly explanation]

Example:
23 + 14 = 37

Practice:
[Interactive question]

Quiz:
[5 questions]
```

---

# 6. Content Rules

Curriculum content must:

- Be age appropriate.
- Use simple language.
- Follow the selected curriculum pathway.
- Avoid unnecessary complexity.
- Include clear learning objectives.
- Provide practice before assessment.
- Give explanations for incorrect answers.
- Avoid giving children the answer without learning support.
- Be reviewed before publication.

---

# 7. Curriculum Source Policy

Use authoritative sources first.

### Nigeria

Primary source:

NERDC — Nigerian Educational Research and Development Council.

Use official curriculum documents where available.

### UK

Use the official government or national education authority for the selected UK nation.

For England, use GOV.UK national curriculum and EYFS framework sources.

For Scotland, Wales, and Northern Ireland, use the relevant national education authority.

Third-party schemes of work can be used for supplementary planning but should not be treated as the official curriculum.

---

# 8. Curriculum Database Design

Recommended tables:

```text
curriculum_pathways
levels
subjects
topics
lessons
activities
quizzes
questions
```

Relationships:

```text
curriculum_pathways
    1
    |
    many
levels
    1
    |
    many
topics
```

Because subjects can be shared across levels, use a level-subject relationship:

```text
levels
    ↓
level_subjects
    ↓
subjects
```

Then:

```text
level_subjects
    ↓
topics
    ↓
lessons
```

This allows:

```text
Nigeria → Primary 1 → Mathematics
UK → Year 1 → Mathematics
```

to be treated as separate curriculum placements even if they share a subject name.

---

# 9. Future Curriculum Mapping

Later, create:

```text
curriculum_mappings
```

This can map related learning objectives between:

- Nigerian Primary 1
- England Year 1

But mappings should be marked as:

- Similar
- Partially aligned
- Different

Never assume that matching class/year labels means identical curriculum requirements.

---

# 10. Content Import Strategy

Do not manually hard-code hundreds of lessons into React components.

Instead:

```text
Official Curriculum Research
        ↓
Structured Curriculum Data
        ↓
Database
        ↓
Reusable Lesson UI
        ↓
Quiz Engine
        ↓
Progress Tracking
```

This allows the same application to display content for any supported curriculum.

---

# 11. MVP Curriculum Strategy

The platform architecture should support KG/Pre-Primary through Primary 5 and UK EYFS through Year 5.

For development and testing, start with a small verified content seed:

Nigeria:
- Primary 1
- Mathematics
- English Studies
- Basic Science

UK:
- Year 1
- Mathematics
- English
- Science

Once the platform is stable, expand the database to all target levels and subjects.

Do not launch publicly claiming full curriculum coverage until the content has been reviewed and verified.
