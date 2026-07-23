-- Migration: Curriculum Schema and Progress Tracking for Kids Learning Platform

-- 1. Curriculum Pathways Table
CREATE TABLE IF NOT EXISTS public.curriculum_pathways (
  id TEXT PRIMARY KEY,
  country TEXT NOT NULL CHECK (country IN ('NG', 'GB')),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Curriculum Levels Table (e.g. Primary 1, Year 1, EYFS)
CREATE TABLE IF NOT EXISTS public.levels (
  id TEXT PRIMARY KEY,
  pathway_id TEXT NOT NULL REFERENCES public.curriculum_pathways(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Subjects Table (e.g. Mathematics, English Studies, Basic Science)
CREATE TABLE IF NOT EXISTS public.subjects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT '📚',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Topics Table
CREATE TABLE IF NOT EXISTS public.topics (
  id TEXT PRIMARY KEY,
  level_id TEXT NOT NULL REFERENCES public.levels(id) ON DELETE CASCADE,
  subject_id TEXT NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Lessons Table
CREATE TABLE IF NOT EXISTS public.lessons (
  id TEXT PRIMARY KEY,
  topic_id TEXT NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content JSONB NOT NULL, -- Rich interactive lesson blocks
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Quizzes Table
CREATE TABLE IF NOT EXISTS public.quizzes (
  id TEXT PRIMARY KEY,
  lesson_id TEXT NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  pass_percentage INT NOT NULL DEFAULT 70,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Questions Table
CREATE TABLE IF NOT EXISTS public.questions (
  id TEXT PRIMARY KEY,
  quiz_id TEXT NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type TEXT NOT NULL DEFAULT 'multiple_choice',
  options JSONB NOT NULL, -- Array of string options or { id, label }
  correct_answer TEXT NOT NULL,
  explanation TEXT,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Child Progress Table
CREATE TABLE IF NOT EXISTS public.child_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('in_progress', 'completed')),
  stars_earned INT NOT NULL DEFAULT 10,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(child_id, lesson_id)
);

-- 9. Quiz Attempts Table
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES public.children(id) ON DELETE CASCADE,
  quiz_id TEXT NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  score INT NOT NULL,
  total_questions INT NOT NULL,
  percentage INT NOT NULL,
  passed BOOLEAN NOT NULL DEFAULT true,
  stars_awarded INT NOT NULL DEFAULT 20,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS on Public Schema Tables
ALTER TABLE public.curriculum_pathways ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.child_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;

-- Public Read Policies for Curriculum Content
CREATE POLICY "Allow public read access for curriculum_pathways" ON public.curriculum_pathways FOR SELECT USING (true);
CREATE POLICY "Allow public read access for levels" ON public.levels FOR SELECT USING (true);
CREATE POLICY "Allow public read access for subjects" ON public.subjects FOR SELECT USING (true);
CREATE POLICY "Allow public read access for topics" ON public.topics FOR SELECT USING (true);
CREATE POLICY "Allow public read access for lessons" ON public.lessons FOR SELECT USING (true);
CREATE POLICY "Allow public read access for quizzes" ON public.quizzes FOR SELECT USING (true);
CREATE POLICY "Allow public read access for questions" ON public.questions FOR SELECT USING (true);

-- Parent Authorization Policies for Child Progress
CREATE POLICY "Parents can view progress of own children" ON public.child_progress
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.children
      WHERE public.children.id = child_progress.child_id
      AND public.children.parent_id = auth.uid()
    )
  );

CREATE POLICY "Parents can insert progress for own children" ON public.child_progress
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.children
      WHERE public.children.id = child_progress.child_id
      AND public.children.parent_id = auth.uid()
    )
  );

CREATE POLICY "Parents can view quiz attempts of own children" ON public.quiz_attempts
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.children
      WHERE public.children.id = quiz_attempts.child_id
      AND public.children.parent_id = auth.uid()
    )
  );

CREATE POLICY "Parents can insert quiz attempts for own children" ON public.quiz_attempts
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.children
      WHERE public.children.id = quiz_attempts.child_id
      AND public.children.parent_id = auth.uid()
    )
  );
