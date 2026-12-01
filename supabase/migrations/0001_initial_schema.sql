-- PrüfungsPilot Initial Database Schema
-- Non-exposed schema for trigger functions
CREATE SCHEMA IF NOT EXISTS private_auth;
REVOKE ALL ON SCHEMA private_auth FROM PUBLIC;

-- Updated-at trigger helper
CREATE OR REPLACE FUNCTION private_auth.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 1. profiles
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  preferred_locale text NOT NULL DEFAULT 'en' CHECK (preferred_locale IN ('en', 'de')),
  target_provider text NOT NULL DEFAULT 'goethe' CHECK (target_provider IN ('goethe', 'telc', 'osd', 'dtz', 'testdaf')),
  target_level text NOT NULL DEFAULT 'b1' CHECK (target_level IN ('a1', 'a2', 'b1', 'b2', 'c1')),
  daily_vocab_goal integer NOT NULL DEFAULT 10 CHECK (daily_vocab_goal IN (3, 5, 10, 15)),
  plan_tier text NOT NULL DEFAULT 'free' CHECK (plan_tier IN ('free', 'weekly', 'monthly', 'quarterly', 'six_months', 'annual')),
  ai_credits_remaining integer NOT NULL DEFAULT 5 CHECK (ai_credits_remaining >= 0),
  daily_chat_used integer NOT NULL DEFAULT 0 CHECK (daily_chat_used >= 0),
  daily_chat_reset_date date NOT NULL DEFAULT CURRENT_DATE,
  live_speaking_seconds_used integer NOT NULL DEFAULT 0 CHECK (live_speaking_seconds_used >= 0),
  newsletter_opt_in boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

CREATE TRIGGER profiles_set_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION private_auth.set_updated_at();

-- Auto-create profile when auth.users row is inserted
CREATE OR REPLACE FUNCTION private_auth.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, newsletter_opt_in)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.email, ''),
    COALESCE((NEW.raw_user_meta_data->>'newsletter_opt_in')::boolean, false)
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION private_auth.handle_new_user() FROM PUBLIC;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION private_auth.handle_new_user();

-- 2. practice_attempts
CREATE TABLE public.practice_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  provider text NOT NULL,
  level text NOT NULL,
  skill text NOT NULL,
  teil text NOT NULL,
  question_id text NOT NULL,
  selected_answer text NOT NULL DEFAULT '',
  is_correct boolean,
  score integer,
  feedback jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX practice_attempts_user_idx ON public.practice_attempts (user_id, created_at DESC);
CREATE INDEX practice_attempts_scope_idx ON public.practice_attempts (user_id, provider, level, skill, teil);

ALTER TABLE public.practice_attempts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own practice attempts"
  ON public.practice_attempts FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own practice attempts"
  ON public.practice_attempts FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can delete own practice attempts"
  ON public.practice_attempts FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- 3. mock_exam_attempts
CREATE TABLE public.mock_exam_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  mock_test_id text NOT NULL,
  provider text NOT NULL,
  level text NOT NULL,
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed')),
  total_score integer NOT NULL DEFAULT 0 CHECK (total_score BETWEEN 0 AND 100),
  passed boolean NOT NULL DEFAULT false,
  lesen_score integer NOT NULL DEFAULT 0 CHECK (lesen_score BETWEEN 0 AND 100),
  hoeren_score integer NOT NULL DEFAULT 0 CHECK (hoeren_score BETWEEN 0 AND 100),
  schreiben_score integer NOT NULL DEFAULT 0 CHECK (schreiben_score BETWEEN 0 AND 100),
  sprechen_score integer NOT NULL DEFAULT 0 CHECK (sprechen_score BETWEEN 0 AND 100),
  duration_seconds integer NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0),
  answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  diagnostics jsonb NOT NULL DEFAULT '{}'::jsonb,
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX mock_exam_attempts_user_idx ON public.mock_exam_attempts (user_id, created_at DESC);

ALTER TABLE public.mock_exam_attempts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own mock exam attempts"
  ON public.mock_exam_attempts FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own mock exam attempts"
  ON public.mock_exam_attempts FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can update own mock exam attempts"
  ON public.mock_exam_attempts FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

-- 4. level_test_results
CREATE TABLE public.level_test_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  estimated_band text NOT NULL,
  total_correct integer NOT NULL CHECK (total_correct >= 0),
  total_questions integer NOT NULL CHECK (total_questions > 0),
  level_breakdown jsonb NOT NULL DEFAULT '{}'::jsonb,
  skill_breakdown jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX level_test_results_user_idx ON public.level_test_results (user_id, created_at DESC);

ALTER TABLE public.level_test_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anon can submit anonymous level test results"
  ON public.level_test_results FOR INSERT
  TO anon
  WITH CHECK (user_id IS NULL);

CREATE POLICY "Authenticated can submit level test results"
  ON public.level_test_results FOR INSERT
  TO authenticated
  WITH CHECK (user_id IS NULL OR user_id = (select auth.uid()));

CREATE POLICY "Users can read own level test results"
  ON public.level_test_results FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- 5. vocabulary_progress
CREATE TABLE public.vocabulary_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  word_id text NOT NULL,
  deck_id text NOT NULL,
  status text NOT NULL DEFAULT 'learning' CHECK (status IN ('new', 'learning', 'mastered')),
  bookmarked boolean NOT NULL DEFAULT false,
  correct_count integer NOT NULL DEFAULT 0 CHECK (correct_count >= 0),
  wrong_count integer NOT NULL DEFAULT 0 CHECK (wrong_count >= 0),
  last_reviewed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, word_id)
);

CREATE INDEX vocabulary_progress_user_deck_idx ON public.vocabulary_progress (user_id, deck_id);

ALTER TABLE public.vocabulary_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own vocabulary progress"
  ON public.vocabulary_progress FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own vocabulary progress"
  ON public.vocabulary_progress FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can update own vocabulary progress"
  ON public.vocabulary_progress FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can delete own vocabulary progress"
  ON public.vocabulary_progress FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- 6. custom_word_lists
CREATE TABLE public.custom_word_lists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  word_ids text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX custom_word_lists_user_idx ON public.custom_word_lists (user_id, created_at DESC);

ALTER TABLE public.custom_word_lists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own custom word lists"
  ON public.custom_word_lists FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own custom word lists"
  ON public.custom_word_lists FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can update own custom word lists"
  ON public.custom_word_lists FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can delete own custom word lists"
  ON public.custom_word_lists FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE TRIGGER custom_word_lists_set_updated_at
  BEFORE UPDATE ON public.custom_word_lists
  FOR EACH ROW
  EXECUTE FUNCTION private_auth.set_updated_at();

-- 7. vocabulary_game_scores
CREATE TABLE public.vocabulary_game_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  game_type text NOT NULL CHECK (game_type IN ('word-match', 'word-scramble', 'article-challenge', 'sentence-order')),
  level text NOT NULL,
  topic_id text NOT NULL,
  score integer NOT NULL DEFAULT 0 CHECK (score >= 0),
  best_streak integer NOT NULL DEFAULT 0 CHECK (best_streak >= 0),
  duration_seconds integer NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX vocabulary_game_scores_user_idx ON public.vocabulary_game_scores (user_id, created_at DESC);

ALTER TABLE public.vocabulary_game_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own game scores"
  ON public.vocabulary_game_scores FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own game scores"
  ON public.vocabulary_game_scores FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

-- 8. grammar_progress
CREATE TABLE public.grammar_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  collection_slug text NOT NULL,
  lesson_slug text NOT NULL,
  correct_count integer NOT NULL DEFAULT 0 CHECK (correct_count >= 0),
  total_count integer NOT NULL DEFAULT 0 CHECK (total_count >= 0),
  completed boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, lesson_slug)
);

CREATE INDEX grammar_progress_user_idx ON public.grammar_progress (user_id, collection_slug);

ALTER TABLE public.grammar_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own grammar progress"
  ON public.grammar_progress FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own grammar progress"
  ON public.grammar_progress FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can update own grammar progress"
  ON public.grammar_progress FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

CREATE TRIGGER grammar_progress_set_updated_at
  BEFORE UPDATE ON public.grammar_progress
  FOR EACH ROW
  EXECUTE FUNCTION private_auth.set_updated_at();

-- 9. notebook_entries
CREATE TABLE public.notebook_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'note' CHECK (category IN ('note', 'vocabulary', 'grammar', 'ai_explanation', 'writing')),
  tags text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX notebook_entries_user_idx ON public.notebook_entries (user_id, updated_at DESC);

ALTER TABLE public.notebook_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own notebook entries"
  ON public.notebook_entries FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own notebook entries"
  ON public.notebook_entries FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can update own notebook entries"
  ON public.notebook_entries FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can delete own notebook entries"
  ON public.notebook_entries FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE TRIGGER notebook_entries_set_updated_at
  BEFORE UPDATE ON public.notebook_entries
  FOR EACH ROW
  EXECUTE FUNCTION private_auth.set_updated_at();

-- 10. ai_chat_messages
CREATE TABLE public.ai_chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  session_type text NOT NULL CHECK (session_type IN ('drawer', 'live_teacher', 'writing_eval')),
  topic_id text,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  content text NOT NULL,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX ai_chat_messages_user_idx ON public.ai_chat_messages (user_id, session_type, created_at DESC);

ALTER TABLE public.ai_chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own ai messages"
  ON public.ai_chat_messages FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own ai messages"
  ON public.ai_chat_messages FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can delete own ai messages"
  ON public.ai_chat_messages FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- 11. submissions
CREATE TABLE public.submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  kind text NOT NULL CHECK (kind IN ('contact', 'feedback', 'issue_report', 'online_class')),
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX submissions_user_idx ON public.submissions (user_id, created_at DESC);

ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anon can create anonymous submissions"
  ON public.submissions FOR INSERT
  TO anon
  WITH CHECK (user_id IS NULL);

CREATE POLICY "Authenticated can create submissions"
  ON public.submissions FOR INSERT
  TO authenticated
  WITH CHECK (user_id IS NULL OR user_id = (select auth.uid()));

CREATE POLICY "Users can read own submissions"
  ON public.submissions FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
