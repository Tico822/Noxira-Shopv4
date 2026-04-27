-- ============================================
-- CONFIGURATION SUPABASE POUR SHOPBOT V2
-- ============================================
-- Copie et colle ce code dans l'éditeur SQL de Supabase
-- (Dashboard Supabase > SQL Editor > New Query)

-- 1. ACTIVER L'EXTENSION UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABLE DES BOUTIQUES
CREATE TABLE IF NOT EXISTS shops (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  owner_id UUID NOT NULL,
  settings JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. TABLE DES UTILISATEURS
-- Note: On utilise auth.users de Supabase pour l'authentification
-- Cette table stocke les infos supplémentaires
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role_id TEXT NOT NULL DEFAULT 'client',
  is_owner BOOLEAN DEFAULT FALSE,
  shop_id UUID REFERENCES shops(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

-- 4. TABLE DES PRODUITS
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  shop_id UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  gallery TEXT[] DEFAULT ARRAY[]::TEXT[],
  stock INTEGER NOT NULL DEFAULT 0,
  price DECIMAL(10,2) NOT NULL,
  purchase_price DECIMAL(10,2) NOT NULL DEFAULT 0,
  category TEXT NOT NULL,
  private_notes TEXT,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  low_stock_threshold INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. TABLE DES CLIENTS
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  shop_id UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  address TEXT,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  notes TEXT,
  total_purchases INTEGER DEFAULT 0,
  total_spent DECIMAL(10,2) DEFAULT 0,
  loyalty_points INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_purchase TIMESTAMP WITH TIME ZONE
);

-- 6. TABLE DES VENTES
CREATE TABLE IF NOT EXISTS sales (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  shop_id UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  amount INTEGER NOT NULL,
  profit DECIMAL(10,2) NOT NULL,
  customer_name TEXT,
  customer_email TEXT,
  customer_address TEXT,
  customer_notes TEXT,
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. TABLE DES NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  shop_id UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. INDEX POUR PERFORMANCES
CREATE INDEX IF NOT EXISTS idx_products_shop ON products(shop_id);
CREATE INDEX IF NOT EXISTS idx_sales_shop ON sales(shop_id);
CREATE INDEX IF NOT EXISTS idx_customers_shop ON customers(shop_id);
CREATE INDEX IF NOT EXISTS idx_notifications_shop ON notifications(shop_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_shop ON user_profiles(shop_id);

-- 9. ROW LEVEL SECURITY (RLS)
-- Activer RLS sur toutes les tables
ALTER TABLE shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- 10. POLITIQUES DE SÉCURITÉ

-- Shops: Les utilisateurs peuvent voir leur boutique
CREATE POLICY "Users can view their shop"
  ON shops FOR SELECT
  USING (
    id IN (
      SELECT shop_id FROM user_profiles WHERE id = auth.uid()
    )
  );

-- User Profiles: Les utilisateurs peuvent voir les profils de leur boutique
CREATE POLICY "Users can view profiles in their shop"
  ON user_profiles FOR SELECT
  USING (
    shop_id IN (
      SELECT shop_id FROM user_profiles WHERE id = auth.uid()
    )
  );

-- User Profiles: Les utilisateurs peuvent mettre à jour leur propre profil
CREATE POLICY "Users can update their own profile"
  ON user_profiles FOR UPDATE
  USING (id = auth.uid());

-- Products: Les utilisateurs peuvent voir les produits de leur boutique
CREATE POLICY "Users can view products in their shop"
  ON products FOR SELECT
  USING (
    shop_id IN (
      SELECT shop_id FROM user_profiles WHERE id = auth.uid()
    )
  );

-- Products: Les utilisateurs avec permission peuvent gérer les produits
CREATE POLICY "Users can manage products in their shop"
  ON products FOR ALL
  USING (
    shop_id IN (
      SELECT shop_id FROM user_profiles WHERE id = auth.uid()
    )
  );

-- Customers: Les utilisateurs peuvent voir les clients de leur boutique
CREATE POLICY "Users can view customers in their shop"
  ON customers FOR SELECT
  USING (
    shop_id IN (
      SELECT shop_id FROM user_profiles WHERE id = auth.uid()
    )
  );

-- Customers: Les utilisateurs peuvent gérer les clients
CREATE POLICY "Users can manage customers in their shop"
  ON customers FOR ALL
  USING (
    shop_id IN (
      SELECT shop_id FROM user_profiles WHERE id = auth.uid()
    )
  );

-- Sales: Les utilisateurs peuvent voir les ventes de leur boutique
CREATE POLICY "Users can view sales in their shop"
  ON sales FOR SELECT
  USING (
    shop_id IN (
      SELECT shop_id FROM user_profiles WHERE id = auth.uid()
    )
  );

-- Sales: Les utilisateurs peuvent créer des ventes
CREATE POLICY "Users can create sales in their shop"
  ON sales FOR INSERT
  WITH CHECK (
    shop_id IN (
      SELECT shop_id FROM user_profiles WHERE id = auth.uid()
    )
  );

-- Notifications: Les utilisateurs peuvent voir les notifications de leur boutique
CREATE POLICY "Users can view notifications in their shop"
  ON notifications FOR SELECT
  USING (
    shop_id IN (
      SELECT shop_id FROM user_profiles WHERE id = auth.uid()
    )
  );

-- Notifications: Les utilisateurs peuvent gérer les notifications
CREATE POLICY "Users can manage notifications in their shop"
  ON notifications FOR ALL
  USING (
    shop_id IN (
      SELECT shop_id FROM user_profiles WHERE id = auth.uid()
    )
  );

-- 11. FONCTION POUR CRÉER UN PROFIL UTILISATEUR AUTOMATIQUEMENT
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, name, role_id, is_owner)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', 'Utilisateur'),
    'client',
    FALSE
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 12. TRIGGER POUR CRÉER LE PROFIL AUTOMATIQUEMENT
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- CONFIGURATION TERMINÉE !
-- ============================================
-- Prochaines étapes:
-- 1. Va dans Authentication > Policies
-- 2. Active "Enable email confirmations" si tu veux
-- 3. Configure les emails dans Authentication > Email Templates
-- 4. Copie ton URL et ta clé ANON dans le fichier .env
