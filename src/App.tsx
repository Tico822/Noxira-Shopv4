import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Product, View, ActionLog, Coupon, Reminder, Customer, Notification, User } from './types';
import { Plus, Download, Upload } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { cn } from './utils/cn';

// Views
import { DashboardView } from './components/views/DashboardView';
import { StockView } from './components/views/StockView';
import { HistoryView } from './components/views/HistoryView';
import { CreateView } from './components/views/CreateView';
import { SettingsView } from './components/views/SettingsView';
import { StatsView } from './components/views/StatsView';
import { ClientsView } from './components/views/ClientsView';
import { NotificationsView } from './components/views/NotificationsView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { UsersManagementView } from './components/views/UsersManagementView';

// Modals
import { SaleModal } from './components/modals/SaleModal';
import { AnnounceModal } from './components/modals/AnnounceModal';
import { ProductDetailsModal } from './components/modals/ProductDetailsModal';
import { Destination } from './types';

// Auth
import { LoginScreen } from './components/auth/LoginScreen';

// Shared Components
import { ToastContainer, ToastProps } from './components/shared/Toast';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Nitro Discord 1 Mois',
    description: 'Abonnement Nitro Discord pour 1 mois. Accès à tous les avantages.',
    imageUrl: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&q=80&w=800',
    gallery: [],
    stock: 15,
    price: '9.99',
    purchasePrice: '4.50',
    privateNotes: 'Fournisseur: Discord Bulk',
    category: 'Abonnements',
    lastUpdated: Date.now()
  },
  {
    id: '2',
    name: 'Compte Steam Level 50',
    description: 'Compte Steam avec un niveau élevé et plusieurs jeux inclus.',
    imageUrl: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=800',
    gallery: [],
    stock: 3,
    price: '45.00',
    purchasePrice: '20.00',
    privateNotes: 'Acheté sur MarketPlace',
    category: 'Comptes',
    lastUpdated: Date.now()
  }
];

import { ShopProfile } from './types';

const DEFAULT_SHOP_ID = 'default-shop';

const BackgroundEffects = ({ type }: { type?: 'none' | 'snow' | 'rain' | 'stars' | 'matrix' | 'bubbles' }) => {
  if (!type || type === 'none') return null;

  const elements = Array.from({ length: type === 'stars' ? 100 : (type === 'matrix' ? 30 : type === 'bubbles' ? 40 : 60) });

  return (
    <div className="effect-container">
      {elements.map((_, i) => {
        const left = Math.random() * 100 + '%';
        const delay = Math.random() * 10 + 's';
        const opacity = 0.1 + Math.random() * 0.7;
        
        if (type === 'stars') {
          const size = (1 + Math.random() * 2) + 'px';
          const duration = (2 + Math.random() * 5) + 's';
          return (
            <div key={i} className="star shadow-[0_0_10px_white]" style={{ left, top: Math.random() * 100 + '%', width: size, height: size, opacity, '--duration': duration } as any} />
          );
        }

        if (type === 'matrix') {
          const duration = (2 + Math.random() * 4) + 's';
          const randomBinary = () => Math.random() > 0.5 ? '1' : '0';
          return (
            <div key={i} className="matrix-column" style={{ left, '--duration': duration } as any}>
              {Array.from({ length: 15 }).map(() => randomBinary()).join('\n')}
            </div>
          );
        }

        if (type === 'bubbles') {
          const size = (20 + Math.random() * 60) + 'px';
          const duration = (8 + Math.random() * 12) + 's';
          const drift = (Math.random() * 100 - 50) + 'px';
          return (
            <div
              key={i}
              className="bubble"
              style={{
                left,
                width: size,
                height: size,
                '--duration': duration,
                '--drift': drift
              } as any}
            />
          );
        }

        const duration = (type === 'snow' ? 5 + Math.random() * 10 : 0.5 + Math.random() * 1) + 's';
        const size = type === 'snow' ? (2 + Math.random() * 4) + 'px' : undefined;

        return (
          <div
            key={i}
            className={type === 'snow' ? 'snow-flake' : 'rain-drop'}
            style={{
              left,
              animationDuration: duration,
              animationDelay: delay,
              width: size,
              height: size,
              opacity
            }}
          />
        );
      })}
    </div>
  );
};

function App() {
  // Authentication State
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [view, setView] = useState<View>('dashboard');
  

  // Shops State
  const [activeShopId, setActiveShopId] = useState(() => {
    return localStorage.getItem('activeShopId') || DEFAULT_SHOP_ID;
  });

  const [shops, setShops] = useState<{ id: string, name: string }[]>(() => {
    const saved = localStorage.getItem('shops-list');
    return saved ? JSON.parse(saved) : [{ id: DEFAULT_SHOP_ID, name: 'Noxira Shop' }];
  });

  // Load current shop data
  const loadShopData = (shopId: string) => {
    const saved = localStorage.getItem(`shop-data-${shopId}`);
    const defaultPermissions = [
      { id: 'view-dashboard', name: 'Voir Tableau de Bord', description: 'Accès au tableau de bord' },
      { id: 'manage-products', name: 'Gérer Produits', description: 'Créer, modifier, supprimer des produits' },
      { id: 'manage-stock', name: 'Gérer Stock', description: 'Modifier le stock des produits' },
      { id: 'view-history', name: 'Voir Historique', description: 'Consulter l\'historique des ventes' },
      { id: 'view-stats', name: 'Voir Statistiques', description: 'Accès aux statistiques' },
      { id: 'manage-clients', name: 'Gérer Clients', description: 'Gérer les clients et leurs données' },
      { id: 'manage-settings', name: 'Gérer Paramètres', description: 'Accès aux paramètres de la boutique' },
      { id: 'manage-permissions', name: 'Gérer Permissions', description: 'Créer et modifier les rôles et permissions' },
      { id: 'create-sales', name: 'Créer Ventes', description: 'Enregistrer les ventes' },
      { id: 'view-profits', name: 'Voir Profits', description: 'Consulter les bénéfices' },
      { id: 'manage-coupons', name: 'Gérer Coupons', description: 'Créer et modifier les coupons' },
      { id: 'manage-destinations', name: 'Gérer Destinations', description: 'Configurer les webhooks Discord' },
      { id: 'announce-products', name: 'Annoncer Produits', description: 'Publier les annonces de produits' },
      { id: 'export-data', name: 'Exporter Données', description: 'Exporter les données de la boutique' },
      { id: 'import-data', name: 'Importer Données', description: 'Importer les données de la boutique' }
    ];
    
    const defaultRoles = [
      { id: 'admin', name: 'Admin', permissions: defaultPermissions.map(p => p.id), isAdmin: true },
      { id: 'seller', name: 'Vendeur', permissions: ['view-dashboard', 'manage-products', 'manage-stock', 'view-history', 'create-sales', 'view-profits', 'announce-products'], isAdmin: false },
      { id: 'viewer', name: 'Spectateur', permissions: ['view-dashboard', 'view-history', 'view-stats', 'view-profits'], isAdmin: false },
      { id: 'client', name: 'Client', permissions: ['view-dashboard', 'view-history'], isAdmin: false } // Rôle par défaut pour nouveaux users
    ];

    const defaultData = {
      products: INITIAL_PRODUCTS,
      history: [],
      categories: ['Abonnements', 'Comptes', 'Services', 'Logiciels', 'Autre'],
      destinations: [],
      coupons: [],
      reminders: [],
      customers: [],
      notifications: [],
      permissions: defaultPermissions,
      roles: defaultRoles,
      users: [],
      theme: 'default',
      roundness: 'medium',
      dashboardLayout: 'grid',
      currency: '€',
      backgroundOpacity: 0,
      settings: {
        lowStockThreshold: 5,
        autoBackup: false,
        backupFrequency: 'weekly' as const,
        enableNotifications: true,
        enableLoyaltyProgram: false,
        loyaltyPointsPerEuro: 10
      }
    };
    
    if (saved) {
      const parsedData = JSON.parse(saved);
      return { 
        ...defaultData, 
        ...parsedData,
        customers: parsedData.customers || [],
        notifications: parsedData.notifications || [],
        settings: { ...defaultData.settings, ...parsedData.settings }
      };
    }
    return defaultData;
  };

  const [shopData, setShopData] = useState<Omit<ShopProfile, 'id' | 'name'>>(() => loadShopData(activeShopId));

  // Authentication Handlers
  const handleLogin = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const users = shopData.users || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return { success: false, error: 'Email ou mot de passe incorrect' };
    }

    // Update last login
    const updatedUsers = users.map(u => 
      u.id === user.id ? { ...u, lastLogin: Date.now() } : u
    );
    setShopData(prev => ({ ...prev, users: updatedUsers }));

    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    showToast('success', 'Connexion réussie', `Bienvenue ${user.name} !`);
    
    return { success: true };
  };

  const handleRegister = async (email: string, password: string, name: string): Promise<{ success: boolean; error?: string }> => {
    const users = shopData.users || [];
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Cet email est déjà utilisé' };
    }

    // Check if this is the first user (owner)
    const isFirstUser = users.length === 0;
    
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      password, // In production, hash this!
      roleId: isFirstUser ? 'admin' : 'client', // Premier user = admin, autres = client
      isOwner: isFirstUser,
      createdAt: Date.now()
    };

    const updatedUsers = [...users, newUser];
    setShopData(prev => ({ ...prev, users: updatedUsers }));

    setCurrentUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    showToast('success', 'Inscription réussie', `Bienvenue ${name} !`);
    
    return { success: true };
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    showToast('info', 'Déconnexion', 'À bientôt !');
  };

  // User Management Handlers
  const handleChangeUserRole = (userId: string, roleId: string) => {
    const users = shopData.users || [];
    const updatedUsers = users.map(u => 
      u.id === userId ? { ...u, roleId } : u
    );
    setShopData(prev => ({ ...prev, users: updatedUsers }));
    showToast('success', 'Rôle modifié', 'Le rôle de l\'utilisateur a été mis à jour');
  };

  const handleDeleteUser = (userId: string) => {
    const users = shopData.users || [];
    const updatedUsers = users.filter(u => u.id !== userId);
    setShopData(prev => ({ ...prev, users: updatedUsers }));
    showToast('success', 'Utilisateur supprimé', 'L\'utilisateur a été supprimé');
  };

  // Check permissions
  const hasPermission = (permission: string): boolean => {
    if (!currentUser) return false;
    const role = (shopData.roles || []).find(r => r.id === currentUser.roleId);
    if (!role) return false;
    if (role.isAdmin) return true; // Admin has all permissions
    return role.permissions.includes(permission);
  };

  // Apply settings to document
  useEffect(() => {
    const theme = shopData.theme || 'default';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-round', shopData.roundness || 'medium');
  }, [shopData.theme, shopData.roundness]);

  // Sync shop data back to local storage
  useEffect(() => {
    localStorage.setItem(`shop-data-${activeShopId}`, JSON.stringify(shopData));
  }, [shopData, activeShopId]);

  useEffect(() => {
    localStorage.setItem('shops-list', JSON.stringify(shops));
  }, [shops]);

  useEffect(() => {
    localStorage.setItem('activeShopId', activeShopId);
  }, [activeShopId]);

  const handleShopChange = (id: string) => {
    setActiveShopId(id);
    const data = loadShopData(id);
    setShopData(data);
    setView('dashboard');
  };

  const handleAddShop = () => {
    const name = prompt('Nom de la nouvelle boutique :');
    if (name) {
      const newId = Math.random().toString(36).substr(2, 9);
      const newShop = { id: newId, name };
      setShops([...shops, newShop]);
      handleShopChange(newId);
    }
  };

  const handleDeleteShop = (id: string) => {
    if (shops.length <= 1) {
      alert("Vous ne pouvez pas supprimer la seule boutique restante.");
      return;
    }

    const shopToDelete = shops.find(s => s.id === id);
    if (confirm(`Êtes-vous sûr de vouloir supprimer définitivement la boutique "${shopToDelete?.name}" et TOUTES ses données ?`)) {
      // Remove shop data from storage
      localStorage.removeItem(`shop-data-${id}`);
      
      const updatedShops = shops.filter(s => s.id !== id);
      setShops(updatedShops);

      if (activeShopId === id) {
        handleShopChange(updatedShops[0].id);
      }
    }
  };

  // Extract data from current shop
  const { products, history, categories, coupons, reminders, customers = [], notifications = [] } = shopData;
  
  const setProducts = (p: Product[] | ((prev: Product[]) => Product[])) => {
    const newProducts = typeof p === 'function' ? p(products) : p;
    setShopData(prev => ({ ...prev, products: newProducts }));
  };

  const setHistory = (h: ActionLog[] | ((prev: ActionLog[]) => ActionLog[])) => {
    const newHistory = typeof h === 'function' ? h(history) : h;
    setShopData(prev => ({ ...prev, history: newHistory }));
  };

  const setCategories = (c: string[] | ((prev: string[]) => string[])) => {
    const newCategories = typeof c === 'function' ? c(categories) : c;
    setShopData(prev => ({ ...prev, categories: newCategories }));
  };

  const setCoupons = (cp: Coupon[] | ((prev: Coupon[]) => Coupon[])) => {
    const newCoupons = typeof cp === 'function' ? cp(coupons) : cp;
    setShopData(prev => ({ ...prev, coupons: newCoupons }));
  };

  const setReminders = (rm: Reminder[] | ((prev: Reminder[]) => Reminder[])) => {
    const newReminders = typeof rm === 'function' ? rm(reminders) : rm;
    setShopData(prev => ({ ...prev, reminders: newReminders }));
  };

  const setCustomers = (c: Customer[] | ((prev: Customer[]) => Customer[])) => {
    const newCustomers = typeof c === 'function' ? c(customers) : c;
    setShopData(prev => ({ ...prev, customers: newCustomers }));
  };

  const setNotifications = (n: Notification[] | ((prev: Notification[]) => Notification[])) => {
    const newNotifications = typeof n === 'function' ? n(notifications) : n;
    setShopData(prev => ({ ...prev, notifications: newNotifications }));
  };

  // Toast state
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const handleThemeChange = (theme: string) => {
    setShopData(prev => ({ ...prev, theme }));
  };

  const handleSidebarThemeChange = (sidebarTheme: string) => {
    setShopData(prev => ({ ...prev, sidebarTheme }));
  };

  const handleBackgroundChange = (backgroundUrl: string) => {
    setShopData(prev => ({ ...prev, backgroundUrl }));
  };

  const handleBackgroundVideoChange = (backgroundVideoUrl: string) => {
    setShopData(prev => ({ ...prev, backgroundVideoUrl }));
  };

  const handleBackgroundOpacityChange = (backgroundOpacity: number) => {
    setShopData(prev => ({ ...prev, backgroundOpacity }));
  };

  const handleEffectChange = (backgroundEffect: 'none' | 'snow' | 'rain' | 'stars' | 'matrix' | 'bubbles') => {
    setShopData(prev => ({ ...prev, backgroundEffect }));
  };

  const handleCurrencyChange = (currency: string) => {
    setShopData(prev => ({ ...prev, currency }));
  };

  const handlePersonalizationChange = (updates: any) => {
    setShopData(prev => ({ ...prev, ...updates }));
  };

  const deleteLog = (logId: string) => {
    if (confirm('Supprimer cette entrée de l\'historique ?')) {
      setHistory(prev => prev.filter(log => log.id !== logId));
    }
  };

  const deleteClient = (clientId: string) => {
    const customer = customers.find(c => c.id === clientId);
    if (customer && confirm(`Supprimer le client "${customer.name}" et tout son historique ?`)) {
      setCustomers(prev => prev.filter(c => c.id !== clientId));
      setHistory(prev => prev.filter(log => log.customerId !== clientId));
      showToast('success', 'Client supprimé', `${customer.name} a été supprimé`);
    }
  };

  const addCustomer = (customerData: Omit<Customer, 'id' | 'createdAt'>) => {
    const newCustomer: Customer = {
      ...customerData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now()
    };
    setCustomers(prev => [...prev, newCustomer]);
    showToast('success', 'Client ajouté', `${newCustomer.name} a été ajouté à votre base`);
    return newCustomer;
  };

  const updateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    showToast('success', 'Client mis à jour', 'Les informations ont été enregistrées');
  };

  const [activeCategory, setActiveCategory] = useState('all');

  // Toast helpers
  const showToast = (type: ToastProps['type'], title: string, message?: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, type, title, message, onClose: removeToast }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Notification helpers
  const addNotification = (type: Notification['type'], title: string, message: string, productId?: string) => {
    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      title,
      message,
      timestamp: Date.now(),
      read: false,
      productId
    };
    setNotifications(prev => [newNotif, ...prev].slice(0, 100)); // Keep last 100
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    if (confirm('Supprimer toutes les notifications ?')) {
      setNotifications([]);
    }
  };

  // Check for low stock and create notifications
  useEffect(() => {
    const threshold = shopData.settings?.lowStockThreshold || 5;
    products.forEach(product => {
      const productThreshold = product.lowStockThreshold || threshold;
      if (product.stock <= productThreshold && product.stock > 0) {
        // Check if notification already exists
        const existingNotif = notifications.find(
          n => n.type === 'low_stock' && n.productId === product.id && !n.read
        );
        if (!existingNotif) {
          addNotification(
            'low_stock',
            'Stock Bas',
            `${product.name} - Il ne reste que ${product.stock} unité${product.stock > 1 ? 's' : ''}`,
            product.id
          );
        }
      }
    });
  }, [products]);

  const playSound = (type: 'sale' | 'alert') => {
    const sounds = {
      sale: 'https://assets.mixkit.co/active_storage/sfx/2017/2017-preview.mp3', // Cash register
      alert: 'https://assets.mixkit.co/active_storage/sfx/2015/2017-preview.mp3'
    };
    const audio = new Audio(sounds[type]);
    audio.volume = 0.4;
    audio.play().catch(() => {}); // Browser might block auto-play
  };

  const handleExport = () => {
    const data = {
      shops: shops,
      allData: shops.map(s => ({
        id: s.id,
        data: localStorage.getItem(`shop-data-${s.id}`)
      }))
    };
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `noxira-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.shops && data.allData) {
          setShops(data.shops);
          data.allData.forEach((s: any) => {
            localStorage.setItem(`shop-data-${s.id}`, s.data);
          });
          alert('Données importées avec succès ! Rechargez la page.');
          window.location.reload();
        }
      } catch (err) {
        alert('Erreur lors de l\'importation. Fichier invalide.');
      }
    };
    reader.readAsText(file);
  };

  const [searchTerm, setSearchTerm] = useState('');
  
  // Sale Modal State
  const [isSaleModalOpen, setIsSaleModalOpen] = useState(false);
  const [selectedProductForSale, setSelectedProductForSale] = useState<Product | null>(null);
  const [saleDetails, setSaleDetails] = useState({
    customerName: '',
    customerAddress: '',
    customerEmail: '',
    customerNotes: '',
    amount: 1
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isAnnounceModalOpen, setIsAnnounceModalOpen] = useState(false);
  const [selectedProductForAnnounce, setSelectedProductForAnnounce] = useState<Product | null>(null);

  // Create Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    imageUrl: '',
    stock: 0,
    price: '',
    category: 'Abonnements'
  });

  const addCategory = (name: string) => {
    if (!categories.includes(name)) {
      setCategories([...categories, name]);
    }
  };

  const updateCategory = (oldName: string, newName: string) => {
    if (newName.trim() && oldName !== newName) {
      setCategories(categories.map(cat => cat === oldName ? newName : cat));
      // Update all products using this category
      setProducts(products.map(p => p.category === oldName ? { ...p, category: newName } : p));
    }
  };

  const deleteCategory = (name: string) => {
    if (categories.length <= 1) {
      alert("Vous devez garder au moins une catégorie.");
      return;
    }
    if (confirm(`Voulez-vous supprimer la catégorie "${name}" ? Les produits associés seront déplacés vers "Autre".`)) {
      setCategories(categories.filter(cat => cat !== name));
      // Move products to 'Autre' or first available category
      const fallback = categories.find(cat => cat !== name) || 'Autre';
      setProducts(products.map(p => p.category === name ? { ...p, category: fallback } : p));
    }
  };

  const addLog = (productId: string, productName: string, type: ActionLog['type'], amount?: number, customer?: ActionLog['customer'], profit?: number, customerId?: string) => {
    const newLog: ActionLog = {
      id: Math.random().toString(36).substr(2, 9),
      productId,
      productName,
      type,
      amount,
      customer,
      profit,
      customerId,
      timestamp: Date.now()
    };
    setHistory(prev => [newLog, ...prev].slice(0, 50));
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      setProducts(products.map(p => p.id === editingId ? { ...p, ...formData, lastUpdated: Date.now() } as Product : p));
      setEditingId(null);
    } else {
      const newProduct: Product = {
        ...formData as Product,
        id: Math.random().toString(36).substr(2, 9),
        lastUpdated: Date.now()
      };
      setProducts([newProduct, ...products]);
      addLog(newProduct.id, newProduct.name, 'creation');
    }
    
    setView('dashboard');
    setFormData({ name: '', description: '', imageUrl: '', stock: 0, price: '', category: 'Abonnements' });
  };

  const startEditing = (product: Product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      description: product.description,
      imageUrl: product.imageUrl,
      stock: product.stock,
      price: product.price,
      category: product.category
    });
    setView('create');
  };

  const handleUpdateStock = (id: string, amount: number) => {
    const product = products.find(p => p.id === id);
    if (!product) return;

    if (amount < 0) {
      setSelectedProductForSale(product);
      setSaleDetails({ 
        customerName: '',
        customerAddress: '',
        customerEmail: '',
        customerNotes: '',
        amount: Math.abs(amount) 
      });
      setIsSaleModalOpen(true);
      return;
    }

    setProducts(products.map(p => 
      p.id === id ? { ...p, stock: Math.max(0, p.stock + amount), lastUpdated: Date.now() } : p
    ));
    
    addLog(id, product.name, 'restock', amount);
  };

  const sendEmail = async (to_email: string, to_name: string, product_name: string, order_id: string, type: 'invoice' | 'tracking' | 'offer') => {
    const s = shopData.emailSettings;
    if (!s || !s.enabled || !s.apiKey || !to_email) return;

    // Simulate sending or use EmailJS REST API
    try {
      await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: s.serviceId,
          template_id: s.templateId,
          user_id: s.apiKey,
          template_params: {
            to_email,
            client_name: to_name,
            product_name,
            order_id,
            email_type: type,
            shop_name: shops.find(sh => sh.id === activeShopId)?.name || 'ShopBot'
          }
        })
      });
      console.log(`Email ${type} envoyé à ${to_email}`);
    } catch (e) {
      console.error("Erreur envoi email", e);
    }
  };

  const handleConfirmSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProductForSale) return;

    const finalAmount = saleDetails.amount;
    const purchaseP = parseFloat(selectedProductForSale.purchasePrice) || 0;
    const saleP = parseFloat(selectedProductForSale.price) || 0;
    const profit = (saleP - purchaseP) * finalAmount;
    const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();

    // Find or create customer
    let customerId: string | undefined;
    if (saleDetails.customerName && saleDetails.customerName !== 'Client Express') {
      let customer = customers.find(c => 
        c.name.toLowerCase() === saleDetails.customerName.toLowerCase() ||
        (c.email && saleDetails.customerEmail && c.email.toLowerCase() === saleDetails.customerEmail.toLowerCase())
      );

      if (!customer) {
        // Create new customer
        customer = addCustomer({
          name: saleDetails.customerName,
          email: saleDetails.customerEmail,
          address: saleDetails.customerAddress,
          notes: saleDetails.customerNotes,
          totalPurchases: 0,
          totalSpent: 0,
          loyaltyPoints: 0
        });
      }

      customerId = customer.id;

      // Update customer stats
      const loyaltyPoints = shopData.settings?.enableLoyaltyProgram 
        ? Math.floor(profit * (shopData.settings.loyaltyPointsPerEuro / 100))
        : 0;

      updateCustomer(customer.id, {
        totalPurchases: (customer.totalPurchases || 0) + 1,
        totalSpent: (customer.totalSpent || 0) + profit,
        loyaltyPoints: (customer.loyaltyPoints || 0) + loyaltyPoints,
        lastPurchase: Date.now()
      });
    }

    setProducts(products.map(p => 
      p.id === selectedProductForSale.id 
        ? { ...p, stock: Math.max(0, p.stock - finalAmount), lastUpdated: Date.now() } 
        : p
    ));

    addLog(
      selectedProductForSale.id, 
      selectedProductForSale.name, 
      'sale', 
      finalAmount,
      {
        name: saleDetails.customerName,
        address: saleDetails.customerAddress,
        email: saleDetails.customerEmail,
        details: saleDetails.customerNotes
      },
      profit,
      customerId
    );

    // Auto-send tracking email if enabled
    if (saleDetails.customerEmail) {
      sendEmail(saleDetails.customerEmail, saleDetails.customerName, selectedProductForSale.name, orderId, 'tracking');
    }

    // Show success toast
    showToast('success', 'Vente enregistrée', `${finalAmount}x ${selectedProductForSale.name} - ${profit.toFixed(2)}${shopData.currency || '€'} de profit`);

    // Add notification
    addNotification('sale', 'Nouvelle vente', `${saleDetails.customerName} a acheté ${finalAmount}x ${selectedProductForSale.name}`);

    playSound('sale');
    setIsSaleModalOpen(false);
    setSelectedProductForSale(null);
    setSaleDetails({ customerName: '', customerAddress: '', customerEmail: '', customerNotes: '', amount: 1 });
    if(view !== 'history') setView('history');
  };

  const handleExpressSale = (product: Product) => {
    if (product.stock <= 0) {
      alert("Stock épuisé !");
      return;
    }

    const purchaseP = parseFloat(product.purchasePrice) || 0;
    const saleP = parseFloat(product.price) || 0;
    const profit = saleP - purchaseP;

    setProducts(products.map(p => 
      p.id === product.id 
        ? { ...p, stock: p.stock - 1, lastUpdated: Date.now() } 
        : p
    ));

    addLog(
      product.id,
      product.name,
      'sale',
      1,
      { name: 'Client Express', address: 'Vente Rapide', details: 'Vente effectuée sans fiche client.' },
      profit
    );

    playSound('sale');
  };

  const handleDelete = (id: string) => {
    const product = products.find(p => p.id === id);
    if(product && confirm('Êtes-vous sûr de vouloir supprimer cette annonce ?')) {
      addLog(id, product.name, 'deletion');
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const [isProductDetailsOpen, setIsProductDetailsOpen] = useState(false);
  const [selectedProductDetails, setSelectedProductDetails] = useState<Product | null>(null);

  const handleProductClick = (product: Product) => {
    setSelectedProductDetails(product);
    setIsProductDetailsOpen(true);
  };

  const handleUpdateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updates, lastUpdated: Date.now() } as Product : p));
    if (selectedProductDetails?.id === id) {
      setSelectedProductDetails({ ...selectedProductDetails, ...updates, lastUpdated: Date.now() } as Product);
    }
  };

  const startAnnounce = (product: Product) => {
    setSelectedProductForAnnounce(product);
    setIsAnnounceModalOpen(true);
  };

  const handleAnnounce = async (product: Product, selectedDestinations: Destination[]) => {
    const currency = shopData.currency || '€';
    const themeColor = {
      default: 9124342, emerald: 1096065, blue: 3899990, amber: 16104971, rose: 16007006,
      indigo: 6514417, cyan: 439892, lime: 8703000, orange: 16348182, fuchsia: 14239471,
      gold: 16766720, slate: 9741240
    }[shopData.theme || 'default'] || 9124342;

    const results = await Promise.all(selectedDestinations.map(async (dest) => {
      const payload: any = {
        username: dest.botName,
        embeds: [{
          title: `🚀 ${product.name}`,
          description: product.description,
          color: themeColor,
          fields: [
            { 
              name: '💰 Prix', 
              value: product.originalPrice 
                ? `~~${product.originalPrice}${currency}~~ **${product.price}${currency}**` 
                : `${product.price}${currency}`, 
              inline: true 
            },
            { name: '📦 Stock', value: `${product.stock} PCS`, inline: true }
          ],
          image: { url: product.imageUrl },
          footer: { text: dest.botBio },
          timestamp: new Date().toISOString()
        }]
      };

      if (dest.botAvatar) {
        payload.avatar_url = dest.botAvatar;
      }

      try {
        const response = await fetch(dest.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        return { name: `${dest.serverName} > ${dest.channelName}`, ok: response.ok };
      } catch (e) {
        return { name: `${dest.serverName} > ${dest.channelName}`, ok: false };
      }
    }));

    const failed = results.filter(r => !r.ok);
    if (failed.length === 0) {
      alert('Annonce diffusée avec succès sur tous les salons sélectionnés !');
    } else {
      alert(`Diffusion terminée. Échec sur : ${failed.map(f => f.name).join(', ')}`);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const mainThemes: Record<string, string> = {
    default: 'bg-[radial-gradient(circle_at_50%_0%,var(--accent-soft)_0%,transparent_50%)]',
    pure: 'bg-[#050505]',
    carbon: 'bg-[#0a0a0c]',
    midnight: 'bg-gradient-to-br from-[#050505] via-[#09090b] to-[#1a1a2e]',
    violet: 'bg-gradient-to-b from-violet-950/20 to-[#050505]',
    emerald: 'bg-gradient-to-b from-emerald-950/20 to-[#050505]',
    blue: 'bg-gradient-to-b from-blue-950/20 to-[#050505]',
    rose: 'bg-gradient-to-b from-rose-950/20 to-[#050505]',
    gold: 'bg-gradient-to-b from-amber-950/20 to-[#050505]',
  };

  // Show login screen if not authenticated
  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} onRegister={handleRegister} />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#050505] text-[#e4e4e7] font-sans selection:bg-violet-500/30">
      <Sidebar 
        currentView={view} 
        onViewChange={setView} 
        shops={shops}
        activeShopId={activeShopId}
        onShopChange={handleShopChange}
        onAddShop={handleAddShop}
        onDeleteShop={handleDeleteShop}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        sidebarTheme={shopData.sidebarTheme}
        currentUser={currentUser!}
        hasPermission={hasPermission}
        onLogout={handleLogout}
      />
      
      <main 
        className={cn(
          "flex-1 relative flex flex-col h-full overflow-hidden",
          (!shopData.backgroundUrl && !shopData.backgroundVideoUrl) && (mainThemes[shopData.mainTheme || 'default'] || mainThemes.default)
        )}
      >
        {/* BACKGROUND LAYER 0: Fixed or Animated Content */}
        {/* BACKGROUND LAYER 0: Fixed or Animated Content */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
          {shopData.backgroundVideoUrl ? (
            // Priority 1: Video or GIF/Dropped Image in Animated slot
            (shopData.backgroundVideoUrl.startsWith('data:video') || shopData.backgroundVideoUrl.match(/\.(mp4|webm|ogg)$/i)) ? (
              <video autoPlay loop muted playsInline className="w-full h-full object-cover" key={shopData.backgroundVideoUrl}>
                <source src={shopData.backgroundVideoUrl} />
              </video>
            ) : (
              <img src={shopData.backgroundVideoUrl} className="w-full h-full object-cover" alt="" />
            )
          ) : shopData.backgroundUrl ? (
            // Priority 2: Fixed Image slot
            <img src={shopData.backgroundUrl} className="w-full h-full object-cover" alt="" />
          ) : null}
        </div>

        {/* OVERLAY LAYER 1: Darken for readability */}
        {(shopData.backgroundUrl || shopData.backgroundVideoUrl) && (
          <div 
            className="absolute inset-0 backdrop-blur-[1px] pointer-events-none z-1" 
            style={{ 
              backgroundColor: `rgba(0, 0, 0, ${((shopData.backgroundOpacity !== undefined ? shopData.backgroundOpacity : 0) / 100)})` 
            }} 
          />
        )}

        <BackgroundEffects type={shopData.backgroundEffect} />
        
        <div className="relative z-10 flex flex-col h-full overflow-hidden transition-colors duration-500">
          <header className="flex justify-between items-center p-8 pb-10 flex-shrink-0">
            <div>
              <h2 className="text-4xl font-black text-white tracking-tighter uppercase">
                {view === 'dashboard' && 'Tableau de bord'}
                {view === 'stock' && 'Gestion du Stock'}
                {view === 'stats' && 'Statistiques'}
                {view === 'history' && 'Historique d\'activité'}
                {view === 'create' && 'Nouvelle Annonce'}
                {view === 'settings' && 'Paramètres'}
                {view === 'clients' && 'Gestion Clients'}
                {view === 'notifications' && 'Notifications'}
                {view === 'analytics' && 'Analytiques Avancées'}
                {view === 'users' && 'Gestion des Utilisateurs'}
              </h2>
              <p className="text-zinc-500 mt-1 font-medium flex items-center gap-2 uppercase tracking-[0.2em] text-[10px]">
                <span className="w-8 h-[1px] bg-violet-500/50 block" />
                Noxira - Système de Gestion Professionnel
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* Badge Noxira visible */}
              <div className="bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 rounded-2xl border border-violet-500/50 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                <p className="text-white font-black text-xl uppercase tracking-tighter">NOXIRA</p>
              </div>
              
              {view === 'settings' && (
                <>
                  <label className="bg-white/5 hover:bg-white/10 text-zinc-400 p-3 rounded-2xl cursor-pointer transition-all border border-white/5 flex items-center gap-2 font-black text-[10px] uppercase tracking-widest">
                    <Upload size={14} /> Import
                    <input type="file" className="hidden" accept=".json" onChange={handleImport} />
                  </label>
                  <button 
                    onClick={handleExport}
                    className="bg-white/5 hover:bg-white/10 text-zinc-400 p-3 rounded-2xl transition-all border border-white/5 flex items-center gap-2 font-black text-[10px] uppercase tracking-widest"
                  >
                    <Download size={14} /> Export
                  </button>
                </>
              )}
              {view === 'dashboard' && (
                <button 
                  onClick={() => {
                    setEditingId(null);
                    setFormData({ name: '', description: '', imageUrl: '', stock: 0, price: '', category: 'Abonnements' });
                    setView('create');
                  }}
                  className="bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-2xl flex items-center gap-2 font-black transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] active:scale-95 uppercase tracking-widest text-xs"
                >
                  <Plus size={16} strokeWidth={3} />
                  Nouvelle Vente
                </button>
              )}
            </div>
          </header>

          <div className={cn(
            "flex-1 overflow-y-auto pb-12 transition-all",
            view === 'settings' ? "no-scrollbar px-12" : "custom-scrollbar px-8"
          )}>
            <AnimatePresence mode="wait">
            {view === 'stats' && (
              <StatsView 
                products={products}
                history={history}
                currency={shopData.currency}
              />
            )}

            {view === 'clients' && (
              <ClientsView 
                history={history}
                customers={customers}
                currency={shopData.currency}
                onSendOffer={(email, name) => sendEmail(email, name, "Offre Spéciale", "PROMO", "offer")}
                onDeleteClient={deleteClient}
                onAddCustomer={addCustomer}
                onUpdateCustomer={updateCustomer}
              />
            )}

            {view === 'notifications' && (
              <NotificationsView
                notifications={notifications}
                onMarkAsRead={markNotificationAsRead}
                onDelete={deleteNotification}
                onClearAll={clearAllNotifications}
              />
            )}

            {view === 'analytics' && (
              <AnalyticsView
                products={products}
                history={history}
                customers={customers}
                currency={shopData.currency || '€'}
              />
            )}

            {view === 'dashboard' && (
              <DashboardView 
                products={products}
                filteredProducts={filteredProducts.filter(p => activeCategory === 'all' || p.category === activeCategory)}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                handleDelete={handleDelete}
                onEdit={startEditing}
                onAnnounce={startAnnounce}
                onExpressSale={handleExpressSale}
                onProductClick={handleProductClick}
                currency={shopData.currency}
                layout={shopData.dashboardLayout}
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            )}

            {view === 'stock' && (
              <StockView 
                products={products}
                handleUpdateStock={handleUpdateStock}
              />
            )}

            {view === 'history' && (
              <HistoryView 
                history={history}
                onSendInvoice={(email, name, product, id) => sendEmail(email, name, product, id, 'invoice')}
                onDeleteLog={deleteLog}
              />
            )}

              {view === 'create' && (
                <CreateView 
                  formData={formData}
                  setFormData={setFormData}
                  handleAddProduct={handleAddProduct}
                  setView={setView}
                  isEditing={!!editingId}
                  categories={categories}
                  onAddCategory={addCategory}
                  onUpdateCategory={updateCategory}
                  onDeleteCategory={deleteCategory}
                  currency={shopData.currency}
                />
              )}

            {view === 'settings' && (
              <SettingsView 
                currentTheme={shopData.theme}
                onThemeChange={handleThemeChange}
                sidebarTheme={shopData.sidebarTheme}
                onSidebarThemeChange={handleSidebarThemeChange}
                backgroundUrl={shopData.backgroundUrl}
                onBackgroundChange={handleBackgroundChange}
                backgroundVideoUrl={shopData.backgroundVideoUrl}
                onBackgroundVideoChange={handleBackgroundVideoChange}
                backgroundOpacity={shopData.backgroundOpacity}
                onBackgroundOpacityChange={handleBackgroundOpacityChange}
                backgroundEffect={shopData.backgroundEffect}
                onEffectChange={handleEffectChange}
                currency={shopData.currency}
                onCurrencyChange={handleCurrencyChange}
                shopSettings={shopData}
                onUpdateSettings={handlePersonalizationChange}
              />
            )}

            {view === 'users' && (
              <UsersManagementView
                users={shopData.users || []}
                roles={shopData.roles || []}
                currentUser={currentUser!}
                onChangeRole={handleChangeUserRole}
                onDeleteUser={handleDeleteUser}
              />
            )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <SaleModal 
        isOpen={isSaleModalOpen}
        onClose={() => setIsSaleModalOpen(false)}
        product={selectedProductForSale}
        saleDetails={saleDetails}
        setSaleDetails={setSaleDetails}
        handleConfirmSale={handleConfirmSale}
      />

      <AnnounceModal 
        isOpen={isAnnounceModalOpen}
        onClose={() => setIsAnnounceModalOpen(false)}
        product={selectedProductForAnnounce}
        onAnnounce={handleAnnounce}
        destinations={shopData.destinations}
      />

      <ProductDetailsModal 
        isOpen={isProductDetailsOpen}
        onClose={() => setIsProductDetailsOpen(false)}
        product={selectedProductDetails}
        onAnnounce={startAnnounce}
        onExpressSale={handleExpressSale}
        onEdit={startEditing}
        onDelete={handleDelete}
        onUpdate={handleUpdateProduct}
        currency={shopData.currency}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
}

export default App;
