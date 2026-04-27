import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, Edit3, Trash2, Mail, Calendar, Crown } from 'lucide-react';
import { User, Role } from '../../types';

interface UsersManagementViewProps {
  users: User[];
  roles: Role[];
  currentUser: User;
  onChangeRole: (userId: string, roleId: string) => void;
  onDeleteUser: (userId: string) => void;
}

export const UsersManagementView: React.FC<UsersManagementViewProps> = ({
  users,
  roles,
  currentUser,
  onChangeRole,
  onDeleteUser
}) => {
  const getRoleName = (roleId: string) => {
    return roles.find(r => r.id === roleId)?.name || 'Rôle inconnu';
  };

  const getRoleColor = (roleId: string) => {
    const role = roles.find(r => r.id === roleId);
    if (role?.isAdmin) return 'from-amber-600 to-orange-600 border-amber-500/50';
    return 'from-violet-600 to-blue-600 border-violet-500/50';
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  // Grouper par rôle
  const usersByRole: Record<string, User[]> = {};
  users.forEach(user => {
    if (!usersByRole[user.roleId]) {
      usersByRole[user.roleId] = [];
    }
    usersByRole[user.roleId].push(user);
  });

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="bg-[#09090b] p-6 rounded-[2rem] border border-violet-900/10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
              <Users className="text-violet-400" /> Gestion des Utilisateurs
            </h3>
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">
              {users.length} utilisateur{users.length > 1 ? 's' : ''} enregistré{users.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-violet-950/20 border border-violet-500/20 rounded-[2rem] p-6">
        <div className="flex items-start gap-3">
          <Shield className="text-violet-400 flex-shrink-0 mt-1" size={20} />
          <div>
            <p className="text-sm font-bold text-white mb-2">Comment ça fonctionne ?</p>
            <ul className="text-xs text-zinc-400 space-y-1">
              <li>• Les nouveaux utilisateurs reçoivent automatiquement le rôle "Client"</li>
              <li>• Vous pouvez changer leur rôle à tout moment</li>
              <li>• Le propriétaire ne peut pas être modifié ou supprimé</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Liste des utilisateurs groupés par rôle */}
      <div className="space-y-6">
        {roles.map(role => {
          const roleUsers = usersByRole[role.id] || [];
          if (roleUsers.length === 0) return null;

          return (
            <div key={role.id} className="space-y-3">
              <div className="flex items-center gap-3">
                <h4 className="text-lg font-black text-white uppercase tracking-tighter">
                  {role.name}
                </h4>
                <span className="bg-violet-600/20 text-violet-400 text-[10px] px-3 py-1 rounded-full border border-violet-500/30 font-black">
                  {roleUsers.length}
                </span>
              </div>

              <div className="space-y-3">
                {roleUsers.map(user => (
                  <motion.div
                    key={user.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#09090b] p-6 rounded-[2rem] border border-violet-900/10 hover:border-violet-500/30 transition-all"
                  >
                    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                      {/* Avatar & Info */}
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white border-2 flex-shrink-0 bg-gradient-to-br ${getRoleColor(user.roleId)}`}>
                          {user.isOwner ? <Crown size={32} /> : <Users size={32} />}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-xl font-black text-white uppercase tracking-tighter">
                              {user.name}
                            </h4>
                            {user.isOwner && (
                              <span className="bg-amber-600/20 text-amber-400 text-[8px] px-2 py-1 rounded-full border border-amber-500/30 font-black uppercase">
                                Propriétaire
                              </span>
                            )}
                            {user.id === currentUser.id && (
                              <span className="bg-violet-600/20 text-violet-400 text-[8px] px-2 py-1 rounded-full border border-violet-500/30 font-black uppercase">
                                Vous
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 mt-2 text-[10px] text-zinc-500">
                            <span className="flex items-center gap-1.5">
                              <Mail size={12} className="text-violet-500" /> {user.email}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Calendar size={12} className="text-violet-500" /> 
                              Inscrit le {formatDate(user.createdAt)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Actions - Seulement si pas propriétaire et pas soi-même */}
                      {!user.isOwner && user.id !== currentUser.id && (
                        <div className="flex gap-2 w-full lg:w-auto">
                          <select
                            value={user.roleId}
                            onChange={(e) => onChangeRole(user.id, e.target.value)}
                            className="flex-1 lg:w-48 bg-black/40 border border-white/10 rounded-xl py-2 px-3 text-white font-bold text-xs outline-none focus:ring-1 focus:ring-violet-500/50"
                          >
                            {roles.map(r => (
                              <option key={r.id} value={r.id}>{r.name}</option>
                            ))}
                          </select>
                          <button
                            onClick={() => {
                              if (confirm(`Supprimer l'utilisateur ${user.name} ?`)) {
                                onDeleteUser(user.id);
                              }
                            }}
                            className="bg-white/5 hover:bg-red-600/20 text-zinc-500 hover:text-red-500 px-4 py-2 rounded-xl transition-all"
                            title="Supprimer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}

                      {/* Message si c'est le propriétaire */}
                      {user.isOwner && (
                        <div className="bg-amber-600/20 text-amber-400 px-4 py-2 rounded-xl font-black text-xs uppercase border border-amber-500/30">
                          Non modifiable
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Message si aucun utilisateur */}
      {users.length === 0 && (
        <div className="bg-[#09090b] p-12 rounded-[2.5rem] border border-violet-900/10 text-center">
          <Users className="mx-auto text-zinc-800 mb-4" size={48} />
          <p className="text-zinc-500 font-medium">Aucun utilisateur enregistré</p>
        </div>
      )}
    </div>
  );
};
