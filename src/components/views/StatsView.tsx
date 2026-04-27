import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Package, DollarSign, ArrowUpRight, Award } from 'lucide-react';
import { Product, ActionLog } from '../../types';

interface StatsViewProps {
  products: Product[];
  history: ActionLog[];
  currency?: string;
}

export const StatsView: React.FC<StatsViewProps> = ({ products, history, currency = '€' }) => {
  const sales = history.filter(log => log.type === 'sale');
  
  // Calculate total revenue
  const revenue = sales.reduce((acc, sale) => {
    const product = products.find(p => p.id === sale.productId);
    if (!product) return acc;
    return acc + (parseFloat(product.price) * (sale.amount || 1));
  }, 0);

  // Top products
  const productSalesMap: Record<string, { name: string, count: number, revenue: number }> = {};
  sales.forEach(sale => {
    if (!productSalesMap[sale.productId]) {
      productSalesMap[sale.productId] = { name: sale.productName, count: 0, revenue: 0 };
    }
    const product = products.find(p => p.id === sale.productId);
    const price = product ? parseFloat(product.price) : 0;
    productSalesMap[sale.productId].count += (sale.amount || 1);
    productSalesMap[sale.productId].revenue += price * (sale.amount || 1);
  });

  const topProducts = Object.values(productSalesMap)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-20"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <StatCard title="Revenu Brut" value={`${revenue.toFixed(2)}${currency}`} icon={DollarSign} color="blue" />
        <StatCard title="Bénéfice Net" value={`${history.reduce((acc, log) => acc + (log.profit || 0), 0).toFixed(2)}${currency}`} icon={Award} color="emerald" />
        <StatCard title="Ventes" value={sales.length.toString()} icon={TrendingUp} color="violet" />
        <StatCard title="Produits" value={products.length.toString()} icon={Package} color="amber" />
        <StatCard title="Clients" value={new Set(sales.map(s => s.customer?.name)).size.toString()} icon={Users} color="rose" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Products Table */}
        <div className="bg-[#09090b] p-8 rounded-[2.5rem] border border-violet-900/20 shadow-2xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-violet-600/10 p-3 rounded-2xl text-violet-400"><Award size={24} /></div>
            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Meilleurs Produits</h3>
          </div>
          <div className="space-y-4">
            {topProducts.map((p, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-violet-500/30 transition-all">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-black text-zinc-600">0{i+1}</span>
                  <p className="font-bold text-zinc-200">{p.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-white">{p.count} ventes</p>
                  <p className="text-[10px] text-violet-500 font-bold uppercase">{p.revenue.toFixed(2)}{currency}</p>
                </div>
              </div>
            ))}
            {topProducts.length === 0 && <p className="text-center py-10 text-zinc-600 italic">Aucune donnée de vente.</p>}
          </div>
        </div>

        {/* Growth Card */}
        <div className="bg-violet-600 p-8 rounded-[2.5rem] shadow-[0_0_50px_rgba(139,92,246,0.3)] relative overflow-hidden flex flex-col justify-center min-h-[300px]">
           <div className="absolute top-0 right-0 p-10 opacity-20 transform translate-x-10 -translate-y-10 scale-150">
             <TrendingUp size={120} />
           </div>
           <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-violet-200 mb-2">Croissance Hebdomadaire</h4>
           <div className="text-5xl font-black text-white tracking-tighter mb-4">+12.5%</div>
           <p className="text-violet-100/60 text-sm font-medium leading-relaxed max-w-xs">
             Vos ventes ont augmenté de manière significative par rapport à la semaine dernière. Continuez vos diffusions !
           </p>
           <div className="mt-8 flex gap-3">
              <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <ArrowUpRight size={14} /> Analytics OK
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

const StatCard = ({ title, value, icon: Icon, color }: any) => {
  const colors: any = {
    violet: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20'
  };

  return (
    <div className="bg-[#09090b] p-6 rounded-[2rem] border border-violet-900/10 shadow-xl flex flex-col gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${colors[color]}`}>
        <Icon size={22} strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">{title}</p>
        <p className="text-2xl font-black text-white tabular-nums tracking-tighter">{value}</p>
      </div>
    </div>
  );
};
