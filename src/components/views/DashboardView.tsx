import React from 'react';
import { motion } from 'framer-motion';
import { Package, TrendingUp, AlertCircle, Search, Trash2, Zap, Edit3 } from 'lucide-react';
import { Product } from '../../types';
import { cn } from '../../utils/cn';

interface DashboardViewProps {
  products: Product[];
  filteredProducts: Product[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  handleDelete: (id: string) => void;
  onEdit: (product: Product) => void;
  onAnnounce: (product: Product) => void;
  onExpressSale: (product: Product) => void;
  onProductClick: (product: Product) => void;
  currency?: string;
  layout?: 'grid' | 'list';
  categories: string[];
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ 
  products, 
  filteredProducts, 
  searchTerm, 
  setSearchTerm, 
  handleDelete,
  onEdit,
  onAnnounce,
  onExpressSale,
  onProductClick,
  currency = '€',
  layout = 'grid',
  categories,
  activeCategory,
  onCategoryChange
}) => {
  return (
    <motion.div 
      key="dashboard"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <div className="bg-[#09090b] backdrop-blur-xl p-6 rounded-[2rem] border border-violet-900/20 flex items-center gap-5 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)]">
          <div className="bg-violet-500/10 p-4 rounded-2xl text-violet-400 border border-violet-500/20">
            <Package size={32} strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Produits Actifs</p>
            <p className="text-4xl font-black text-white tabular-nums tracking-tight">{products.length}</p>
          </div>
        </div>
        <div className="bg-[#09090b] backdrop-blur-xl p-6 rounded-[2rem] border border-violet-900/20 flex items-center gap-5 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)]">
          <div className="bg-violet-500/10 p-4 rounded-2xl text-violet-400 border border-violet-500/20">
            <TrendingUp size={32} strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Stock Global</p>
            <p className="text-4xl font-black text-white tabular-nums tracking-tight">{products.reduce((acc, p) => acc + p.stock, 0)}</p>
          </div>
        </div>
        <div className="bg-[#09090b] backdrop-blur-xl p-6 rounded-[2rem] border border-violet-900/20 flex items-center gap-5 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)]">
          <div className="bg-red-500/10 p-4 rounded-2xl text-red-400 border border-red-500/20">
            <AlertCircle size={32} strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Alerte Stock</p>
            <p className="text-4xl font-black text-red-400 tabular-nums tracking-tight">{products.filter(p => p.stock <= 5).length}</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={20} />
            <input 
              type="text" 
              placeholder="Rechercher une annonce..."
              className="w-full bg-[#09090b] border border-violet-900/20 rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all placeholder:text-zinc-700 text-white font-bold text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 bg-[#09090b] p-1.5 rounded-2xl border border-violet-900/10 overflow-x-auto no-scrollbar max-w-full">
            <button
              onClick={() => onCategoryChange('all')}
              className={cn(
                "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap",
                activeCategory === 'all' ? "bg-violet-600 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              Tous
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap",
                  activeCategory === cat ? "bg-violet-600 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={cn(
        layout === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8" 
          : "flex flex-col gap-4"
      )}>
        {filteredProducts.map((product) => (
          <motion.div 
            layout
            key={product.id} 
            onClick={() => onProductClick(product)}
            className={cn(
              "bg-[#09090b] border border-violet-900/20 overflow-hidden shadow-2xl group hover:border-violet-500/40 transition-all duration-500 cursor-pointer relative",
              layout === 'grid' ? "rounded-[2.5rem] flex flex-col" : "rounded-3xl flex items-center p-4 gap-6"
            )}
          >
            <div className={cn(
              "overflow-hidden relative flex-shrink-0",
              layout === 'grid' ? "w-full h-64" : "w-32 h-32 rounded-2xl"
            )}>
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-60" />
              <div className="absolute top-4 left-4">
                <span className="text-[10px] font-black uppercase text-violet-400 bg-violet-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-violet-500/20">
                  {product.category}
                </span>
              </div>
            </div>
            <div className={cn(
              "flex-1 flex",
              layout === 'grid' ? "flex-col p-8" : "flex-row items-center p-4 pr-6 justify-between"
            )}>
              <div className={cn(
                "flex flex-col",
                layout === 'grid' ? "mb-4" : "flex-1 min-w-0"
              )}>
                <div className="flex justify-between items-start mb-3">
                  <h3 className={cn(
                    "font-black text-white group-hover:text-violet-400 transition-colors tracking-tight",
                    layout === 'grid' ? "text-2xl" : "text-lg"
                  )}>{product.name}</h3>
                  {layout === 'grid' && (
                    <div className="flex gap-2 items-center relative z-20">
                      <button onClick={(e) => { e.stopPropagation(); onExpressSale(product); }} title="Vente Express" className="p-3 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-xl transition-all shadow-lg shadow-emerald-500/10 active:scale-90"><Zap size={16} /></button>
                      <button onClick={(e) => { e.stopPropagation(); onEdit(product); }} title="Modifier l'article" className="p-3 bg-violet-600/10 text-violet-400 hover:bg-violet-600 hover:text-white rounded-xl transition-all shadow-lg shadow-violet-600/10 active:scale-90"><Edit3 size={16} /></button>
                      <button onClick={(e) => { e.stopPropagation(); handleDelete(product.id); }} title="Supprimer l'article" className="p-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all shadow-lg shadow-red-500/10 active:scale-90"><Trash2 size={16} /></button>
                    </div>
                  )}
                  {layout === 'list' && (
                    <div className="flex gap-1.5 items-center relative z-20">
                      <button onClick={(e) => { e.stopPropagation(); onExpressSale(product); }} title="Vente Express" className="p-2.5 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-xl transition-all shadow-lg shadow-emerald-500/10 active:scale-90"><Zap size={14} /></button>
                      <button onClick={(e) => { e.stopPropagation(); onEdit(product); }} title="Modifier l'article" className="p-2.5 bg-violet-600/10 text-violet-400 hover:bg-violet-600 hover:text-white rounded-xl transition-all shadow-lg shadow-violet-600/10 active:scale-90"><Edit3 size={14} /></button>
                      <button onClick={(e) => { e.stopPropagation(); handleDelete(product.id); }} title="Supprimer l'article" className="p-2.5 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all shadow-lg shadow-red-500/10 active:scale-90"><Trash2 size={14} /></button>
                    </div>
                  )}
                </div>
                {layout === 'grid' && (
                  <p className="text-zinc-500 text-sm line-clamp-2 mb-6 leading-relaxed font-medium">
                    {product.description}
                  </p>
                )}
              </div>

              <div className={cn(
                "flex",
                layout === 'grid' ? "mt-auto flex-col space-y-6" : "items-center gap-12"
              )}>
                {layout === 'list' && (
                  <div className="flex items-center gap-12 flex-shrink-0">
                    <div className="flex flex-col items-center">
                      <span className="text-[8px] text-zinc-600 uppercase font-black tracking-widest">Stock</span>
                      <span className={cn("text-xl font-black tabular-nums", product.stock <= 5 ? 'text-red-500' : 'text-violet-300')}>
                        {product.stock}
                      </span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[8px] text-zinc-600 uppercase font-black tracking-widest">Prix</span>
                      <p className="text-xl font-black text-white tabular-nums tracking-tighter">
                        {product.price}{currency}
                      </p>
                    </div>
                  </div>
                )}

                <button 
                    onClick={() => onAnnounce(product)}
                    className={cn(
                      "bg-violet-600 hover:bg-violet-500 text-white font-black transition-all flex items-center justify-center gap-3 shadow-lg active:scale-95",
                      layout === 'grid' ? "w-full py-4 rounded-2xl text-sm" : "px-6 py-3 rounded-xl text-[10px] uppercase tracking-widest"
                    )}
                  >
                    <Zap size={layout === 'grid' ? 18 : 14} fill="white" strokeWidth={0} /> 
                    {layout === 'grid' ? "DIFFUSER L'ANNONCE" : "DIFFUSER"}
                </button>

                {layout === 'grid' ? (
                  <div className="flex items-center justify-between pt-5 border-t border-violet-900/20">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">Stock</span>
                      <div className="flex items-center gap-3">
                        <span className={`text-3xl font-black tabular-nums ${product.stock <= 5 ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.3)]' : 'text-violet-300'}`}>
                          {product.stock}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">
                        {product.originalPrice ? 'Promotion' : 'Prix'}
                      </span>
                      <div className="flex flex-col items-end">
                        <p className="text-3xl font-black text-white tabular-nums tracking-tighter">
                          {product.price}<span className="text-violet-500 text-lg ml-1">{currency}</span>
                        </p>
                        {product.originalPrice && (
                          <span className="text-xs font-bold text-zinc-600 line-through -mt-1 opacity-50">
                            {product.originalPrice}{currency}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-1 items-center bg-white/5 p-1 rounded-xl border border-white/5">
                    <button onClick={() => onExpressSale(product)} title="Vente Express" className="p-2 text-emerald-500 hover:bg-emerald-500/20 rounded-lg transition-all"><Zap size={14} /></button>
                    <div className="w-[1px] h-4 bg-white/10 mx-1" />
                    <button onClick={() => onEdit(product)} className="p-2 text-zinc-600 hover:text-violet-400 transition-all hover:scale-110"><Edit3 size={14} /></button>
                    <button onClick={() => handleDelete(product.id)} className="p-2 text-zinc-600 hover:text-red-500 transition-all hover:rotate-12"><Trash2 size={14} /></button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full py-20 text-center bg-[#09090b] rounded-[2.5rem] border border-dashed border-violet-900/20">
            <p className="text-zinc-500 font-bold">Aucun produit ne correspond à votre recherche.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
