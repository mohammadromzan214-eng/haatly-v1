ALTER TABLE orders
ADD COLUMN IF NOT EXISTS payment_transaction_id TEXT;

ALTER TABLE orders
ADD COLUMN IF NOT EXISTS payment_sender_number TEXT;