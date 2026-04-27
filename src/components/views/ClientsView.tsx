import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Mail, MessageSquare, Search, Award, Trash2, User, Plus, Edit3, Tag, Phone, MapPin, Calendar, TrendingUp, X } from 'lucide-react';
import { ActionLog, Customer } from '../../types';

interface ClientsViewProps {
  history: ActionLog[];
  customers?: Customer[];
  currency?: string;
  onSendOffer?: (email: string, name: string) => void;
  onDeleteClient?: (id: string) => void;
  onAddCustomer?: (customer: Omit<Customer, 'id' | 'createdAt'>) => void;
  onUpdateCustomer?: (id: string, updates: Partial<Customer>) => void;
  onAddTag?: (customerId: string, tag: string) => void;
  onRemoveTag?: (customerId: string, tag: string) => void;
}

export const ClientsView: React.FC<ClientsViewProps> = ({ 
  history, 
  customers = [],
  currency = '€',
  onSendOffer, 
  onDeleteClient,
  onAddCustomer,
  onUpdateCustomer,
  onAddTag,
  onRemoveTag
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTag, setFilterTag] = useState<string>('all');
  const [isAddingCustomer, setIsAddingCustomer] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [newCustomerForm, setNewCustomerForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: '',
    tags: [] as string[]
  });

  // Calculate customer stats from history
  const customerStats = React.useMemo(() => {
    const stats: Record<string, { totalSpent: number; totalPurchases: number; lastPurchase: number }> = {};
    
    history.filter(log => log.type === 'sale' && log.customerId).forEach(sale => {
      const id = sale.customerId!;
      if (!stats[id]) {
        stats[id] = { totalSpent: 0, totalPurchases: 0, lastPurchase: 0 };
      }
      stats[id].totalSpent += sale.profit || 0;
      stats[id].totalPurchases += 1;
      if (sale.timestamp > stats[id].lastPurchase) {
        stats[id].lastPurchase = sale.timestamp;
      }
    });
    
    return stats;
  }, [history]);

  // Merge customers with their stats
  const enrichedCustomers = customers.map(customer => ({
    ...customer,
    ...customerStats[customer.id],
    totalSpent: customerStats[customer.id]?.totalSpent || customer.totalSpent || 0,
    totalPurchases: customerStats[customer.id]?.totalPurchases || customer.totalPurchases || 0,
    lastPurchase: customerStats[customer.id]?.lastPurchase || customer.lastPurchase
  }));

  // Get all unique tags
  const allTags = Array.from(new Set(customers.flatMap(c => c.tags || [])));

  // Filter customers
  const filteredCustomers = enrichedCustomers.filter(customer => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (customer.email?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (customer.phone?.includes(searchTerm));
    
    const matchesTag = filterTag === 'all' || customer.tags?.includes(filterTag);
    
    return matchesSearch && matchesTag;
  });

  const handleAddCustomer = () => {
    if (!newCustomerForm.name.trim()) return;
    
    onAddCustomer?.({
      ...newCustomerForm,
      loyaltyPoints: 0,
      totalPurchases: 0,
      totalSpent: 0
    });
    
    setNewCustomerForm({ name: '', email: '', phone: '', address: '', notes: '', tags: [] });
    setIsAddingCustomer(false);
  };

  const handleUpdateCustomer = () => {
    if (!editingCustomer) return;
    
    onUpdateCustomer?.(editingCustomer.id, {
      name: newCustomerForm.name,
      email: newCustomerForm.email,
      phone: newCustomerForm.phone,
      address: newCustomerForm.address,
      notes: newCustomerForm.notes,
      tags: newCustomerForm.tags
    });
    
    setEditingCustomer(null);
    setNewCustomerForm({ name: '', email: '', phone: '', address: '', notes: '', tags: [] });
  };

  const startEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setNewCustomerForm({
      name: customer.name,
      email: customer.email || '',
      phone: customer.phone || '',
      address: customer.address || '',
      notes: customer.notes || '',
      tags: customer.tags || []
    });
  };

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return 'Jamais';
    return new Date(timestamp).toLocaleDateString('fr-FR');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-20"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#09090b] p-6 rounded-[2rem] border border-violet-900/10 shadow-xl">
        <div>
          <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <Users className="text-violet-400" /> Base de Données Clients
          </h3>
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">
            {filteredCustomers.length} client{filteredCustomers.length > 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher un client..."
              className="w-full bg-[#121214] border border-violet-900/20 rounded-xl py-3 pl-12 pr-4 text-white font-bold text-xs outline-none focus:ring-1 focus:ring-violet-500/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => setIsAddingCustomer(true)}
            className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-3 rounded-xl font-black text-xs uppercase flex items-center gap-2 transition-all"
          >
            <Plus size={16} /> Nouveau
          </button>
        </div>
      </div>

      {/* Tag Filters */}
      {allTags.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setFilterTag('all')}
            className={`px-4 py-2 rounded-xl font-black text-xs uppercase transition-all ${
              filterTag === 'all'
                ? 'bg-violet-600 text-white'
                : 'bg-white/5 text-zinc-500 hover:bg-white/10'
            }`}
          >
            Tous
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={`px-4 py-2 rounded-xl font-black text-xs uppercase transition-all ${
                filterTag === tag
                  ? 'bg-violet-600 text-white'
                  : 'bg-white/5 text-zinc-500 hover:bg-white/10'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {/* Add/Edit Customer Modal */}
      <AnimatePresence>
        {(isAddingCustomer || editingCustomer) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => {
              setIsAddingCustomer(false);
              setEditingCustomer(null);
              setNewCustomerForm({ name: '', email: '', phone: '', address: '', notes: '', tags: [] });
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#09090b] p-8 rounded-[2.5rem] border border-violet-900/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">
                  {editingCustomer ? 'Modifier Client' : 'Nouveau Client'}
                </h3>
                <button
                  onClick={() => {
                    setIsAddingCustomer(false);
                    setEditingCustomer(null);
                    setNewCustomerForm({ name: '', email: '', phone: '', address: '', notes: '', tags: [] });
                  }}
                  className="text-zinc-600 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-2 block">
                    Nom *
                  </label>
                  <input
                    type="text"
                    value={newCustomerForm.name}
                    onChange={(e) => setNewCustomerForm({ ...newCustomerForm, name: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white font-bold text-sm outline-none focus:ring-1 focus:ring-violet-500/50"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-2 block">
                      Email
                    </label>
                    <input
                      type="email"
                      value={newCustomerForm.email}
                      onChange={(e) => setNewCustomerForm({ ...newCustomerForm, email: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white font-bold text-sm outline-none focus:ring-1 focus:ring-violet-500/50"
                      placeholder="jean@example.com"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-2 block">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      value={newCustomerForm.phone}
                      onChange={(e) => setNewCustomerForm({ ...newCustomerForm, phone: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white font-bold text-sm outline-none focus:ring-1 focus:ring-violet-500/50"
                      placeholder="+33 6 12 34 56 78"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-2 block">
                    Adresse
                  </label>
                  <input
                    type="text"
                    value={newCustomerForm.address}
                    onChange={(e) => setNewCustomerForm({ ...newCustomerForm, address: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white font-bold text-sm outline-none focus:ring-1 focus:ring-violet-500/50"
                    placeholder="123 Rue de la Paix, Paris"
                  />
                </div>

                <div>
                  <label className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-2 block">
                    Notes
                  </label>
                  <textarea
                    value={newCustomerForm.notes}
                    onChange={(e) => setNewCustomerForm({ ...newCustomerForm, notes: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white font-bold text-sm outline-none focus:ring-1 focus:ring-violet-500/50 min-h-[100px]"
                    placeholder="Notes privées sur le client..."
                  />
                </div>

                <div>
                  <label className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-2 block">
                    Tags
                  </label>
                  <div className="flex gap-2 flex-wrap mb-2">
                    {['VIP', 'Régulier', 'Nouveau', 'Fidèle', 'Entreprise'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => {
                          if (newCustomerForm.tags.includes(tag)) {
                            setNewCustomerForm({
                              ...newCustomerForm,
                              tags: newCustomerForm.tags.filter(t => t !== tag)
                            });
                          } else {
                            setNewCustomerForm({
                              ...newCustomerForm,
                              tags: [...newCustomerForm.tags, tag]
                            });
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg font-black text-xs uppercase transition-all ${
                          newCustomerForm.tags.includes(tag)
                            ? 'bg-violet-600 text-white'
                            : 'bg-white/5 text-zinc-500 hover:bg-white/10'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={editingCustomer ? handleUpdateCustomer : handleAddCustomer}
                    className="flex-1 bg-violet-600 hover:bg-violet-500 text-white py-3 rounded-xl font-black text-sm uppercase transition-all"
                  >
                    {editingCustomer ? 'Mettre à jour' : 'Ajouter'}
                  </button>
                  <button
                    onClick={() => {
                      setIsAddingCustomer(false);
                      setEditingCustomer(null);
                      setNewCustomerForm({ name: '', email: '', phone: '', address: '', notes: '', tags: [] });
                    }}
                    className="px-6 bg-white/5 hover:bg-white/10 text-zinc-400 py-3 rounded-xl font-black text-sm uppercase transition-all"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Customer List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredCustomers.length === 0 && (
          <div className="py-24 text-center border border-dashed border-violet-900/20 rounded-[3rem]">
            <Users size={64} className="mx-auto text-zinc-800 mb-6 opacity-20" />
            <p className="text-zinc-600 font-bold italic">
              {searchTerm || filterTag !== 'all' ? 'Aucun client trouvé' : 'Aucun client répertorié pour le moment.'}
            </p>
          </div>
        )}
        {filteredCustomers.map((customer) => (
          <div key={customer.id} className="bg-[#09090b] p-6 rounded-[2.5rem] border border-violet-900/10 hover:border-violet-500/30 transition-all">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
              {/* Avatar & Info */}
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="w-16 h-16 rounded-2xl bg-violet-600/10 flex items-center justify-center text-violet-400 border border-violet-500/20 shadow-inner flex-shrink-0">
                  <User size={32} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-xl font-black text-white uppercase tracking-tighter">{customer.name}</h4>
                    {customer.tags?.map(tag => (
                      <span key={tag} className="bg-violet-600/20 text-violet-400 text-[8px] px-2 py-1 rounded-full border border-violet-500/30 font-black uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-[10px] text-zinc-500">
                    {customer.email && (
                      <span className="flex items-center gap-1.5">
                        <Mail size={12} className="text-violet-500" /> {customer.email}
                      </span>
                    )}
                    {customer.phone && (
                      <span className="flex items-center gap-1.5">
                        <Phone size={12} className="text-violet-500" /> {customer.phone}
                      </span>
                    )}
                    {customer.address && (
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} className="text-violet-500" /> {customer.address}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 px-6 border-l border-violet-900/10">
                <div className="text-center">
                  <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Achats</p>
                  <p className="text-xl font-black text-white">{customer.totalPurchases || 0}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Dépensé</p>
                  <p className="text-xl font-black text-emerald-500">{(customer.totalSpent || 0).toFixed(2)}{currency}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Dernier</p>
                  <p className="text-xs font-black text-zinc-400">{formatDate(customer.lastPurchase)}</p>
                </div>
                {customer.loyaltyPoints !== undefined && customer.loyaltyPoints > 0 && (
                  <div className="text-center">
                    <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Points</p>
                    <p className="text-xl font-black text-amber-500">{customer.loyaltyPoints}</p>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(customer)}
                  className="p-3 bg-white/5 hover:bg-violet-600/20 text-zinc-500 hover:text-violet-400 rounded-xl transition-all"
                  title="Modifier"
                >
                  <Edit3 size={18} />
                </button>
                {customer.email && onSendOffer && (
                  <button 
                    onClick={() => onSendOffer(customer.email!, customer.name)}
                    className="p-3 bg-white/5 hover:bg-blue-600/20 text-zinc-500 hover:text-blue-400 rounded-xl transition-all"
                    title="Envoyer une offre"
                  >
                    <MessageSquare size={18} />
                  </button>
                )}
                {onDeleteClient && (
                  <button 
                    onClick={() => onDeleteClient(customer.id)}
                    className="p-3 bg-white/5 hover:bg-red-600/20 text-zinc-500 hover:text-red-500 rounded-xl transition-all"
                    title="Supprimer"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* Notes */}
            {customer.notes && (
              <div className="mt-4 pt-4 border-t border-violet-900/10">
                <p className="text-xs text-zinc-500 italic">{customer.notes}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

