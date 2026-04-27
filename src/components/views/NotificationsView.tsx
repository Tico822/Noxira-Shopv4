import React from 'react';
import { motion } from 'framer-motion';
import { Bell, AlertTriangle, ShoppingCart, Info, CheckCircle, Trash2, Package } from 'lucide-react';
import { Notification } from '../../types';

interface NotificationsViewProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onMarkAsRead,
  onDelete,
  onClearAll
}) => {
  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'low_stock': return <AlertTriangle className="text-amber-500" size={20} />;
      case 'sale': return <ShoppingCart className="text-emerald-500" size={20} />;
      case 'reminder': return <Bell className="text-violet-500" size={20} />;
      case 'warning': return <AlertTriangle className="text-red-500" size={20} />;
      default: return <Info className="text-blue-500" size={20} />;
    }
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'À l\'instant';
    if (minutes < 60) return `Il y a ${minutes}min`;
    if (hours < 24) return `Il y a ${hours}h`;
    return `Il y a ${days}j`;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-black text-white">Notifications</h3>
          <p className="text-sm text-zinc-500 mt-1">
            {unreadCount > 0 ? `${unreadCount} non lue${unreadCount > 1 ? 's' : ''}` : 'Tout est à jour'}
          </p>
        </div>
        {notifications.length > 0 && (
          <button
            onClick={onClearAll}
            className="bg-red-600/10 hover:bg-red-600/20 text-red-400 px-4 py-2 rounded-xl font-black text-xs uppercase transition-all"
          >
            Tout effacer
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="bg-[#09090b] p-12 rounded-[2.5rem] border border-violet-900/10 text-center">
            <CheckCircle className="mx-auto text-emerald-500 mb-4" size={48} />
            <p className="text-zinc-500 font-medium">Aucune notification</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className={`bg-[#09090b] p-6 rounded-[2rem] border transition-all ${
                notif.read ? 'border-white/5' : 'border-violet-500/30 bg-violet-950/5'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">{getIcon(notif.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-black text-white text-sm">{notif.title}</h4>
                      <p className="text-xs text-zinc-500 mt-1">{notif.message}</p>
                      <p className="text-[10px] text-zinc-600 mt-2 uppercase tracking-wider">
                        {formatTime(notif.timestamp)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {!notif.read && (
                        <button
                          onClick={() => onMarkAsRead(notif.id)}
                          className="p-2 text-zinc-600 hover:text-violet-400 transition-colors"
                          title="Marquer comme lu"
                        >
                          <CheckCircle size={16} />
                        </button>
                      )}
                      <button
                        onClick={() => onDelete(notif.id)}
                        className="p-2 text-zinc-600 hover:text-red-500 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
