-- Riwaz Exhibition Supabase Postgres Schema
-- Note: Run this script in the Supabase SQL Editor.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Create Users Table (Custom Auth)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    phone TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'user' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create Stalls Table
CREATE TABLE IF NOT EXISTS stalls (
    id TEXT PRIMARY KEY,
    size TEXT,
    price TEXT,
    status TEXT CHECK (status IN ('available', 'booked', 'onHold')) DEFAULT 'available'
);

-- 3. Create Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    stall_id TEXT REFERENCES stalls(id),
    brand_name TEXT NOT NULL,
    owner_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    status TEXT CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Populate Stalls with Initial Data
INSERT INTO stalls (id, size, price, status) VALUES 
('A1', '10x10', '₹20,000', 'available'),
('A2', '10x10', '₹20,000', 'available'),
('A3', '10x10', '₹20,000', 'available'),
('A4', '10x10', '₹20,000', 'available'),
('A5', '10x10', '₹20,000', 'available'),
('A6', '10x10', '₹20,000', 'available'),
('B1', '12x12', '₹25,000', 'available'),
('B2', '12x12', '₹25,000', 'available'),
('B3', '12x12', '₹25,000', 'available'),
('B4', '12x12', '₹25,000', 'available'),
('B5', '12x12', '₹25,000', 'available'),
('B6', '12x12', '₹25,000', 'available')
ON CONFLICT (id) DO NOTHING;

-- Create an Initial Admin User (Password: admin123 -> Hash will need to be generated via bcrypt, but for now we insert a placeholder or let the admin register first then manually edit the DB to role = 'admin')
-- INSERT INTO users (phone, password_hash, role) VALUES ('admin', 'YOUR_BCRYPT_HASH', 'admin');

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE stalls ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- 1. Public can read stalls (e.g. for the map frontend)
CREATE POLICY "Public stalls are viewable by everyone." 
ON stalls FOR SELECT USING (true);

-- 2. Next.js Server will use the `SUPABASE_SERVICE_ROLE_KEY`.
-- The service_role automatically bypasses RLS. So no further policies are needed if all mutations and sensitive reads are done server-side via Server Actions!
