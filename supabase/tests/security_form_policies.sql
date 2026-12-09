WITH policies AS (
  SELECT
    tablename,
    lower(coalesce(with_check, '')) AS predicate
  FROM pg_policies
  WHERE schemaname = 'public'
    AND tablename IN ('contact_messages', 'job_applications')
    AND cmd = 'INSERT'
), checks AS (
  SELECT
    'Contact submissions reject unchecked inserts' AS test_name,
    coalesce(bool_and(
      predicate NOT IN ('true', '(true)')
      AND predicate LIKE '%name%'
      AND predicate LIKE '%email%'
      AND predicate LIKE '%message%'
      AND predicate LIKE '%1000%'
    ), false) AS passed
  FROM policies
  WHERE tablename = 'contact_messages'
  UNION ALL
  SELECT
    'Job applications enforce form limits and choices',
    coalesce(bool_and(
      predicate NOT IN ('true', '(true)')
      AND predicate LIKE '%full_name%'
      AND predicate LIKE '%email%'
      AND predicate LIKE '%passout_year%'
      AND predicate LIKE '%1970%'
      AND predicate LIKE '%2035%'
      AND predicate LIKE '%experience%'
      AND predicate LIKE '%notice_period%'
      AND predicate LIKE '%1500%'
    ), false)
  FROM policies
  WHERE tablename = 'job_applications'
)
SELECT test_name, passed
FROM checks
ORDER BY test_name;