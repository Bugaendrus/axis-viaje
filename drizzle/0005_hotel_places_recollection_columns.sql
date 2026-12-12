-- Google Places recollection for lodging (12/12/2026): the matched place
-- id and the Places price level (0–4) of each hotel/pousada, written by
-- the owner-triggered ownerRefreshPlacesRatings action with target
-- "hospedagens". The standalone server also applies these in place via
-- ensureTables (server/src/db.ts).
ALTER TABLE hotels ADD COLUMN IF NOT EXISTS price_level INTEGER;
--> statement-breakpoint
ALTER TABLE hotels ADD COLUMN IF NOT EXISTS places_id TEXT;
