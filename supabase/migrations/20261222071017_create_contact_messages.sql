/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - visitor's name from the contact form
  - `email` (text, not null) - visitor's email address
  - `enquiry_type` (text, not null) - type of enquiry selected in the form
  - `message` (text, not null) - the visitor's message
  - `created_at` (timestamp, defaults to now)

2. Security
- Enable Row Level Security on `contact_messages`.
- Grant INSERT to `anon` and `authenticated` so the public contact form (which uses
  the anon key, with no sign-in) can submit messages.
- Grant SELECT to `anon` and `authenticated` so the form can read back the inserted row.
- Insert-only design: visitors can only ADD messages, never read other people's
  messages, change or delete them.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  enquiry_type text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_contact_messages" ON contact_messages;
CREATE POLICY "anon_select_contact_messages"
ON contact_messages FOR SELECT
TO anon, authenticated
USING (false);
