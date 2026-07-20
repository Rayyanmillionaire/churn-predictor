-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Businesses (Tenants)
CREATE TABLE public.businesses (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    auth_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    owner_email TEXT NOT NULL UNIQUE,
    plan_tier TEXT DEFAULT 'free',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Customers
CREATE TABLE public.customers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    business_id UUID REFERENCES public.businesses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT,
    join_date DATE,
    plan_type TEXT,
    last_visit_date DATE,
    last_payment_date DATE,
    total_visits INTEGER DEFAULT 0,
    total_payments_made INTEGER DEFAULT 0,
    status TEXT DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Predictions
CREATE TABLE public.predictions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    customer_id UUID REFERENCES public.customers(id) ON DELETE CASCADE,
    risk_score INTEGER NOT NULL, -- 0-100
    risk_level TEXT NOT NULL, -- Low, Medium, High
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Contact Log
CREATE TABLE public.contact_log (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    customer_id UUID REFERENCES public.customers(id) ON DELETE CASCADE,
    contacted_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    note TEXT,
    outcome TEXT -- renewed, churned, no_response
);

-- Row Level Security (RLS) Setup

ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_log ENABLE ROW LEVEL SECURITY;

-- Business Policy
CREATE POLICY "Users can only view their own business"
ON public.businesses FOR ALL
USING (auth_id = auth.uid());

-- Customer Policy
CREATE POLICY "Users can view customers of their business"
ON public.customers FOR ALL
USING (business_id IN (
  SELECT id FROM public.businesses WHERE auth_id = auth.uid()
));

-- Predictions Policy
CREATE POLICY "Users can view predictions of their customers"
ON public.predictions FOR ALL
USING (customer_id IN (
  SELECT id FROM public.customers WHERE business_id IN (
    SELECT id FROM public.businesses WHERE auth_id = auth.uid()
  )
));

-- Contact Log Policy
CREATE POLICY "Users can manage contact logs of their customers"
ON public.contact_log FOR ALL
USING (customer_id IN (
  SELECT id FROM public.customers WHERE business_id IN (
    SELECT id FROM public.businesses WHERE auth_id = auth.uid()
  )
));

-- Trigger to create a business tenant when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.businesses (auth_id, name, owner_email)
  VALUES (new.id, 'My Business', new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
