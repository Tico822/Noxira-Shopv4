import React from 'react';
import { motion } from 'framer-motion';
import { History as HistoryIcon, ArrowUpRight, ArrowDownRight, Plus, Trash2, User, MapPin, FileText } from 'lucide-react';
import { ActionLog } from '../../types';

interface HistoryViewProps {
  history: ActionLog[];
  onSendInvoice?: (email: string, name: string, product: string, id: string) => void;
  onDeleteLog?: (id: string) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ history, onSendInvoice, onDeleteLog }) => {
  return (
    <motion.div 
      key="history"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-[#09090b] rounded-[2.5rem] border border-violet-900/20 overflow-hidden shadow-2xl"
    >
      <div className="p-10 border-b border-violet-900/20 bg-violet-950/5">
         <h3 className="text-2xl font-black flex items-center gap-4 text-white uppercase tracking-tighter">
          <div className="bg-violet-600/20 p-3 rounded-2xl border border-violet-500/20 text-violet-400">
            <HistoryIcon size={24} />
          </div>
          Journal d'Activité
        </h3>
      </div>
      <div className="p-8">
        <div className="space-y-4">
          {history.length === 0 && (
            <div className="py-20 text-center">
              <HistoryIcon size={64} className="mx-auto text-zinc-800 mb-6 opacity-20" />
              <p className="text-zinc-500 font-bold">Le journal est actuellement vide.</p>
            </div>
          )}
          {history.map((log) => (
            <div key={log.id} className="flex items-center gap-6 p-6 rounded-[2rem] bg-white/[0.02] border border-violet-900/10 hover:border-violet-500/30 transition-all group">
              <div className={`p-4 rounded-2xl ${
                log.type === 'restock' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                log.type === 'sale' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                log.type === 'creation' ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20' :
                'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}>
                {log.type === 'restock' && <ArrowUpRight size={24} />}
                {log.type === 'sale' && <ArrowDownRight size={24} />}
                {log.type === 'creation' && <Plus size={24} />}
                {log.type === 'deletion' && <Trash2 size={24} />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <p className="font-black text-white text-lg tracking-tight">
                    {log.type === 'restock' ? `Réapprovisionnement: ${log.productName}` :
                     log.type === 'sale' ? `Vente effectuée: ${log.productName}` :
                     log.type === 'creation' ? `Nouvelle annonce: ${log.productName}` :
                     `Suppression: ${log.productName}`}
                  </p>
                            <div className="flex items-center gap-2">
                    {log.type === 'sale' && log.customer?.email && onSendInvoice && (
                      <button 
                        onClick={() => onSendInvoice(log.customer!.email!, log.customer!.name, log.productName, log.id)}
                        className="text-[9px] font-black text-violet-400 hover:text-violet-300 uppercase tracking-widest bg-violet-600/10 px-3 py-1 rounded-lg border border-violet-500/20 transition-all"
                      >
                        Enregistrer facture
                      </button>
                    )}
                    <span className="text-[10px] text-zinc-600 font-black font-mono bg-white/5 px-3 py-1 rounded-full border border-white/5">
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                    {onDeleteLog && (
                      <button 
                        onClick={() => onDeleteLog(log.id)}
                        className="p-2 text-zinc-700 hover:text-red-500 transition-colors"
                        title="Supprimer du journal"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-sm text-zinc-500 mt-1 font-medium">
                  {log.type === 'restock' && `+${log.amount} unités ont été injectées.`}
                  {log.type === 'sale' && `-${log.amount} unités vendues.`}
                  {log.type === 'creation' && `Référencement du produit dans le catalogue.`}
                  {log.type === 'deletion' && `Le produit a été archivé et supprimé.`}
                </p>
                
                {log.customer && (
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 p-5 bg-black/40 rounded-2xl border border-violet-900/10">
                    <div className="flex items-center gap-3 text-sm text-zinc-400">
                      <div className="bg-violet-500/10 p-2 rounded-lg"><User size={14} className="text-violet-400" /></div>
                      <span className="font-bold text-zinc-300">{log.customer.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-zinc-400">
                      <div className="bg-violet-500/10 p-2 rounded-lg"><MapPin size={14} className="text-violet-400" /></div>
                      <span className="truncate font-medium">{log.customer.address}</span>
                    </div>
                    {log.customer.details && (
                      <div className="col-span-full flex items-start gap-3 text-sm text-zinc-500 border-t border-violet-900/10 pt-4 mt-1">
                        <div className="bg-zinc-500/5 p-2 rounded-lg"><FileText size={14} /></div>
                        <p className="italic leading-relaxed font-medium">"{log.customer.details}"</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
