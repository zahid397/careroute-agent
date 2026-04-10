CREATE TABLE public.trips (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  origin text NOT NULL,
  destination text NOT NULL,
  route_choice text,
  safety_score integer,
  status text DEFAULT 'active',
  guardian_name text,
  guardian_phone text,
  sos_triggered boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE public.community_reports (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  type text NOT NULL,
  area text NOT NULL,
  description text,
  severity text DEFAULT 'medium',
  votes integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE public.guardian_alerts (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  trip_id uuid,
  alert_type text,
  message text,
  guardian_name text,
  guardian_phone text,
  status text DEFAULT 'sent',
  sent_at timestamptz DEFAULT now()
);

CREATE TABLE public.ai_briefs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  brief_data jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guardian_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_briefs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_all_trips" ON public.trips FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "public_all_community_reports" ON public.community_reports FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "public_all_guardian_alerts" ON public.guardian_alerts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "public_all_ai_briefs" ON public.ai_briefs FOR ALL USING (true) WITH CHECK (true);