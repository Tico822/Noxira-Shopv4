import React from 'react';
import { Product } from '../../types';

interface DiscordEmbedProps {
  product: Partial<Product>;
  currency?: string;
}

export const DiscordEmbed: React.FC<DiscordEmbedProps> = ({ product, currency = '€' }) => {
  return (
    <div className="bg-[#09090b] rounded-xl border border-violet-900/40 p-5 max-w-md w-full shadow-[0_0_30px_rgba(139,92,246,0.1)] relative overflow-hidden group">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-violet-600 shadow-[0_0_10px_#8b5cf6]" />
      
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div className="text-[10px] font-black tracking-widest text-violet-500 uppercase">Annonce de Vente</div>
          <div className="w-2 h-2 rounded-full bg-violet-500 shadow-[0_0_5px_#8b5cf6]" />
        </div>
        
        <div className="text-xl font-black text-white group-hover:text-violet-400 transition-colors">
          {product.name || "Produit Premium"}
        </div>
        
        <div className="grid grid-cols-2 gap-3 mt-1">
          <div className="bg-[#121214] p-3 rounded-xl border border-violet-900/20 relative overflow-hidden">
            {product.originalPrice && (
              <div className="absolute top-2 right-2 bg-violet-600 text-white text-[7px] font-black px-1.5 py-0.5 rounded-full shadow-[0_0_8px_#8b5cf6]">
                SALE
              </div>
            )}
            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-tighter">
              {product.originalPrice ? '💰 Prix Spécial' : '💰 Prix Fixe'}
            </span>
            <div className="flex items-center gap-2">
               <div className="text-lg font-black text-violet-300">{product.price || "0.00"}{currency}</div>
               {product.originalPrice && (
                 <div className="text-[10px] font-bold text-zinc-600 line-through decoration-red-500/50">{product.originalPrice}{currency}</div>
               )}
            </div>
          </div>
          <div className="bg-[#121214] p-3 rounded-xl border border-violet-900/20">
            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-tighter">📦 Stock Restant</span>
            <div className={`text-lg font-black ${Number(product.stock) <= 5 ? 'text-red-500' : 'text-emerald-500'}`}>
              {product.stock ?? 0} PCS
            </div>
          </div>
        </div>

        <div className="flex gap-4 items-start mt-2">
          {product.imageUrl && (
            <div className="w-1/2 rounded-xl overflow-hidden border border-violet-900/20 relative group-hover:border-violet-600/50 transition-colors flex-shrink-0">
               <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800';
                }}
              />
            </div>
          )}
          
          <div className="flex-1 text-xs text-zinc-400 leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/5 h-full min-h-[100px]">
            <p className="font-bold text-violet-500 uppercase text-[9px] tracking-widest mb-2">Description</p>
            {product.description || "Une description élégante de votre produit sera affichée ici..."}
          </div>
        </div>

        <div className="mt-1 flex items-center justify-between">
          <span className="text-[9px] font-medium text-zinc-600 uppercase tracking-widest">
            {localStorage.getItem('botBio') || 'Propulsé par Noxira'}
          </span>
          <span className="text-[9px] text-zinc-600">
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};
