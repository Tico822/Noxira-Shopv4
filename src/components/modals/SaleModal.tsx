import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, X, MapPin, FileText, Mail, Save } from 'lucide-react';
import { Product } from '../../types';
import { cn } from '../../utils/cn';

interface SaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  saleDetails: {
    customerName: string;
    customerAddress: string;
    customerEmail: string;
    customerNotes: string;
    amount: number;
  };
  setSaleDetails: (details: any) => void;
  handleConfirmSale: (e: React.FormEvent) => void;
}

export const SaleModal: React.FC<SaleModalProps> = ({ 
  isOpen, 
  onClose, 
  product, 
  saleDetails, 
  setSaleDetails, 
  handleConfirmSale 
}) => {
  return (
    <AnimatePresence>
      {isOpen && product && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 40 }}
            className="relative w-full max-w-lg bg-[#09090b] rounded-[2.5rem] border border-violet-900/30 shadow-[0_0_100px_rgba(139,92,246,0.15)] overflow-hidden"
          >
            <div className="p-8 border-b border-violet-900/20 flex justify-between items-center bg-violet-950/5">
              <h3 className="text-2xl font-black flex items-center gap-4 text-white uppercase tracking-tighter">
                <div className="bg-orange-500/20 p-3 rounded-2xl border border-orange-500/20 text-orange-400">
                  <ArrowDownRight size={24} />
                </div>
                Enregistrer Vente
              </h3>
              <button 
                onClick={onClose}
                className="p-3 hover:bg-white/5 rounded-full text-zinc-500 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleConfirmSale} className="p-8 space-y-6">
              <div className="flex items-center gap-5 p-5 bg-white/5 rounded-3xl border border-white/5 mb-2">
                <img src={product.imageUrl} className="w-16 h-16 rounded-2xl object-cover border border-violet-900/20" />
                <div>
                  <p className="font-black text-white text-lg tracking-tight">{product.name}</p>
                  <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mt-1">Disponibilité: {product.stock} unités</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Quantité</label>
                  <input 
                    required
                    type="number" 
                    min="1"
                    max={product.stock}
                    className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-3 px-5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold"
                    value={saleDetails.amount}
                    onChange={e => setSaleDetails({...saleDetails, amount: parseInt(e.target.value) || 1})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Nom Client</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-3 px-5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold"
                    placeholder="Jean Dupont"
                    value={saleDetails.customerName}
                    onChange={e => setSaleDetails({...saleDetails, customerName: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Adresse / Contact</label>
                <div className="relative">
                   <div className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500"><MapPin size={16} /></div>
                   <input 
                    required
                    type="text" 
                    className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-3 pl-12 pr-5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold"
                    placeholder="Discord ID ou Adresse"
                    value={saleDetails.customerAddress}
                    onChange={e => setSaleDetails({...saleDetails, customerAddress: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Email du Client (Facultatif)</label>
                <div className="relative">
                   <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"><Mail size={16} /></div>
                   <input 
                    type="email" 
                    className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-3 pl-12 pr-5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-bold"
                    placeholder="client@email.com"
                    value={saleDetails.customerEmail || ''}
                    onChange={e => setSaleDetails({...saleDetails, customerEmail: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Notes Client</label>
                <div className="relative">
                  <div className="absolute left-4 top-4 text-zinc-600"><FileText size={16} /></div>
                  <textarea 
                    rows={2}
                    className="w-full bg-[#121214] border border-violet-900/20 rounded-2xl py-4 pl-12 pr-5 focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white font-medium resize-none"
                    placeholder="Détails de commande..."
                    value={saleDetails.customerNotes}
                    onChange={e => setSaleDetails({...saleDetails, customerNotes: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex gap-6 pt-4">
                <button 
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-4 px-6 rounded-2xl font-black text-zinc-500 hover:text-white hover:bg-white/5 transition-colors uppercase tracking-widest text-xs"
                >
                  Fermer
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-violet-600 hover:bg-violet-500 text-white font-black py-4 px-6 rounded-2xl transition-all shadow-[0_10px_30px_rgba(139,92,246,0.3)] uppercase tracking-widest text-xs active:scale-95"
                >
                  Valider Vente
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
