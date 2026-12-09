-- Reviewed against the existing shops columns: id, user_id, shop_name,
-- plan, staff_names, reviews, photo_urls, created_at. No existing rows are replaced.
BEGIN;
ALTER TABLE public.shops ADD COLUMN IF NOT EXISTS site jsonb;
ALTER TABLE public.shops ADD COLUMN IF NOT EXISTS copy jsonb;
GRANT ALL ON public.shops TO service_role;
CREATE TABLE public.shop_delivery (
 shop_id uuid PRIMARY KEY REFERENCES public.shops(id),
 owner_email text NOT NULL
);
GRANT ALL ON public.shop_delivery TO service_role;
ALTER TABLE public.shop_delivery ENABLE ROW LEVEL SECURITY;
-- Intentionally no visitor access to email recipients.
CREATE TABLE public.booking_requests (
 id uuid PRIMARY KEY,
 shop_id uuid NOT NULL REFERENCES public.shops(id),
 customer text NOT NULL,
 contact text NOT NULL,
 service text NOT NULL,
 requested_time text NOT NULL,
 is_test boolean NOT NULL DEFAULT false,
 email_id text,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.booking_requests TO authenticated;
GRANT ALL ON public.booking_requests TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners read their bookings" ON public.booking_requests FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM public.shops WHERE shops.id = shop_id AND shops.user_id = auth.uid()));
CREATE INDEX booking_requests_shop_id_idx ON public.booking_requests(shop_id);
COMMIT;
