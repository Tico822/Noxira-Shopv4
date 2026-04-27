import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { Product } from '../../types';
import { DiscordEmbed } from '../shared/DiscordEmbed';

import { Edit2, Trash2, Check, X as CloseIcon, Save } from 'lucide-react';

interface CreateViewProps {
  formData: Partial<Product>;
  setFormData: (data: Partial<Product>) => void;
  handleAddProduct: (e: React.FormEvent) => void;
  setView: (view: any) => void;
  isEditing?: boolean;
  categories: string[];
  onAddCategory: (name: string) => void;
  onUpdateCategory: (oldName: string, newName: string) => void;
  onDeleteCategory: (name: string) => void;
  currency?: string;
}

export const CreateView: React.FC<CreateViewProps> = ({ 
  formData, 
  setFormData, 
  handleAddProduct, 
  setView,
  isEditing = false,
  categories,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
  currency = '€'
}) => {
  const [newCategoryName, setNewCategoryName] = React.useState('');
  const [showCategoryMgr, setShowCategoryMgr] = React.useState(false);
  const [editingCat, setEditingCat] = React.useState<string | null>(null);
  const [editCatValue, setEditCatValue] = React.useState('');

  const handleAddCat = (e: React.MouseEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      onAddCategory(newCategoryName.trim());
      setFormData({ ...formData, category: newCategoryName.trim() });
      setNewCategoryName('');
    }
  };
  return (
    <motion.div 
      key="create"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-10"
    >
      <form onSubmit={handleAddProduct} className="bg-[#09090b] p-10 rounded-[2.5rem] border border-violet-900/20 space-y-8 shadow-2xl">
        <div className="flex justify-between items-center mb-2">
           <h3 className="text-xl font-black text-white uppercase tracking-tighter">
             {isEditing ? 'Modifier l\'article' : 'Créer un article'}
           </h3>
           {isEditing && (
             <span className="text-[10px] font-black text-violet-500 bg-violet-500/10 px-3 py-1 rounded-full border border-violet-500/20 uppercase tracking-widest">Mode Edition</span>
           )}
        </div>
        <div className="space-y-3">
          <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">Nom de l'article</label>
          <input 
            required
            type="text" 
            className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold placeholder:text-zinc-700"
            placeholder="Ex: Nitro Boost 1 Mois"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">Prix de Vente (€)</label>
            <input 
              required
              type="text" 
              className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold placeholder:text-zinc-700"
              placeholder="9.99"
              value={formData.price}
              onChange={e => setFormData({...formData, price: e.target.value})}
            />
          </div>
          <div className="space-y-3">
            <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">Prix d'Achat (Coût)</label>
            <input 
              required
              type="text" 
              className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold placeholder:text-zinc-700"
              placeholder="4.50"
              value={formData.purchasePrice}
              onChange={e => setFormData({...formData, purchasePrice: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">Stock de Départ</label>
            <input 
              required
              type="number" 
              className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold placeholder:text-zinc-700"
              placeholder="10"
              value={formData.stock}
              onChange={e => setFormData({...formData, stock: parseInt(e.target.value) || 0})}
            />
          </div>
          <div className="space-y-3">
            <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1 text-violet-400 italic flex items-center gap-2"><Save size={12}/> Note Privée</label>
            <input 
              type="text" 
              className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold placeholder:text-zinc-700"
              placeholder="Source fournisseur..."
              value={formData.privateNotes}
              onChange={e => setFormData({...formData, privateNotes: e.target.value})}
            />
          </div>
        </div>

        <div className="p-8 bg-violet-600/5 border border-violet-500/10 rounded-[2rem] space-y-6">
           <div className="flex justify-between items-center border-b border-violet-900/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="bg-violet-600/20 p-2 rounded-lg text-violet-400">
                  <Check size={14} strokeWidth={3} />
                </div>
                <label className="text-xs font-black text-white uppercase tracking-widest">Système de Promotion</label>
              </div>
              <button 
                type="button"
                onClick={() => setFormData({ ...formData, originalPrice: formData.originalPrice ? undefined : (formData.price || '0') })}
                className={`w-12 h-6 rounded-full transition-all relative ${formData.originalPrice !== undefined ? 'bg-violet-600 shadow-[0_0_15px_rgba(139,92,246,0.5)]' : 'bg-zinc-800'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-md ${formData.originalPrice !== undefined ? 'right-1' : 'left-1'}`} />
              </button>
           </div>
           
           {formData.originalPrice !== undefined && (
             <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Ancien Prix (€)</label>
                    <input 
                      type="text" 
                      className="w-full bg-[#09090b] border border-violet-900/20 rounded-xl py-3 px-5 focus:outline-none focus:ring-1 focus:ring-violet-500/50 text-white font-bold placeholder:text-zinc-800"
                      placeholder="Ex: 19.99"
                      value={formData.originalPrice}
                      onChange={e => setFormData({...formData, originalPrice: e.target.value})}
                    />
                  </div>
                  <div className="flex flex-col justify-end pb-1">
                    <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl p-3 text-center">
                      <span className="text-[10px] font-black text-violet-400 uppercase tracking-widest block mb-0.5">Économie</span>
                      <span className="text-sm font-black text-white">
                        {(!isNaN(Number(formData.originalPrice)) && !isNaN(Number(formData.price)) && Number(formData.originalPrice) > Number(formData.price)) 
                          ? `-${Math.round((1 - Number(formData.price) / Number(formData.originalPrice)) * 100)}%`
                          : '0%'
                        }
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                   <p className="text-[10px] text-zinc-500 font-medium leading-relaxed italic">
                    L'article sera marqué avec un badge <span className="text-violet-400 font-bold uppercase">"Sale"</span>. Le prix d'origine sera affiché barré sur Discord et sur votre interface.
                   </p>
                </div>
             </motion.div>
           )}
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">URL de l'Illustration</label>
          <input 
            required
            type="url" 
            className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold placeholder:text-zinc-700"
            placeholder="https://images.unsplash.com/..."
            value={formData.imageUrl}
            onChange={e => setFormData({...formData, imageUrl: e.target.value})}
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">Catégorie</label>
            <button 
              type="button"
              onClick={() => setShowCategoryMgr(!showCategoryMgr)}
              className="text-[10px] font-black text-violet-400 hover:text-violet-300 uppercase tracking-widest"
            >
              {showCategoryMgr ? 'Fermer la gestion' : 'Gérer les catégories'}
            </button>
          </div>
          
          {showCategoryMgr ? (
            <div className="space-y-4 bg-white/[0.02] p-6 rounded-3xl border border-violet-900/10">
              <div className="flex gap-2 mb-4">
                <input 
                  type="text" 
                  className="flex-1 bg-[#121214] border border-violet-900/20 rounded-xl py-3 px-4 focus:outline-none focus:ring-1 focus:ring-violet-500/50 text-white font-bold text-sm"
                  placeholder="Nouveau nom..."
                  value={newCategoryName}
                  onChange={e => setNewCategoryName(e.target.value)}
                />
                <button 
                  onClick={handleAddCat}
                  className="bg-violet-600 hover:bg-violet-500 text-white px-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all"
                >
                  Ajouter
                </button>
              </div>

              <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                {categories.map(cat => (
                  <div key={cat} className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-white/5">
                    {editingCat === cat ? (
                      <input 
                        className="bg-[#121214] border-none focus:ring-0 text-white font-bold text-sm p-0 w-full"
                        value={editCatValue}
                        onChange={e => setEditCatValue(e.target.value)}
                        autoFocus
                      />
                    ) : (
                      <span className="text-sm font-bold text-zinc-300">{cat}</span>
                    )}
                    
                    <div className="flex gap-2">
                      {editingCat === cat ? (
                        <>
                          <button onClick={() => { onUpdateCategory(cat, editCatValue); setEditingCat(null); }} className="text-emerald-500 hover:text-emerald-400"><Check size={16} /></button>
                          <button onClick={() => setEditingCat(null)} className="text-zinc-500 hover:text-white"><CloseIcon size={16} /></button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => { setEditingCat(cat); setEditCatValue(cat); }} className="text-zinc-500 hover:text-violet-400"><Edit2 size={14} /></button>
                          <button onClick={() => onDeleteCategory(cat)} className="text-zinc-500 hover:text-red-500"><Trash2 size={14} /></button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <select 
              className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold appearance-none cursor-pointer"
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          )}
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-zinc-500 uppercase tracking-widest ml-1">Description Détaillée</label>
          <textarea 
            required
            rows={4}
            className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-medium placeholder:text-zinc-700 resize-none"
            placeholder="Décrivez précisément votre offre..."
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
        </div>

        <div className="flex gap-6 pt-4">
          <button 
            type="button"
            onClick={() => setView('dashboard')}
            className="flex-1 bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white font-black py-4 px-6 rounded-2xl transition-all uppercase tracking-widest text-xs"
          >
            Annuler
          </button>
          <button 
            type="submit"
            className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-black py-4 px-6 rounded-2xl transition-all shadow-[0_10px_30px_rgba(139,92,246,0.3)] uppercase tracking-widest text-xs"
          >
            {isEditing ? 'Mettre à jour' : 'Valider l\'Offre'}
          </button>
        </div>
      </form>

      <div className="space-y-8">
        <h3 className="text-lg font-black text-zinc-500 uppercase tracking-widest flex items-center gap-3 ml-2">
          <div className="w-8 h-[2px] bg-violet-500" /> Prévisualisation Live
        </h3>
        <div className="bg-[#09090b] p-12 rounded-[2.5rem] border border-violet-900/20 flex items-center justify-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.05)_0%,transparent_100%)]" />
          <DiscordEmbed product={formData} currency={currency} />
        </div>
        <div className="bg-violet-950/10 border border-violet-500/10 p-8 rounded-[2rem]">
          <h4 className="text-violet-400 font-black mb-4 flex items-center gap-3 uppercase tracking-widest text-sm">
            <AlertCircle size={20} />
            Protocole de diffusion
          </h4>
          <ul className="text-sm text-zinc-500 space-y-3 font-medium">
            <li className="flex items-start gap-3"><span className="text-violet-500 font-black">•</span> L'annonce sera générée avec un style Embed Discord optimisé.</li>
            <li className="flex items-start gap-3"><span className="text-violet-500 font-black">•</span> Le suivi de stock est synchronisé en temps réel.</li>
            <li className="flex items-start gap-3"><span className="text-violet-500 font-black">•</span> Chaque vente est tracée dans le journal d'activité.</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};
