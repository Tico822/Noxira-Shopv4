import React, { useState } from 'react';
import { LayoutDashboard, PlusCircle, Settings, Zap, ShoppingCart, ChevronDown, Plus, Store, Trash2, ChevronLeft, ChevronRight, BarChart3, Users, LogOut, Lock, Bell, TrendingUp, UserCog } from 'lucide-react';
import { View, User } from '../../types';
import { cn } from '../../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  shops: { id: string, name: string }[];
  activeShopId: string;
  onShopChange: (id: string) => void;
  onAddShop: () => void;
  onDeleteShop: (id: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  sidebarTheme?: string;
  currentUser: User;
  hasPermission: (permission: string) => boolean;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  onViewChange, 
  shops, 
  activeShopId, 
  onShopChange, 
  onAddShop, 
  onDeleteShop, 
  isCollapsed, 
  onToggleCollapse,
  sidebarTheme = 'default',
  currentUser,
  hasPermission,
  onLogout
}) => {
  const sidebarThemes: Record<string, string> = {
    default: 'bg-[#09090b]',
    deep: 'bg-[#050505]',
    discord: 'bg-[#2b2d31]',
    night: 'bg-gradient-to-b from-[#1a1a2e] to-[#09090b]',
    slate: 'bg-gradient-to-b from-[#334155] to-[#09090b]',
    violet: 'bg-gradient-to-b from-[#2e1065] to-[#09090b]',
    indigo: 'bg-gradient-to-b from-[#312e81] to-[#09090b]',
    blue: 'bg-gradient-to-b from-[#1e3a8a] to-[#09090b]',
    cyan: 'bg-gradient-to-b from-[#083344] to-[#09090b]',
    emerald: 'bg-gradient-to-b from-[#064e3b] to-[#09090b]',
    lime: 'bg-gradient-to-b from-[#365314] to-[#09090b]',
    amber: 'bg-gradient-to-b from-[#451a03] to-[#09090b]',
    orange: 'bg-gradient-to-b from-[#7c2d12] to-[#09090b]',
    rose: 'bg-gradient-to-b from-[#881337] to-[#09090b]',
    fuchsia: 'bg-gradient-to-b from-[#701a75] to-[#09090b]',
    gold: 'bg-gradient-to-b from-[#5c4a16] via-[#1c1605] to-[#050505]',
  };

  const [showShopList, setShowShopList] = useState(false);
  const activeShop = shops.find(s => s.id === activeShopId);

  // Menu items with required permissions
  const allMenuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Tableau de bord', permission: 'view-dashboard' },
    { id: 'stock', icon: ShoppingCart, label: 'Gestion Stock', permission: 'manage-stock' },
    { id: 'analytics', icon: TrendingUp, label: 'Analytiques', permission: 'view-stats' },
    { id: 'stats', icon: BarChart3, label: 'Statistiques', permission: 'view-stats' },
    { id: 'clients', icon: Users, label: 'Clients', permission: 'manage-clients' },
    { id: 'history', icon: Zap, label: 'Historique', permission: 'view-history' },
    { id: 'notifications', icon: Bell, label: 'Notifications', permission: 'view-dashboard' }, // Always visible if dashboard is
    { id: 'create', icon: PlusCircle, label: 'Nouvelle Annonce', permission: 'manage-products' },
    { id: 'settings', icon: Settings, label: 'Paramètres', permission: 'manage-settings' },
    { id: 'users', icon: UserCog, label: 'Utilisateurs', permission: 'manage-permissions' }, // Admin only
  ];

  // Filter menu items based on user permissions
  const menuItems = allMenuItems.filter(item => hasPermission(item.permission));

  return (
    <motion.div 
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0 }}
      className={cn(
        "h-screen flex flex-col border-r border-violet-900/30 relative z-30 transition-none",
        sidebarThemes[sidebarTheme] || sidebarThemes.default
      )}
    >
      <div className="px-4 py-8 relative">
        <button 
          onClick={() => !isCollapsed && setShowShopList(!showShopList)}
          className={cn(
            "w-full flex items-center gap-3 p-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 rounded-2xl transition-all group overflow-hidden",
            isCollapsed && "justify-center px-0 py-4"
          )}
        >
          <div className="flex-shrink-0 transition-all duration-500 group-hover:scale-110">
            <img 
              src="/logo.png" 
              className="w-12 h-12 rounded-xl object-cover shadow-[0_0_20px_rgba(59,130,246,0.5)]" 
              alt="Logo"
            />
          </div>
          {!isCollapsed && (
            <>
              <span className="flex-1 font-black text-white uppercase tracking-tighter truncate text-[10px] text-left">{activeShop?.name || 'Ma Boutique'}</span>
              <ChevronDown size={14} className={cn("text-zinc-500 transition-transform", showShopList && "rotate-180")} />
            </>
          )}
        </button>

        <AnimatePresence>
          {showShopList && !isCollapsed && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setShowShopList(false)}
                className="fixed inset-0 z-40"
              />
              <motion.div 
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="absolute left-6 right-6 top-28 bg-[#121214] border border-violet-900/40 rounded-[2rem] shadow-2xl z-50 overflow-hidden"
              >
                <div className="p-2 space-y-1 max-h-60 overflow-y-auto custom-scrollbar">
                  {shops.map(shop => (
                    <div key={shop.id} className="group/item flex items-center gap-2">
                      <button 
                        onClick={() => { onShopChange(shop.id); setShowShopList(false); }}
                        className={cn(
                          "flex-1 flex items-center gap-3 p-3 rounded-xl transition-all text-left",
                          activeShopId === shop.id ? "bg-violet-600/20 text-violet-400" : "text-zinc-500 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        <Store size={14} />
                        <span className="font-bold text-[10px] uppercase tracking-widest truncate">{shop.name}</span>
                      </button>
                      {shops.length > 1 && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); onDeleteShop(shop.id); }}
                          className="p-3 text-zinc-700 hover:text-red-500 transition-colors opacity-0 group-hover/item:opacity-100"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => { onAddShop(); setShowShopList(false); }}
                  className="w-full flex items-center gap-3 p-4 bg-violet-600/10 text-violet-400 hover:bg-violet-600/20 transition-all text-left border-t border-violet-900/20"
                >
                  <Plus size={14} strokeWidth={3} />
                  <span className="font-black text-[10px] uppercase tracking-[0.2em]">Nouvelle Boutique</span>
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden",
              isCollapsed && "justify-center px-0",
              currentView === item.id 
                ? "bg-violet-600/10 text-violet-400 border border-violet-500/20" 
                : "text-zinc-500 hover:text-zinc-200 hover:bg-white/5 border border-transparent"
            )}
            title={isCollapsed ? item.label : undefined}
          >
            <item.icon className={cn(
              "w-5 h-5 transition-colors flex-shrink-0",
              currentView === item.id ? "text-violet-400" : "group-hover:text-violet-400"
            )} />
            {!isCollapsed && <span className="font-black text-[10px] uppercase tracking-widest">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* User Info & Logout */}
      {!isCollapsed && (
        <div className="mx-4 mb-3 p-4 bg-[#121214] rounded-2xl border border-violet-900/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white font-black text-sm">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-black text-xs uppercase tracking-wider truncate">
                {currentUser.name}
              </p>
              <p className="text-zinc-600 text-[9px] font-bold uppercase tracking-widest truncate">
                {currentUser.email}
              </p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2 bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 rounded-xl transition-all border border-red-500/20 hover:border-red-500/40"
          >
            <LogOut size={14} />
            <span className="font-black text-[10px] uppercase tracking-widest">Déconnexion</span>
          </button>
        </div>
      )}

      {isCollapsed && (
        <button
          onClick={onLogout}
          className="mx-4 mb-3 p-3 flex items-center justify-center bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 rounded-xl transition-all border border-red-500/20"
          title="Déconnexion"
        >
          <LogOut size={16} />
        </button>
      )}

      <button 
        onClick={onToggleCollapse}
        className="mx-4 mb-4 p-3 flex items-center justify-center bg-white/5 hover:bg-violet-600/20 text-zinc-500 hover:text-violet-400 rounded-xl transition-all border border-white/5"
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      {!isCollapsed && (
        <div className="p-5 bg-[#121214] m-4 rounded-2xl border border-violet-900/20">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-violet-500 rounded-full animate-pulse" />
            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">Noxira</span>
          </div>
          <p className="text-[8px] text-zinc-600 font-black uppercase tracking-widest">Connecté</p>
        </div>
      )}
    </motion.div>
  );
};
