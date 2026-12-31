CREATE TABLE public.homepage_applications (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), full_name text NOT NULL, email text NOT NULL, company text NOT NULL, application jsonb NOT NULL, qualification_score integer NOT NULL, qualification_outcome text NOT NULL);
GRANT ALL ON public.homepage_applications TO service_role;
ALTER TABLE public.homepage_applications ENABLE ROW LEVEL SECURITY;
CREATE INDEX homepage_applications_created_idx ON public.homepage_applications (created_at DESC);
CREATE TABLE public.contact_submissions (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), name text NOT NULL, email text NOT NULL, company text NOT NULL DEFAULT '', message text NOT NULL);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submissions_created_idx ON public.contact_submissions (created_at DESC);