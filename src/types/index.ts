export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  gallery: string[]; // Multiple photos
  stock: number;
  price: string;
  purchasePrice: string; // For profit calculation
  originalPrice?: string; 
  category: string;
  privateNotes: string; // Supplier notes
  lastUpdated: number;
  lowStockThreshold?: number; // Alert when stock is below this
  variants?: ProductVariant[]; // Different versions
  tags?: string[]; // Custom tags
  isBundle?: boolean; // Is this a bundle/pack
  bundleItems?: { productId: string; quantity: number }[];
}

export interface ActionLog {
  id: string;
  productId: string;
  productName: string;
  type: 'restock' | 'sale' | 'creation' | 'deletion' | 'update' | 'low_stock_alert';
  amount?: number;
  timestamp: number;
  profit?: number;
  customer?: {
    name: string;
    address: string;
    email?: string; // For tracking
    details: string;
  };
  customerId?: string; // Link to Customer
  userId?: string; // Who performed the action
  metadata?: Record<string, any>; // Additional data
}

export interface ProductVariant {
  id: string;
  name: string; // e.g., "Small", "Blue", "Premium"
  priceModifier: number; // +/- price adjustment
  stockModifier?: number; // Separate stock tracking
}

export interface Coupon {
  id: string;
  code: string;
  discount: number; // Percentage or fixed amount
  type: 'fixed' | 'percent';
  startDate?: string;
  endDate?: string;
  usageLimit?: number;
  usageCount?: number;
  minPurchase?: number;
  isActive?: boolean;
}

export interface Reminder {
  id: string;
  title: string;
  date: string;
  productId?: string;
  completed?: boolean;
  priority?: 'low' | 'medium' | 'high';
  type?: 'restock' | 'contact' | 'promotion' | 'other';
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  tags?: string[]; // VIP, Regular, New, etc.
  notes?: string;
  totalPurchases?: number;
  totalSpent?: number;
  loyaltyPoints?: number;
  createdAt: number;
  lastPurchase?: number;
}

export interface Notification {
  id: string;
  type: 'low_stock' | 'sale' | 'reminder' | 'info' | 'warning';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
  productId?: string;
  actionUrl?: string;
}

export interface Destination {
  id: string;
  profileName: string;
  botName: string;
  botAvatar: string;
  botBio: string;
  serverName: string;
  channelName: string;
  webhookUrl: string;
}

export interface ShopProfile {
  id: string;
  name: string;
  products: Product[];
  history: ActionLog[];
  destinations: Destination[];
  categories: string[];
  coupons: Coupon[];
  reminders: Reminder[];
  customers?: Customer[];
  notifications?: Notification[];
  permissions?: Permission[];
  roles?: Role[];
  users?: User[];
  emailSettings?: {
    apiKey: string;
    serviceId: string;
    templateId: string;
    enabled: boolean;
  };
  settings?: {
    lowStockThreshold: number; // Global default
    autoBackup: boolean;
    backupFrequency: 'daily' | 'weekly' | 'monthly';
    enableNotifications: boolean;
    enableLoyaltyProgram: boolean;
    loyaltyPointsPerEuro: number;
    darkMode?: boolean;
  };
  theme?: string;
  sidebarTheme?: string;
  mainTheme?: string;
  backgroundUrl?: string;
  backgroundVideoUrl?: string;
  backgroundOpacity?: number;
  backgroundEffect?: 'none' | 'snow' | 'rain' | 'stars' | 'matrix' | 'bubbles';
  currency?: string;
  roundness?: 'none' | 'small' | 'medium' | 'full';
  dashboardLayout?: 'grid' | 'list';
}

export interface Permission {
  id: string;
  name: string;
  description: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: string[]; // Array of permission IDs
  isAdmin?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // Hashed in production
  roleId: string; // Toujours un rôle (par défaut "client")
  createdAt: number;
  lastLogin?: number;
  isOwner?: boolean; // Premier utilisateur = propriétaire
}

export type View = 'dashboard' | 'create' | 'stock' | 'history' | 'stats' | 'clients' | 'settings' | 'permissions' | 'notifications' | 'analytics' | 'users';
