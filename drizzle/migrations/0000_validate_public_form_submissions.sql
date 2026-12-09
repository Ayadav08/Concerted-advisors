DROP POLICY IF EXISTS "Anyone can send a contact message" ON public.contact_messages;
CREATE POLICY "Anyone can send a contact message"
  ON public.contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(btrim(name)) BETWEEN 1 AND 100
    AND char_length(email) BETWEEN 3 AND 255
    AND email ~* '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
    AND (company IS NULL OR char_length(company) <= 120)
    AND (interest IS NULL OR char_length(interest) <= 120)
    AND char_length(btrim(message)) BETWEEN 1 AND 1000
  );

DROP POLICY IF EXISTS "Anyone can submit an application" ON public.job_applications;
CREATE POLICY "Anyone can submit an application"
  ON public.job_applications FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(btrim(role)) BETWEEN 1 AND 150
    AND char_length(btrim(full_name)) BETWEEN 2 AND 100
    AND char_length(email) BETWEEN 3 AND 255
    AND email ~* '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
    AND char_length(btrim(phone)) BETWEEN 6 AND 20
    AND char_length(btrim(college)) BETWEEN 2 AND 150
    AND CASE
      WHEN passout_year ~ '^[0-9]{4}$'
        THEN passout_year::integer BETWEEN 1970 AND 2035
      ELSE false
    END
    AND char_length(btrim(qualification)) BETWEEN 2 AND 120
    AND (current_company IS NULL OR char_length(current_company) <= 150)
    AND experience IN ('Fresher', '0-1 years', '1-3 years', '3-5 years', '5-8 years', '8+ years')
    AND notice_period IN ('Immediate', '15 days', '30 days', '60 days', '90 days')
    AND char_length(btrim(preferred_language)) BETWEEN 1 AND 120
    AND (linkedin IS NULL OR char_length(linkedin) <= 255)
    AND (portfolio IS NULL OR char_length(portfolio) <= 255)
    AND (cover_letter IS NULL OR char_length(cover_letter) <= 1500)
  );