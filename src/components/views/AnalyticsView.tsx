import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Package, ShoppingCart, Users, Calendar, Award } from 'lucide-react';
import { Product, ActionLog, Customer } from '../../types';

interface AnalyticsViewProps {
  products: Product[];
  history: ActionLog[];
  customers?: Customer[];
  currency: string;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  products,
  history,
  customers = [],
  currency
}) => {
  const analytics = useMemo(() => {
    const sales = history.filter(h => h.type === 'sale');
    const today = new Date();
    const thisMonth = sales.filter(s => {
      const date = new Date(s.timestamp);
      return date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
    });
    const lastMonth = sales.filter(s => {
      const date = new Date(s.timestamp);
      const lastMonthDate = new Date(today.getFullYear(), today.getMonth() - 1);
      return date.getMonth() === lastMonthDate.getMonth() && date.getFullYear() === lastMonthDate.getFullYear();
    });

    const totalRevenue = sales.reduce((sum, s) => sum + (s.profit || 0), 0);
    const thisMonthRevenue = thisMonth.reduce((sum, s) => sum + (s.profit || 0), 0);
    const lastMonthRevenue = lastMonth.reduce((sum, s) => sum + (s.profit || 0), 0);
    const revenueGrowth = lastMonthRevenue > 0 
      ? ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100 
      : 0;

    // Top products
    const productSales: Record<string, { name: string; count: number; revenue: number }> = {};
    sales.forEach(s => {
      if (!productSales[s.productId]) {
        productSales[s.productId] = { name: s.productName, count: 0, revenue: 0 };
      }
      productSales[s.productId].count += s.amount || 1;
      productSales[s.productId].revenue += s.profit || 0;
    });
    const topProducts = Object.values(productSales)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Low stock products
    const lowStock = products.filter(p => {
      const threshold = p.lowStockThreshold || 5;
      return p.stock <= threshold && p.stock > 0;
    });

    // Out of stock
    const outOfStock = products.filter(p => p.stock === 0);

    // Sales by category
    const categoryRevenue: Record<string, number> = {};
    sales.forEach(s => {
      const product = products.find(p => p.id === s.productId);
      if (product) {
        categoryRevenue[product.category] = (categoryRevenue[product.category] || 0) + (s.profit || 0);
      }
    });
    const topCategories = Object.entries(categoryRevenue)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3);

    return {
      totalRevenue,
      thisMonthRevenue,
      revenueGrowth,
      totalSales: sales.length,
      thisMonthSales: thisMonth.length,
      topProducts,
      lowStock,
      outOfStock,
      topCategories,
      totalProducts: products.length,
      totalCustomers: customers.length
    };
  }, [products, history, customers]);

  const StatCard = ({ icon: Icon, title, value, subtitle, trend, color }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#09090b] p-6 rounded-[2rem] border border-violet-900/10"
    >
      <div className="flex items-start justify-between">
        <div className={`p-3 rounded-xl bg-${color}-600/10`}>
          <Icon className={`text-${color}-500`} size={24} />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-black ${trend >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
            {trend >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {Math.abs(trend).toFixed(1)}%
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-black">{title}</p>
        <p className="text-2xl font-black text-white mt-1">{value}</p>
        {subtitle && <p className="text-xs text-zinc-600 mt-1">{subtitle}</p>}
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={DollarSign}
          title="Revenu Total"
          value={`${analytics.totalRevenue.toFixed(2)}${currency}`}
          subtitle={`${analytics.thisMonthRevenue.toFixed(2)}${currency} ce mois`}
          trend={analytics.revenueGrowth}
          color="emerald"
        />
        <StatCard
          icon={ShoppingCart}
          title="Ventes Totales"
          value={analytics.totalSales}
          subtitle={`${analytics.thisMonthSales} ce mois`}
          color="violet"
        />
        <StatCard
          icon={Package}
          title="Produits"
          value={analytics.totalProducts}
          subtitle={`${analytics.outOfStock.length} en rupture`}
          color="blue"
        />
        <StatCard
          icon={Users}
          title="Clients"
          value={analytics.totalCustomers}
          color="amber"
        />
      </div>

      {/* Top Products */}
      <div className="bg-[#09090b] p-8 rounded-[2.5rem] border border-violet-900/10">
        <div className="flex items-center gap-3 mb-6">
          <Award className="text-violet-500" size={24} />
          <h3 className="text-xl font-black text-white uppercase tracking-tighter">Top 5 Produits</h3>
        </div>
        <div className="space-y-3">
          {analytics.topProducts.map((product, index) => (
            <div key={product.name} className="flex items-center gap-4 bg-black/40 p-4 rounded-xl">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-600/20 flex items-center justify-center">
                <span className="text-violet-400 font-black text-sm">#{index + 1}</span>
              </div>
              <div className="flex-1">
                <p className="font-black text-white text-sm">{product.name}</p>
                <p className="text-xs text-zinc-500">{product.count} ventes</p>
              </div>
              <div className="text-right">
                <p className="font-black text-emerald-500">{product.revenue.toFixed(2)}{currency}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low Stock */}
        <div className="bg-[#09090b] p-8 rounded-[2.5rem] border border-amber-900/20">
          <div className="flex items-center gap-3 mb-6">
            <Package className="text-amber-500" size={24} />
            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Stock Bas</h3>
          </div>
          <div className="space-y-2">
            {analytics.lowStock.length === 0 ? (
              <p className="text-zinc-500 text-sm">Aucun produit en stock bas</p>
            ) : (
              analytics.lowStock.map(product => (
                <div key={product.id} className="flex justify-between items-center bg-amber-950/20 p-3 rounded-xl">
                  <span className="text-white text-sm font-bold">{product.name}</span>
                  <span className="text-amber-500 font-black text-xs">{product.stock} restants</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Top Categories */}
        <div className="bg-[#09090b] p-8 rounded-[2.5rem] border border-violet-900/10">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="text-violet-500" size={24} />
            <h3 className="text-xl font-black text-white uppercase tracking-tighter">Top Catégories</h3>
          </div>
          <div className="space-y-3">
            {analytics.topCategories.map(([category, revenue]) => (
              <div key={category} className="flex justify-between items-center bg-black/40 p-4 rounded-xl">
                <span className="text-white font-black text-sm">{category}</span>
                <span className="text-emerald-500 font-black">{revenue.toFixed(2)}{currency}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
