/*
# Add multiple contacts and product gift configuration

1. Product changes
- Add `gift_condition` to `products`: the purchase condition required to receive a gift, such as “Mua từ 1kg”.
- Add `gift_product` to `products`: the gift item or packaging customers receive, such as “Tặng túi đựng hút chân không”.
- Existing products keep their data because both columns are added with empty-string defaults.

2. New Tables
- `contacts`: multiple public contact people or teams shown in the contact popup.
- `contacts.id`: uuid primary key.
- `contacts.name`: contact person or team name.
- `contacts.phone`: phone number used by the call button.
- `contacts.zalo_url`: Zalo link.
- `contacts.facebook_url`: Facebook link.
- `contacts.avatar_url`: profile image link.
- `contacts.sort_order`: display order, lower values appear first.
- `contacts.created_at`: creation timestamp.

3. Data migration
- If the old single contact in `settings` contains information and the new table is empty, copy it into one contact row.
- Existing settings data is retained for safe rollback and compatibility; the application will read contacts from the new table.

4. Security
- Enable RLS on `contacts`.
- Grant SELECT, INSERT, UPDATE, DELETE to anon and authenticated because this is a single-tenant public website whose content is managed through the existing admin screen.
- Add separate CRUD policies for the intentionally shared site content.

5. Important notes
- This migration is additive and does not remove or rename existing columns or records.
- Re-running it is safe: columns, table, policies, and the migrated contact are guarded against duplication.
*/

ALTER TABLE products ADD COLUMN IF NOT EXISTS gift_condition text NOT NULL DEFAULT '';
ALTER TABLE products ADD COLUMN IF NOT EXISTS gift_product text NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL DEFAULT '',
  zalo_url text NOT NULL DEFAULT '',
  facebook_url text NOT NULL DEFAULT '',
  avatar_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON contacts TO anon, authenticated;

DROP POLICY IF EXISTS "contacts_select" ON contacts;
CREATE POLICY "contacts_select" ON contacts FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "contacts_insert" ON contacts;
CREATE POLICY "contacts_insert" ON contacts FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "contacts_update" ON contacts;
CREATE POLICY "contacts_update" ON contacts FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "contacts_delete" ON contacts;
CREATE POLICY "contacts_delete" ON contacts FOR DELETE TO anon, authenticated USING (true);

INSERT INTO contacts (name, phone, zalo_url, facebook_url, avatar_url, sort_order)
SELECT
  COALESCE(data->>'name', ''),
  COALESCE(data->>'phone', ''),
  COALESCE(data->>'zalo_url', ''),
  COALESCE(data->>'facebook_url', ''),
  COALESCE(data->>'avatar_url', ''),
  1
FROM settings
WHERE id = 1
  AND data <> '{}'::jsonb
  AND NOT EXISTS (SELECT 1 FROM contacts);