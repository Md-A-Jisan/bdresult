-- ============================================================================
-- 0004: Index/Noindex control table, contact form inbox, and data fixes
-- Run once:  npx wrangler d1 execute bdresult_db --remote --file=migrations/0004_seo_index_contact_fixes.sql
-- (The two tables are also auto-created by the worker on first use, so this file is safe to re-run.)
-- ============================================================================

CREATE TABLE IF NOT EXISTS seo_index_overrides (
  path TEXT PRIMARY KEY,
  robots TEXT NOT NULL CHECK (robots IN ('index','noindex')),
  note TEXT,
  updated_by_admin_id INTEGER,
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT,
  page_url TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  ip_hash TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_contact_messages_ip ON contact_messages (ip_hash, created_at);

-- Khulna Zilla School was founded in 1885 (Banglapedia / Wikipedia).
UPDATE institutions
   SET established_year = 1885, updated_at = datetime('now')
 WHERE name_en LIKE '%Khulna Zilla School%' OR name_en LIKE '%Khulna Zila School%' OR name_bn LIKE '%খুলনা জিলা স্কুল%';

-- Philipnagar: the long article /philipnagar-high-school/ is the main page, so the thin directory
-- profile is kept for visitors but not indexed (change any time in Admin → 17).
INSERT INTO seo_index_overrides (path, robots, note)
VALUES ('/institution/philipnagar-high-school-kushtia/', 'noindex', 'duplicate of /philipnagar-high-school/')
ON CONFLICT(path) DO UPDATE SET robots = excluded.robots, note = excluded.note, updated_at = datetime('now');

-- ---------------------------------------------------------------------------
-- Helper queries (read-only; run separately if you want to look):
-- 1) Profiles whose admission text is copied on several schools (shown as a guide link now):
--    SELECT COUNT(*) AS n, substr(admission_info_bn, 1, 60) AS starts_with
--      FROM institutions WHERE admission_info_bn IS NOT NULL AND admission_info_bn <> ''
--     GROUP BY admission_info_bn HAVING n > 1 ORDER BY n DESC;
-- 2) Possible duplicate institutions (same EIIN or similar name):
--    SELECT eiin, COUNT(*) n, group_concat(slug, ' | ') FROM institutions WHERE eiin <> '' GROUP BY eiin HAVING n > 1;
--    SELECT slug, name_bn, eiin, established_year FROM institutions WHERE name_en LIKE '%Philipnagar%' OR name_bn LIKE '%ফিলিপনগর%';
-- ---------------------------------------------------------------------------
