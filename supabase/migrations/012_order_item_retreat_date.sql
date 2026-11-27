-- Add retreat_date to commerce_order_items metadata for per-date capacity tracking
-- Since metadata is jsonb, we don't need to add a column - we'll store it in metadata
-- This migration is for documentation purposes only

-- The retreat_date is stored in commerce_order_items.metadata->>'retreatDate'
-- No schema changes needed as metadata is already jsonb

-- Add a comment to document this usage
comment on column public.commerce_order_items.metadata is 'Includes retreatDate for multi-date retreats (e.g., new-year-features)';
