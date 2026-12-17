-- Add the unit field as nullable so existing stock values can be split first.
ALTER TABLE "Foods" ADD COLUMN "quantity_unit" TEXT;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM "Foods"
    WHERE btrim("available_quantity") !~ '^[[:space:]]*[0-9]+[[:space:]]+.+$'
  ) THEN
    RAISE EXCEPTION 'Cannot split Foods.available_quantity; expected values like "24 portions".';
  END IF;
END $$;

-- Convert values such as "24 portions" into 24 and "portions".
UPDATE "Foods"
SET
  "quantity_unit" = btrim(substring("available_quantity" FROM '^[0-9]+[[:space:]]+(.+)$')),
  "available_quantity" = substring("available_quantity" FROM '^[[:space:]]*([0-9]+)');

ALTER TABLE "Foods"
  ALTER COLUMN "available_quantity" TYPE INTEGER USING "available_quantity"::INTEGER,
  ALTER COLUMN "quantity_unit" SET NOT NULL;
