# Kids Learning Platform — Master Specification v2
### Curriculum-Driven Audit & Upgrade

**Source documents audited:** `README.md`, `PROJECT_PLAN.md`, `CURRICULUM_STRUCTURE.md`
**Research grounding:** NERDC (nerdc.gov.ng) Basic Education Curriculum offerings for Primary 1–3 and 4–6; GOV.UK National Curriculum framework for Key Stages 1–2 (England).

---

## A. Executive Summary

**What's good.** The three source documents already get the two things most platforms in this space get wrong: they refuse to equate Nigeria and England curricula, and they insist on database-driven content instead of hard-coded lessons. `CURRICULUM_STRUCTURE.md`'s Nigerian subject lists match NERDC's actual Basic Education Curriculum Offering (English Studies, Mathematics, Nigerian Language, Basic Science(+Technology at P4–6), PHE, CRS/IS, Nigerian History, Social & Citizenship Studies, CCA, Arabic optional) — this is correct, not guessed. The England subject list is directionally right too, though it's missing Religious Education, which is statutory in England even though it isn't part of the National Curriculum itself (it's set by locally agreed syllabuses) — worth a note so it isn't silently dropped.

**What's missing.** The three documents describe a *container* (levels → subjects → topics → lessons → quizzes) but not a *teaching sequence*. There's no term/period concept, no distinction between "the official curriculum objective" and "the platform's lesson," no video or poem architecture, and no explicit mechanism to stop a Primary 1 child from ever seeing Primary 5 content or a Nigeria child from seeing England content beyond "don't hard-code it." Those are exactly the gaps this spec closes.

**What must change.** The hierarchy needs a `terms` and `learning_objectives` layer inserted between `levels`/`subjects` and `topics`/`lessons`, so every lesson traces back to something an authority actually specified — not something the platform invented. Curriculum context resolution needs to move from "the frontend requests the right thing" to "the backend derives it from the child's profile and refuses anything else."

**What should be removed or postponed.** AI tutor, video curation, and poem libraries are all correctly deferred in the source docs' Version 2+ roadmap — keep them there. Don't build the `curriculum_mappings` table (Nigeria↔England equivalence) until at least one full pathway is live end-to-end; it's a nice-to-have that invites exactly the kind of false equivalence the docs already warn against.

---

## B. Curriculum Architecture (Revised)

The existing hierarchy (Country → Pathway → Level → Subject → Topic → Lesson → Activity → Quiz → Question) is a **content container**. It doesn't answer "why does this lesson exist" or "what should this child learn next." The revised hierarchy adds two layers and separates four *kinds* of thing that the original spec treats as one:

```
Country
  └─ Curriculum Framework           (e.g. NERDC Basic Education Curriculum; England National Curriculum)
       └─ Level                     (Primary 2; Year 2)
            └─ Subject               (Mathematics)
                 └─ Term             (Term 1 / Term 2 / Term 3 — Nigeria; or an internal pacing unit for England,
                                       since the England National Curriculum is NOT legally divided into terms —
                                       see note below)
                      └─ Strand/Topic       (Number → Addition)
                           └─ Learning Objective   (verbatim or closely paraphrased from the official curriculum)
                                └─ Platform Lesson       (child-friendly content the platform authored)
                                     ├─ Resources: Video / Poem / Story / Activity / Game
                                     └─ Quiz → Questions
```

**Four distinct content types — never collapse these into one "content" blob:**

| Type | What it is | Who creates it | Source of truth? |
|---|---|---|---|
| Official curriculum requirement | What NERDC / DfE actually specifies | The education authority | Yes — this is ground truth |
| Scheme of work | A term-by-term teaching sequence derived from the requirement | Platform curriculum team (research-based) | No — traceable to (1) |
| Platform lesson | The actual child-facing lesson | Platform content team, optionally AI-assisted | No — must map to (2)/(1) |
| Supplementary resource | Video, poem, story, game, worksheet | Curated/licensed/original | No — attached to (3) |

**Nigeria/England term note:** NERDC's Basic Education Curriculum is organized by subject and level, and Nigerian schools conventionally teach it across three terms per session — but that termly breakdown is a *school-level scheduling convention*, not something NERDC prescribes topic-by-topic in the public curriculum documents. England's National Curriculum (GOV.UK) is organized by Key Stage (KS1 = Years 1–2, KS2 = Years 3–6) with no legal term structure at all — individual schools decide pacing. **Do not present a fabricated "official" term-by-term scheme for either country.** Model `terms` as a platform-level pacing construct (`is_official = false` by default) so nothing implies NERDC or DfE authored the pacing.

---

## C. Curriculum Matrix (MVP scope)

| Country | Stage | Subjects (per official source) |
|---|---|---|
| Nigeria | KG / Pre-Primary | Per NERDC's One-Year Pre-Primary Education Curriculum — verify exact subject breakdown before seeding; do not assume it mirrors Primary 1–3 |
| Nigeria | Primary 1–3 | English Studies, Mathematics, Nigerian Language, Basic Science, Physical & Health Education, CRS *or* Islamic Studies, Nigerian History, Social & Citizenship Studies, Cultural & Creative Arts, Arabic (optional) — min. 9, max. 10 per NERDC's official offering |
| Nigeria | Primary 4–5 (of 4–6) | English Studies, Mathematics, Nigerian Language, Basic Science *and Technology*, PHE, Basic Digital Literacy, CRS/IS, Nigerian History, Social & Citizenship Studies, CCA, Pre-Vocational Studies, French (optional), Arabic (optional) |
| England | EYFS | Per the EYFS statutory framework's seven areas of learning — not the KS1 subject list; verify separately before seeding, since EYFS is structured by "areas of learning," not subjects |
| England | Year 1–2 (KS1) | Core: English, Mathematics, Science. Foundation: Art & Design, Computing, Design & Technology, Geography, History, Music, PE. Plus Religious Education (statutory, non-National-Curriculum, locally agreed syllabus) — **add this; it was missing from the source docs.** Languages become compulsory only from KS2 (Year 3+), so do not list it as compulsory for Year 1–2 |
| England | Year 3–5 (KS2, partial) | Same as above plus Languages (compulsory from KS2) |

Treat this matrix as **provisional and re-verifiable** — it should be stored as data (a `curriculum_frameworks`/`subjects` seed), not hard-coded in components, exactly as `README.md` already insists.

---

## D. Content Architecture

```
Country → Curriculum Framework → Level → Subject → Term → Topic → Learning Objective → Lesson → Resource(s) → Quiz → Questions
```

Worked examples (illustrative structure — **subject and level placement is grounded in NERDC/GOV.UK; the specific topic wording below is a platform-authored example, not a verified official objective**, and must be replaced with a researched objective before publishing):

**Nigeria — Primary 2 — Mathematics**
```
Official curriculum requirement: NERDC Mathematics Curriculum, Primary 1–3 (subject confirmed via NERDC's
  Primary 1–3 curriculum offering; specific topic-level wording requires the source PDF)
Platform scheme of work: Term 1 → Number → Addition
Learning objective (platform-drafted, to be checked against source doc): add two 2-digit numbers with regrouping
Lesson: "Adding Two-Digit Numbers"
Resources: video (addition, age 6–7), poem ("Counting On" — original), activity (drag-and-drop counters)
Quiz: 5 questions, pass mark 70%
```

**England — Year 2 — Mathematics**
```
Official curriculum requirement: National Curriculum in England, Mathematics programme of study, Key Stage 1
Platform scheme of work: Autumn term → Number: Addition & Subtraction
Learning objective (platform-drafted, to be checked against source doc): add and subtract numbers using
  concrete objects, pictorial representations, and mentally
Lesson: "Adding Two-Digit Numbers"
Resources: video, poem, activity
Quiz: 5 questions
```

Do at least one further pair (Primary 1/Year 1, Primary 3/Year 3) before development begins — the two above establish the pattern; the remaining four are mechanical repeats of the same research-then-draft process and shouldn't block starting the DB schema.

---

## E. Video Architecture

**Attach videos to the Topic, with an optional Lesson-level override — not to the Subject.** Reasoning: a Subject (e.g. "Mathematics") is too broad for one video to explain meaningfully; a Topic ("Addition") is the right grain — narrow enough that one primary video genuinely covers it, broad enough that you don't need a separate video per micro-lesson. Lesson-level attachment stays optional for cases where a specific lesson needs a distinct video (e.g., a revision lesson).

```
lesson_videos
--------------------------------
id
topic_id            (required)
lesson_id           (nullable — set only when the video is lesson-specific)
youtube_video_id
title
description
thumbnail_url
duration_seconds
role                 enum: primary | alternative | revision
age_group
language
country
curriculum_framework_id
approval_status      enum: pending | approved | rejected | needs_review
reviewed_by
reviewed_at
last_checked_at      (for broken-link detection — see below)
link_status          enum: ok | broken | removed | replaced
created_at
updated_at
```

**Curation workflow (matches the source prompt's requirement, made concrete):**
```
Curriculum Topic → Content Manager searches/selects → internal review against age-appropriateness
  and curriculum relevance → approval_status = approved → attach to topic → visible to children
```
Children never get YouTube search or browse access — only pre-approved, embedded videos tied to a topic.

**Broken-link handling:** a scheduled job checks `youtube_video_id` availability periodically, sets `link_status`, and flags anything `broken`/`removed` for a content manager to replace — don't let a dead embed silently show to a child. This didn't exist in the source docs at all and is a real operational gap for any video-dependent product.

---

## F. Poem Architecture

**Attach a poem to the Topic (primary relationship), with optional Lesson-level attachment** — same reasoning as video: a poem about "Counting" is topic-level content; a poem written for one specific lesson variant is the exception, not the rule.

```
poems
--------------------------------
id
topic_id             (required)
lesson_id            (nullable)
title
content
age_group
language
country
curriculum_framework_id
source_type          enum: original | public_domain | licensed
license_note          (required when source_type = licensed)
status                enum: draft | approved | published
created_at
updated_at
```

**Copyright discipline:** per the source prompt's requirement, only `original`, `public_domain`, or explicitly `licensed` poems get published — no copying of copyrighted rhymes. Prioritize Nigeria Primary 1–3 and England Year 1–3 (plus EYFS/KG) since poems and rhymes do the most pedagogical work at the earliest ages. **Keep the two pools separate** — a poem written for Nigeria Primary 1 shouldn't be silently reused for England Year 1 just because the age range overlaps; if a poem is genuinely reusable across both, it needs to be explicitly tagged for both `country`/`curriculum_framework_id`, not defaulted.

---

## G. Database Recommendations

Building on `PROJECT_PLAN.md`'s Milestone 5 schema — the additions below are the minimum needed to support terms, verified objectives, and resources without overbuilding:

```
countries               id, name
curriculum_frameworks   id, country_id, name, authority (e.g. "NERDC", "DfE"), source_url
levels                  id, framework_id, name, display_order   (Primary 2 / Year 2)
subjects                id, name, description, icon
level_subjects          id, level_id, subject_id                (join table — same as source doc's design)
terms                   id, framework_id, name, display_order, is_official (boolean, default false)
topics                  id, level_subject_id, term_id, title, description, display_order
learning_objectives     id, topic_id, text, source_reference, verified (boolean), verified_by, verified_at
lessons                 id, topic_id, objective_id, title, summary, content, display_order
lesson_videos           (as in section E)
poems                   (as in section F)
activities               id, lesson_id, type, config_json
quizzes                 id, lesson_id, title, pass_percentage
questions                id, quiz_id, question_text, question_type, options, correct_answer, explanation, display_order
children                 (as in source doc's Milestone 3 — unchanged)
progress                 id, child_id, lesson_id/topic_id, status, score, stars, attempt_number, completed_at
```

**Entities to combine, not add separately:** `activities` can live as a typed sub-record of `lessons` rather than its own top-level curriculum tier (the source's original hierarchy listed it as a peer of Lesson/Quiz — keep it, just don't over-normalize it into its own approval workflow like videos/poems need). Don't build `curriculum_strands` and `topics` as two separate tables yet — one `topics` table with a `parent_topic_id` for optional subtopics covers both without a premature extra layer.

**Isolation constraint (critical, addresses the source prompt's Section 20):** every query that resolves "what should this child see" must join through `children.level_subject_id` server-side — the child's level and curriculum framework, not a client-supplied filter. Enforce with Supabase Row Level Security: a policy that derives the allowed `framework_id`/`level_id` from the authenticated child's own profile row, so a client can't request `topic_id` belonging to a different level/framework even by guessing an ID.

---

## H. AI Tutor Architecture (V2 — not MVP)

Not built in V1, but the schema above should already make this possible without rework. The AI must receive resolved, verified context — never a bare subject name:

```
Backend resolves (server-side, from the child's profile + requested topic):
  country, curriculum_framework, level, subject, term, topic,
  learning_objective.text (only if verified = true), current lesson content

→ passed to AI as structured context
→ AI generates practice/explanation grounded in that objective
→ output is presented to the child as supplementary practice, not as new curriculum
→ flagged content queues for human review before being reusable for other children
```

**Do not** send the AI an unverified learning objective (`verified = false`) as ground truth — either block that path or clearly mark output as unverified/experimental until a curriculum reviewer confirms it.

---

## I. UX Recommendations

| Stage | Emphasis | Text load |
|---|---|---|
| KG / EYFS | Pictures, characters, songs, rhymes, matching, counting, colours, shapes, drag-and-drop | Minimal — near-zero reading required |
| Primary 1 / Year 1 | Phonics, simple written explanations, poems, videos, light games | Low |
| Primary 2 / Year 2 | More independent reading, problem-solving, structured quizzes | Moderate |
| Primary 3 / Year 3 | Independent learning, longer reading, revision, harder quizzes | Higher |

A topic screen for younger stages should offer the fuller mix from the source prompt (intro → visual → lesson → poem → video → game → activity → quiz → reward); older stages can drop straight to lesson → activity → quiz without every decorative element. Keep this configurable per topic rather than hard-coded per age band, since not every topic needs a poem or every subject needs a video.

---

## J. Development Roadmap

**MVP (Version 1)** — matches `PROJECT_PLAN.md`'s milestones 0–14, with these curriculum-specific additions folded in:
- Seed schema includes `terms` (non-official pacing) and `learning_objectives` (with `verified` flag) from the start, even if only a handful of objectives are hand-verified for launch.
- Ship with the small seed set already scoped in `CURRICULUM_STRUCTURE.md` §11: Nigeria Primary 1 (Mathematics, English Studies, Basic Science) and England Year 1 (Mathematics, English, Science) — but with each seeded topic's objective explicitly marked `verified: true/false` so nothing is silently presented as authoritative before it's checked.
- No videos, no poems, no AI tutor at MVP — the schema supports them later without migration pain, but content curation for video/poem approval is real ongoing labor that shouldn't block a working core loop (signup → child → curriculum → lesson → quiz → progress).

**V1.1**
- Video architecture (section E) goes live: curation workflow, approval, broken-link monitoring.
- Poem architecture (section F) goes live for KG–Primary 3 / EYFS–Year 3.
- Expand verified objectives beyond the MVP seed set.

**V2**
- AI tutor (section H), grounded in verified objectives only.
- Personalized recommendations from the progress model.
- Begin (optionally) `curriculum_mappings` for Nigeria↔England — mark every mapping `similar`/`partially_aligned`/`different`, never `equivalent`.

**V3+**
- Teacher/school accounts, classroom management (unchanged from source roadmap).
- Voice/speech, offline, native apps (unchanged from source roadmap).

**Explicitly not built until content operations can support it:** full curriculum coverage across all levels/subjects for both countries. Launching MVP with a small, verified seed and expanding deliberately is the right call already made in the source docs — this spec doesn't change that, only makes the "verified vs. not yet verified" distinction a database field instead of a launch-day hope.

---

## Audit Table

| Section | Current Quality | Problem | Recommended Change | Priority |
|---|---|---|---|---|
| Curriculum hierarchy (`CURRICULUM_STRUCTURE.md` §1) | 🟡 | Container only — no term/objective layer, no link to an official source per topic | Add `terms` and `learning_objectives` tables; every topic traces to a source | 🔴 |
| Nigeria subject lists (§2) | 🟢 | Matches NERDC's actual offering | None — keep as-is | 🟢 |
| England subject lists (§3) | 🟠 | Missing Religious Education (statutory but non-National-Curriculum); doesn't distinguish KS1 vs KS2 language requirement | Add RE; mark Languages as KS2+ only | 🟠 |
| "Do not assume identical curricula" language (multiple docs) | 🟢 | Already correctly cautious | Keep; reinforced by the four-layer content-type distinction in §B | 🟢 |
| Term/period modeling | 🔴 | Absent entirely — no way to answer "what's next" | Add `terms` as platform pacing (not official) per §B | 🔴 |
| Video requirement | 🔴 | Not present in any source doc | Add `lesson_videos` per §E | 🔴 |
| Poem requirement | 🔴 | Not present in any source doc | Add `poems` per §F | 🔴 |
| Content-type distinction (official vs. scheme vs. lesson vs. resource) | 🔴 | Docs treat "curriculum content" as one thing | Four-type table in §B | 🔴 |
| Curriculum isolation (child can't see wrong level/country content) | 🟠 | `PROJECT_PLAN.md` mentions RLS generally but not curriculum-specific isolation | Server-derived `level_id`/`framework_id` RLS policy per §G | 🔴 |
| AI tutor | 🟢 | Correctly deferred to V2 in source roadmap | Add grounding requirement (verified objectives only) for when it's built | 🟠 |
| Copyright handling for poems/videos | 🟡 | Not addressed in source docs at all | `source_type`/`license_note` fields per §F; video ID storage (not re-hosting) per §E | 🟠 |
| MVP scope discipline | 🟢 | Source docs already resist overbuilding | Keep; add "verified" flag so seed content is honestly labeled | 🟢 |

---

*This spec is a planning document, not a substitute for reading the primary sources before publishing any topic as curriculum-aligned: NERDC's Basic Education Curriculum documents (nerdc.gov.ng) and the GOV.UK National Curriculum / EYFS framework documents.*
