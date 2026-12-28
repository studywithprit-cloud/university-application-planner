-- Apply after creating the planner tables with UUID user_id columns.
BEGIN;
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['checklist_items','deadlines','offers_log','private_notes',
    'progress_data','study_tracker','university_comparisons']
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('DROP POLICY IF EXISTS planner_owner ON public.%I', t);
    EXECUTE format('DROP POLICY IF EXISTS planner_limits ON public.%I', t);
    EXECUTE format('CREATE POLICY planner_owner ON public.%I FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id)', t);
    EXECUTE format('CREATE POLICY planner_limits ON public.%I AS RESTRICTIVE FOR ALL TO public USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id)', t);
  END LOOP;
END $$;
COMMIT;
