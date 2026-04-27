import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hash, X, Check, Send } from 'lucide-react';
import { Product, Destination } from '../../types';

interface AnnounceModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAnnounce: (product: Product, destinations: Destination[]) => void;
  destinations: Destination[];
}

export const AnnounceModal: React.FC<AnnounceModalProps> = ({ 
  isOpen, 
  onClose, 
  product, 
  onAnnounce,
  destinations
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen && destinations.length > 0) {
      setSelectedIds([destinations[0].id]);
    }
  }, [isOpen, destinations]);

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSend = () => {
    if (!product) return;
    const targets = destinations.filter(d => selectedIds.includes(d.id));
    if (targets.length === 0) {
      alert('Veuillez sélectionner au moins un salon.');
      return;
    }
    onAnnounce(product, targets);
    onClose();
  };

  const selectAll = () => {
    if (selectedIds.length === destinations.length) setSelectedIds([]);
    else setSelectedIds(destinations.map(d => d.id));
  };

  return (
    <AnimatePresence>
      {isOpen && product && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/90 backdrop-blur-md" />
          <motion.div initial={{ scale: 0.9, opacity: 0, y: 40 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 40 }} className="relative w-full max-w-md bg-[#09090b] rounded-[2.5rem] border border-violet-900/30 shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-violet-900/20 bg-violet-950/5 flex justify-between items-center">
              <h3 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                <Send size={20} className="text-violet-400" /> Diffuser l'Annonce
              </h3>
              <button onClick={onClose} className="text-zinc-500 hover:text-white"><X size={24} /></button>
            </div>

            <div className="p-8 space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <img src={product.imageUrl} className="w-12 h-12 rounded-lg object-cover" />
                <p className="font-bold text-white truncate">{product.name}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Sélectionner les salons</p>
                  {destinations.length > 1 && (
                    <button onClick={selectAll} className="text-[10px] font-black text-violet-400 uppercase tracking-widest hover:text-violet-300">
                      {selectedIds.length === destinations.length ? 'Tout décocher' : 'Tout cocher'}
                    </button>
                  )}
                </div>
                {destinations.length === 0 ? (
                  <p className="text-xs text-orange-400 bg-orange-400/10 p-4 rounded-xl border border-orange-400/20">Aucun salon configuré. Allez dans les paramètres.</p>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                    {destinations.map(dest => (
                      <button 
                        key={dest.id}
                        onClick={() => toggleSelect(dest.id)}
                        className={`w-full flex flex-col p-5 rounded-[2rem] border transition-all ${
                          selectedIds.includes(dest.id) 
                            ? 'bg-violet-600/10 border-violet-500/50 text-white shadow-[0_0_20px_rgba(139,92,246,0.1)]' 
                            : 'bg-black/40 border-white/5 text-zinc-500 hover:border-white/10'
                        }`}
                      >
                        <div className="w-full flex items-center justify-between mb-1">
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-500">{dest.serverName}</span>
                          {selectedIds.includes(dest.id) && <Check size={16} className="text-violet-400" />}
                        </div>
                        <div className="flex items-center gap-2 font-black text-base">
                          <Hash size={18} className={selectedIds.includes(dest.id) ? 'text-violet-400' : 'text-zinc-600'} />
                          {dest.channelName}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button 
                onClick={handleSend}
                disabled={destinations.length === 0}
                className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-2xl transition-all shadow-[0_10px_30px_rgba(139,92,246,0.3)] uppercase tracking-widest text-xs"
              >
                Envoyer à {selectedIds.length} salon{selectedIds.length > 1 ? 's' : ''}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
