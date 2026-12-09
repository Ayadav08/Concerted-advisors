ALTER TABLE public.job_applications ADD COLUMN resume_path text, ADD COLUMN resume_url text;

CREATE POLICY "Anyone can upload a resume"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'resumes');
