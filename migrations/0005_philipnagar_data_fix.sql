-- ============================================================================
-- 0005: Philipnagar High School — correct EIIN and founding year (confirmed by site owner)
-- Run once:  npx wrangler d1 execute bdresult_db --remote --file=migrations/0005_philipnagar_data_fix.sql
-- ============================================================================
UPDATE institutions
   SET eiin = '117509', established_year = 1953, updated_at = datetime('now')
 WHERE slug = 'philipnagar-high-school-kushtia';
