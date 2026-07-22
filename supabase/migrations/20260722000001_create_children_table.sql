-- Migration: Create children table with Row Level Security (RLS) policies
CREATE TABLE IF NOT EXISTS public.children (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  age_range TEXT,
  country TEXT NOT NULL CHECK (country IN ('NG', 'GB')),
  curriculum_pathway TEXT NOT NULL,
  class_level TEXT NOT NULL,
  avatar TEXT NOT NULL DEFAULT 'avatar_star',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.children ENABLE ROW LEVEL SECURITY;

-- Policy 1: Parents can read their own children's profiles
CREATE POLICY "Parents can select own children"
  ON public.children
  FOR SELECT
  USING (auth.uid() = parent_id);

-- Policy 2: Parents can insert their own children's profiles
CREATE POLICY "Parents can insert own children"
  ON public.children
  FOR INSERT
  WITH CHECK (auth.uid() = parent_id);

-- Policy 3: Parents can update their own children's profiles
CREATE POLICY "Parents can update own children"
  ON public.children
  FOR UPDATE
  USING (auth.uid() = parent_id);

-- Policy 4: Parents can delete their own children's profiles
CREATE POLICY "Parents can delete own children"
  ON public.children
  FOR DELETE
  USING (auth.uid() = parent_id);
