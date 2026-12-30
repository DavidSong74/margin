-- ============================================================================
-- Migration: 019_add_journals_deleted_at.sql
-- Description: Add deleted_at column to journals table for soft deletes,
--              and create performance indexes for journal & page queries.
-- ============================================================================

-- 1. Add deleted_at column to journals table if it doesn't already exist
ALTER TABLE public.journals
  ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMPTZ DEFAULT NULL;

-- 2. Index for filtering active vs soft-deleted journals by user
CREATE INDEX IF NOT EXISTS idx_journals_user_deleted
  ON public.journals(user_id, deleted_at);

-- 3. Composite index for active page ordering and soft delete lookups
CREATE INDEX IF NOT EXISTS idx_pages_journal_deleted
  ON public.pages(journal_id, deleted_at, page_number);
