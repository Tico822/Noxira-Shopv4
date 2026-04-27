import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Send, Package, Tag, Info, Calendar, DollarSign, Award, FileText, Edit3, Trash2, Check } from 'lucide-react';
import { Product } from '../../types';
import { cn } from '../../utils/cn';

interface ProductDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAnnounce: (product: Product) => void;
  onExpressSale: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Product>) => void;
  currency?: string;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ 
  isOpen, 
  onClose, 
  product, 
  onAnnounce, 
  onExpressSale,
  onEdit,
  onDelete,
  onUpdate,
  currency = '€'
}) => {
  if (!product) return null;

  const [isEditingNotes, setIsEditingEditingNotes] = React.useState(false);
  const [isEditingPromo, setIsEditingPromo] = React.useState(false);
  const [isEditingPrice, setIsEditingPrice] = React.useState(false);

  const purchasePrice = parseFloat(product.purchasePrice) || 0;
  const salePrice = parseFloat(product.price) || 0;
  const profit = salePrice - purchasePrice;

  const handleDelete = () => {
    onDelete(product.id);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-5xl bg-[#09090b] rounded-[3rem] border border-violet-900/30 shadow-[0_0_100px_rgba(139,92,246,0.15)] overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Control Bar Top Left */}
            <div className="absolute top-6 left-6 z-10 flex gap-2">
              <button 
                onClick={() => onEdit(product)}
                className="p-3 bg-violet-600 hover:bg-violet-500 text-white rounded-2xl transition-all shadow-lg shadow-violet-600/20"
                title="Modifier tout l'article"
              >
                <Edit3 size={18} />
              </button>
              <button 
                onClick={handleDelete}
                className="p-3 bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white rounded-2xl transition-all border border-red-500/20"
                title="Supprimer"
              >
                <Trash2 size={18} />
              </button>
            </div>

            {/* Close Button Top Right */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-3 bg-black/40 hover:bg-white/10 text-white rounded-full transition-all border border-white/5 backdrop-blur-md"
            >
              <X size={20} />
            </button>

            {/* Left Side: Large Image */}
            <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden bg-zinc-900">
               <img 
                src={product.imageUrl} 
                className="w-full h-full object-cover"
                alt={product.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8">
                 <span className="px-4 py-2 bg-violet-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg">
                   {product.category}
                 </span>
              </div>
            </div>

            {/* Right Side: Information */}
            <div className="flex-1 p-8 md:p-12 overflow-y-auto custom-scrollbar space-y-8">
               <div>
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">{product.name}</h2>
                  <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <Calendar size={14} className="text-violet-500" /> 
                    Mis à jour le {new Date(product.lastUpdated).toLocaleDateString()}
                  </p>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 space-y-1 relative group">
                     <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2"><Tag size={12} /> Prix Public</p>
                     
                     <div className="flex items-center gap-3">
                        {isEditingPrice ? (
                          <input 
                            autoFocus
                            className="bg-[#121214] border border-violet-500/30 rounded-lg px-3 py-1 text-white font-black text-2xl w-24 outline-none shadow-inner"
                            defaultValue={product.price}
                            onBlur={(e) => {
                              onUpdate(product.id, { price: e.target.value });
                              setIsEditingPrice(false);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') e.currentTarget.blur();
                            }}
                          />
                        ) : (
                          <span onClick={() => setIsEditingPrice(true)} className="text-3xl font-black text-white cursor-pointer hover:text-violet-400 transition-colors">
                            {product.price}{currency}
                          </span>
                        )}

                        {isEditingPromo ? (
                          <div className="flex items-center gap-1 animate-in slide-in-from-left-2 duration-200">
                             <input 
                               autoFocus
                               className="bg-[#121214] border border-violet-500/30 rounded-lg px-2 py-1 text-zinc-400 font-bold text-xs w-16 outline-none shadow-inner"
                               placeholder="Barré"
                               defaultValue={product.originalPrice || ''}
                               onBlur={(e) => {
                                 onUpdate(product.id, { originalPrice: e.target.value || undefined });
                                 setIsEditingPromo(false);
                               }}
                               onKeyDown={(e) => {
                                 if (e.key === 'Enter') e.currentTarget.blur();
                               }}
                             />
                             <button onClick={() => setIsEditingPromo(false)} className="text-violet-400"><Check size={14} /></button>
                          </div>
                        ) : (
                          <>
                            {product.originalPrice ? (
                              <span onClick={() => setIsEditingPromo(true)} className="text-sm font-bold text-zinc-600 line-through decoration-red-500/50 cursor-pointer hover:text-red-400 transition-colors">
                                {product.originalPrice}{currency}
                              </span>
                            ) : (
                              <button onClick={() => setIsEditingPromo(true)} className="text-[8px] font-black text-violet-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity bg-violet-500/10 px-2 py-1 rounded-md border border-violet-500/20">
                                + PROMO
                              </button>
                            )}
                          </>
                        )}
                     </div>
                  </div>
                  <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 space-y-1 relative group/stock">
                     <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2"><Package size={12} /> Disponibilité</p>
                     <div className="flex items-center gap-2">
                        <input 
                          type="number"
                          className={cn(
                            "bg-transparent border-none p-0 text-3xl font-black outline-none w-20 focus:ring-1 focus:ring-violet-500/30 rounded",
                            product.stock <= 5 ? "text-red-500" : "text-emerald-500"
                          )}
                          defaultValue={product.stock}
                          onBlur={(e) => onUpdate(product.id, { stock: parseInt(e.target.value) || 0 })}
                        />
                        <span className="text-xs text-zinc-600 font-black uppercase">PCS</span>
                        <Edit3 size={10} className="text-zinc-700 opacity-0 group-hover/stock:opacity-100 transition-opacity" />
                     </div>
                  </div>
               </div>

               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-[10px] font-black text-violet-400 uppercase tracking-[0.2em] flex items-center gap-2">
                      <Info size={14} /> Description du produit
                    </h4>
                  </div>
                  <div className="relative group/desc">
                    <textarea 
                      className="w-full bg-white/[0.02] p-6 rounded-3xl border border-white/5 text-zinc-400 text-sm leading-relaxed font-medium whitespace-pre-wrap outline-none focus:ring-1 focus:ring-violet-500/50 transition-all resize-none min-h-[120px]"
                      defaultValue={product.description}
                      onBlur={(e) => onUpdate(product.id, { description: e.target.value })}
                      placeholder="Ajouter une description..."
                    />
                    <Edit3 size={12} className="absolute top-4 right-4 text-zinc-700 opacity-0 group-hover/desc:opacity-100 transition-opacity pointer-events-none" />
                  </div>
               </div>

               {/* Admin Stats Section */}
               <div className="pt-6 border-t border-violet-900/10 space-y-4">
                  <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Données Administrateur</h4>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="flex items-center gap-4 p-4 bg-violet-600/5 rounded-2xl border border-violet-500/10 relative group/buy">
                        <div className="bg-violet-600/20 p-2 rounded-lg text-violet-400"><DollarSign size={16} /></div>
                        <div className="flex-1">
                          <p className="text-[9px] font-black text-zinc-600 uppercase">Coût d'achat</p>
                          <input 
                            className="bg-transparent border-none p-0 text-sm font-black text-white outline-none w-full focus:ring-1 focus:ring-violet-500/30 rounded"
                            defaultValue={product.purchasePrice}
                            onBlur={(e) => onUpdate(product.id, { purchasePrice: e.target.value })}
                          />
                        </div>
                        <Edit3 size={10} className="text-zinc-700 opacity-0 group-hover/buy:opacity-100 absolute top-2 right-2" />
                     </div>
                     <div className="flex items-center gap-4 p-4 bg-emerald-600/5 rounded-2xl border border-emerald-500/10">
                        <div className="bg-emerald-600/20 p-2 rounded-lg text-emerald-400"><Award size={16} /></div>
                        <div>
                          <p className="text-[9px] font-black text-zinc-600 uppercase">Bénéfice/unité</p>
                          <p className="text-sm font-black text-emerald-400">+{profit.toFixed(2)}{currency}</p>
                        </div>
                     </div>
                  </div>
                  <div className="space-y-3">
                    <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Notes Fournisseur</p>
                    {isEditingNotes ? (
                      <div className="flex flex-col gap-2">
                        <textarea 
                          autoFocus
                          rows={3}
                          className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl p-4 text-white font-medium text-xs resize-none outline-none focus:ring-1 focus:ring-violet-500/50"
                          defaultValue={product.privateNotes}
                          onBlur={(e) => {
                            onUpdate(product.id, { privateNotes: e.target.value });
                            setIsEditingEditingNotes(false);
                          }}
                        />
                        <button onClick={() => setIsEditingEditingNotes(false)} className="w-full py-2 bg-violet-600 text-white font-black text-[9px] uppercase tracking-widest rounded-xl">Enregistrer Note</button>
                      </div>
                    ) : (
                      <div 
                        onClick={() => setIsEditingEditingNotes(true)}
                        className="flex items-start gap-4 p-5 bg-amber-600/5 rounded-2xl border border-amber-500/10 cursor-pointer hover:bg-amber-600/10 transition-all group/note"
                      >
                         <FileText size={16} className="text-amber-500 mt-1" />
                         <div className="flex-1">
                            <p className="text-xs font-bold text-amber-200/70 mt-1 italic">
                              {product.privateNotes || "Cliquer pour ajouter une note..."}
                            </p>
                         </div>
                         <Edit3 size={14} className="text-zinc-700 opacity-0 group-hover/note:opacity-100 transition-opacity" />
                      </div>
                    )}
                  </div>
               </div>

               {/* Action Buttons */}
               <div className="pt-8 flex gap-4">
                  <button 
                    onClick={() => onAnnounce(product)}
                    className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-black py-5 rounded-2xl transition-all shadow-[0_10px_30px_rgba(139,92,246,0.3)] uppercase tracking-widest text-xs flex items-center justify-center gap-3 active:scale-95"
                  >
                    <Send size={18} /> Diffuser sur Discord
                  </button>
                  <button 
                    onClick={() => onExpressSale(product)}
                    className="px-8 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl transition-all shadow-[0_10px_30px_rgba(16,185,129,0.2)] flex items-center justify-center active:scale-95"
                    title="Vente Express"
                  >
                    <Zap size={20} fill="white" strokeWidth={0} />
                  </button>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
