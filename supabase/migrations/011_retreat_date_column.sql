-- Add retreat_date column to retreat_requests table for date-specific retreats
-- This allows tracking which specific date a user selected for multi-date retreats

alter table public.retreat_requests
  add column if not exists retreat_date text;

-- Add index for filtering by retreat_date (useful for capacity counting)
create index if not exists retreat_requests_retreat_date_idx
  on public.retreat_requests (retreat_date);

-- Add composite index for source + retreat_date (useful for per-date capacity queries)
create index if not exists retreat_requests_source_date_idx
  on public.retreat_requests (source, retreat_date);
