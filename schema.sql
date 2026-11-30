-- Create a private table for OAuth tokens only after implementing the TikTok OAuth callback.
-- Do not expose this table through public client-side queries.
create table if not exists public.tiktok_tokens (
  id bigint generated always as identity primary key,
  user_id text not null unique,
  access_token text not null,
  refresh_token text,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.tiktok_tokens enable row level security;
-- No public policies. Access only from trusted server code using the service-role key.
