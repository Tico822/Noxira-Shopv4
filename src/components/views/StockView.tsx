import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Clock, ArrowDownRight, Plus } from 'lucide-react';
import { Product } from '../../types';

interface StockViewProps {
  products: Product[];
  handleUpdateStock: (id: string, amount: number) => void;
}

export const StockView: React.FC<StockViewProps> = ({ products, handleUpdateStock }) => {
  return (
    <motion.div 
      key="stock"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-[#09090b] rounded-[2.5rem] border border-violet-900/20 overflow-hidden shadow-2xl"
    >
      <div className="p-10 border-b border-violet-900/20 flex justify-between items-center bg-violet-950/5">
        <h3 className="text-2xl font-black flex items-center gap-4 text-white uppercase tracking-tighter">
          <div className="bg-violet-600/20 p-3 rounded-2xl border border-violet-500/20 text-violet-400">
            <ShoppingCart size={24} />
          </div>
          Gestion des Inventaires
        </h3>
        <div className="flex gap-2">
          <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/5 flex items-center gap-2">
            <Clock size={14} className="text-violet-500" /> Mis à jour: {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-zinc-600 text-[10px] uppercase tracking-[0.3em] font-black border-b border-violet-900/10 bg-black/20">
              <th className="px-10 py-6">Désignation</th>
              <th className="px-10 py-6">Catégorie</th>
              <th className="px-10 py-6 text-center">Disponibilité</th>
              <th className="px-10 py-6 text-right">Contrôle Flux</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-violet-900/10">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-violet-600/[0.03] transition-colors group">
                <td className="px-10 py-7">
                    <div className="flex items-center gap-5 min-w-[300px]">
                      <div className="relative flex-shrink-0">
                        <img 
                          src={product.imageUrl} 
                          className="w-16 h-16 rounded-2xl object-cover border border-violet-900/20 group-hover:border-violet-500/50 transition-colors shadow-lg shadow-violet-500/10" 
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=200';
                          }}
                        />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-violet-600 rounded-full border-2 border-[#09090b] shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                      </div>
                      <span className="font-black text-white text-lg tracking-tight group-hover:text-violet-400 transition-colors truncate">{product.name}</span>
                    </div>
                </td>
                <td className="px-10 py-7">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-violet-500/5 px-4 py-2 rounded-xl text-zinc-500 border border-violet-500/10">{product.category}</span>
                </td>
                <td className="px-10 py-7">
                  <div className="flex flex-col items-center gap-2">
                    <span className={`text-2xl font-black tabular-nums ${product.stock <= 5 ? 'text-red-500' : 'text-violet-400'}`}>
                      {product.stock} <span className="text-[10px] text-zinc-600 ml-1">PCS</span>
                    </span>
                    <div className="w-32 h-1.5 bg-violet-950/30 rounded-full overflow-hidden border border-violet-500/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, (product.stock / 20) * 100)}%` }}
                        className={`h-full ${product.stock <= 5 ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]'}`}
                      />
                    </div>
                  </div>
                </td>
                <td className="px-10 py-7">
                  <div className="flex justify-end gap-3">
                    <button 
                      onClick={() => handleUpdateStock(product.id, -1)}
                      className="group/btn flex items-center gap-2 bg-red-500/5 hover:bg-red-500 text-red-500 hover:text-white px-5 py-3 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest border border-red-500/10 active:scale-95"
                    >
                      <ArrowDownRight size={14} className="group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" /> Vente
                    </button>
                    <button 
                      onClick={() => handleUpdateStock(product.id, 1)}
                      className="group/btn flex items-center gap-2 bg-violet-500/5 hover:bg-violet-600 text-violet-400 hover:text-white px-5 py-3 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest border border-violet-500/10 active:scale-95"
                    >
                      <Plus size={14} /> Restock
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};
