import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Hash, Bot, Edit3, Save, X, Copy, Palette, CloudRain, LayoutGrid, Mail, ShieldCheck, Lock, Shield, Users } from 'lucide-react';
import { Destination, ShopProfile, Permission, Role, User } from '../../types';
import { cn } from '../../utils/cn';

interface SettingsViewProps {
  currentTheme?: string;
  onThemeChange: (theme: string) => void;
  sidebarTheme?: string;
  onSidebarThemeChange: (theme: string) => void;
  backgroundUrl?: string;
  onBackgroundChange: (url: string) => void;
  backgroundVideoUrl?: string;
  onBackgroundVideoChange: (url: string) => void;
  backgroundOpacity?: number;
  onBackgroundOpacityChange: (opacity: number) => void;
  backgroundEffect?: 'none' | 'snow' | 'rain' | 'stars' | 'matrix' | 'bubbles';
  onEffectChange: (effect: 'none' | 'snow' | 'rain' | 'stars' | 'matrix' | 'bubbles') => void;
  currency?: string;
  onCurrencyChange: (curr: string) => void;
  shopSettings: Partial<ShopProfile>;
  onUpdateSettings: (updates: Partial<ShopProfile>) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ 
  currentTheme = 'default', 
  onThemeChange,
  sidebarTheme = 'default',
  onSidebarThemeChange,
  backgroundUrl = '',
  onBackgroundChange,
  backgroundVideoUrl = '',
  onBackgroundVideoChange,
  backgroundOpacity = 0,
  onBackgroundOpacityChange,
  backgroundEffect = 'none',
  onEffectChange,
  currency = '€',
  onCurrencyChange,
  shopSettings,
  onUpdateSettings
}) => {
  const [activeTab, setActiveTab] = useState<'personalization' | 'profiles' | 'permissions' | 'email'>('personalization');
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddingPermission, setIsAddingPermission] = useState(false);
  const [isAddingRole, setIsAddingRole] = useState(false);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [editingPermissionId, setEditingPermissionId] = useState<string | null>(null);
  const [editingRoleId, setEditingRoleId] = useState<string | null>(null);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);

  const profiles = shopSettings.destinations || [];

  const permissions = shopSettings.permissions || [];
  const roles = shopSettings.roles || [];
  const usersList = shopSettings.users || [];

  const THEMES = [
    { id: 'default', name: 'Violet', color: '#8b5cf6' },
    { id: 'indigo', name: 'Indigo', color: '#6366f1' },
    { id: 'blue', name: 'Blue', color: '#3b82f6' },
    { id: 'cyan', name: 'Cyan', color: '#06b6d4' },
    { id: 'emerald', name: 'Emerald', color: '#10b981' },
    { id: 'lime', name: 'Lime', color: '#84cc16' },
    { id: 'amber', name: 'Amber', color: '#f59e0b' },
    { id: 'orange', name: 'Orange', color: '#f97316' },
    { id: 'rose', name: 'Rose', color: '#f43f5e' },
    { id: 'fuchsia', name: 'Fuchsia', color: '#d946ef' },
    { id: 'gold', name: 'Gold', color: '#FFD700' },
    { id: 'slate', name: 'Slate', color: '#94a3b8' },
  ];

  const SIDEBAR_THEMES = [
    { id: 'default', name: 'Noir Pur', color: '#09090b' },
    { id: 'deep', name: 'Abysse', color: '#050505' },
    { id: 'discord', name: 'Discord', color: '#2b2d31' },
    { id: 'night', name: 'Nuit Indigo', color: '#1a1a2e' },
    { id: 'slate', name: 'Acier', color: '#334155' },
    { id: 'violet', name: 'Violet', color: '#2e1065' },
    { id: 'indigo', name: 'Indigo', color: '#312e81' },
    { id: 'blue', name: 'Bleu', color: '#1e3a8a' },
    { id: 'cyan', name: 'Cyan', color: '#083344' },
    { id: 'emerald', name: 'Emerald', color: '#064e3b' },
    { id: 'lime', name: 'Lime', color: '#365314' },
    { id: 'amber', name: 'Amber', color: '#451a03' },
    { id: 'orange', name: 'Orange', color: '#7c2d12' },
    { id: 'rose', name: 'Rose', color: '#881337' },
    { id: 'fuchsia', name: 'Fuchsia', color: '#701a75' },
    { id: 'gold', name: 'Gold', color: '#B8860B' },
  ];

  const [formData, setFormData] = useState<Destination>({
    id: '', profileName: '', botName: 'Noxira Bot', botAvatar: '', botBio: 'Noxira - Boutique Premium',
    serverName: '', channelName: '', webhookUrl: ''
  });

  const [permissionForm, setPermissionForm] = useState({ name: '', description: '' });
  const [roleForm, setRoleForm] = useState({ name: '', permissions: [] as string[], isAdmin: false });
  const [userForm, setUserForm] = useState({ name: '', roleId: '' });

  const saveProfiles = (updated: Destination[]) => {
    onUpdateSettings({ destinations: updated });
  };

  const handleAdd = () => {
    if (!formData.profileName || !formData.webhookUrl) return;
    const newProfile = { ...formData, id: Math.random().toString(36).substr(2, 9) };
    saveProfiles([...profiles, newProfile]);
    setIsAdding(false);
    resetForm();
  };

  const handleUpdate = () => {
    const updated = profiles.map(p => p.id === editingId ? { ...formData, id: p.id } : p);
    saveProfiles(updated);
    setEditingId(null);
    setIsAdding(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('Supprimer ce profil ?')) saveProfiles(profiles.filter(p => p.id !== id));
  };

  const handleDuplicate = (p: Destination) => {
    saveProfiles([...profiles, { ...p, id: Math.random().toString(36).substr(2, 9), profileName: `${p.profileName} (Copy)` }]);
  };

  const resetForm = () => setFormData({
    id: '', profileName: '', botName: 'Noxira Bot', botAvatar: '', botBio: 'Noxira - Boutique Premium',
    serverName: '', channelName: '', webhookUrl: ''
  });

  const testWebhook = async (p: Destination) => {
    try {
      await fetch(p.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: p.botName, content: '✅ Test réussi !' })
      });
      alert('Test envoyé !');
    } catch (e) { alert('Erreur.'); }
  };

  // Permissions Handlers
  const handleAddPermission = () => {
    if (!permissionForm.name.trim()) return;
    const newPermission: Permission = {
      id: Math.random().toString(36).substr(2, 9),
      name: permissionForm.name,
      description: permissionForm.description
    };
    onUpdateSettings({ permissions: [...permissions, newPermission] });
    setPermissionForm({ name: '', description: '' });
    setIsAddingPermission(false);
  };

  const handleUpdatePermission = (id: string) => {
    const updated = permissions.map(p => p.id === id ? { ...p, ...permissionForm } : p);
    onUpdateSettings({ permissions: updated });
    setEditingPermissionId(null);
    setPermissionForm({ name: '', description: '' });
  };

  const handleDeletePermission = (id: string) => {
    if (confirm('Supprimer cette permission ?')) {
      onUpdateSettings({ permissions: permissions.filter(p => p.id !== id) });
      const updatedRoles = roles.map(r => ({
        ...r,
        permissions: r.permissions.filter(pId => pId !== id)
      }));
      onUpdateSettings({ roles: updatedRoles });
    }
  };

  // Roles Handlers
  const handleAddRole = () => {
    if (!roleForm.name.trim()) return;
    const newRole: Role = {
      id: Math.random().toString(36).substr(2, 9),
      name: roleForm.name,
      permissions: roleForm.permissions,
      isAdmin: roleForm.isAdmin
    };
    onUpdateSettings({ roles: [...roles, newRole] });
    setRoleForm({ name: '', permissions: [], isAdmin: false });
    setIsAddingRole(false);
  };

  const handleUpdateRole = (id: string) => {
    const updated = roles.map(r => r.id === id ? { ...r, ...roleForm } : r);
    onUpdateSettings({ roles: updated });
    setEditingRoleId(null);
    setRoleForm({ name: '', permissions: [], isAdmin: false });
  };

  const handleDeleteRole = (id: string) => {
    if (confirm('Supprimer ce rôle ?')) {
      onUpdateSettings({ roles: roles.filter(r => r.id !== id) });
      const updatedUsers = usersList.filter(u => u.roleId !== id);
      onUpdateSettings({ users: updatedUsers });
    }
  };

  const togglePermissionInRole = (permissionId: string) => {
    setRoleForm(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permissionId)
        ? prev.permissions.filter(p => p !== permissionId)
        : [...prev.permissions, permissionId]
    }));
  };

  // Users Handlers
  const handleAddUser = () => {
    if (!userForm.name.trim() || !userForm.roleId) return;
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: userForm.name,
      roleId: userForm.roleId
    };
    onUpdateSettings({ users: [...usersList, newUser] });
    setUserForm({ name: '', roleId: '' });
    setIsAddingUser(false);
  };

  const handleUpdateUser = (id: string) => {
    const updated = usersList.map(u => u.id === id ? { ...u, ...userForm } : u);
    onUpdateSettings({ users: updated });
    setEditingUserId(null);
    setUserForm({ name: '', roleId: '' });
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Supprimer cet utilisateur ?')) {
      onUpdateSettings({ users: usersList.filter(u => u.id !== id) });
    }
  };

  const getRoleName = (roleId: string) => roles.find(r => r.id === roleId)?.name || 'Unknown';
  const getPermissionName = (permId: string) => permissions.find(p => p.id === permId)?.name || 'Unknown';
  const getPermissionDescription = (permId: string) => permissions.find(p => p.id === permId)?.description || '';

  return (
    <div className="space-y-10 pb-32 w-full min-h-full">
      {/* Tab Switcher - Navigation Pro */}
      <div className="flex gap-4 p-2 bg-[#09090b] rounded-[2rem] border border-violet-900/20 w-fit mx-auto flex-shrink-0 sticky top-0 z-20 backdrop-blur-md">
        <TabButton id="personalization" label="Design" icon={Palette} active={activeTab} onClick={setActiveTab as any} />
        <TabButton id="profiles" label="Bots" icon={Bot} active={activeTab} onClick={setActiveTab as any} />
        <TabButton id="permissions" label="Permissions" icon={Shield} active={activeTab} onClick={setActiveTab as any} />
        <TabButton id="email" label="Email" icon={Mail} active={activeTab} onClick={setActiveTab as any} />
      </div>

      <div className="w-full min-h-screen">
        <AnimatePresence mode="wait">
          {activeTab === 'personalization' && (
            <motion.div key="personalization" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-10">
              <div className="bg-[#09090b] p-10 rounded-[2.5rem] border border-violet-900/10 shadow-2xl space-y-10 min-h-screen">
                <SectionTitle icon={Palette} title="Design et Identité" />
                <div className="space-y-10">
                  <ColorGrid title="Couleur Secondaire (Boutons)" themes={THEMES} current={currentTheme} onClick={onThemeChange} />
                  <SidebarGrid title="Apparence du Menu" themes={SIDEBAR_THEMES} current={sidebarTheme} onClick={onSidebarThemeChange} />
                </div>
                <div className="pt-8 border-t border-violet-900/10 grid grid-cols-1 md:grid-cols-2 gap-8">
                   <DropZone title="Image de fond (Fixe)" value={backgroundUrl} onUpdate={onBackgroundChange} id="fixed-bg" />
                   <DropZone title="Fond Animé (Vidéo, GIF)" value={backgroundVideoUrl} onUpdate={onBackgroundVideoChange} id="anim-bg" isAnim />
                </div>
                
                {/* Contrôle d'opacité */}
                {(backgroundUrl || backgroundVideoUrl) && (
                  <div className="pt-6 border-t border-violet-900/10">
                    <OpacityControl 
                      title="Opacité du fond" 
                      value={backgroundOpacity} 
                      onUpdate={onBackgroundOpacityChange} 
                    />
                  </div>
                )}
                <div className="flex-1" /> {/* Spacer to push everything to full height */}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ConfigCard icon={LayoutGrid} title="Structure">
                  <div className="space-y-6">
                    <LayoutSelect current={shopSettings.dashboardLayout} onUpdate={onUpdateSettings} />
                    <RoundnessSelect current={shopSettings.roundness} onUpdate={onUpdateSettings} />
                  </div>
                </ConfigCard>
                <ConfigCard icon={CloudRain} title="Ambiance">
                   <div className="space-y-6">
                    <EffectSelect current={backgroundEffect} onUpdate={onEffectChange} />
                    <CurrencySelect current={currency} onUpdate={onCurrencyChange} />
                   </div>
                </ConfigCard>
              </div>
            </motion.div>
          )}

          {activeTab === 'profiles' && (
            <motion.div key="profiles" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
              {isAdding ? (
                <ProfileForm 
                  editingId={editingId} formData={formData} setFormData={setFormData} 
                  onCancel={() => { setIsAdding(false); setEditingId(null); }} 
                  onSubmit={editingId ? handleUpdate : handleAdd} 
                />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <button onClick={() => { resetForm(); setIsAdding(true); }} className="p-8 border-2 border-dashed border-violet-900/20 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 text-zinc-600 hover:text-violet-400 hover:border-violet-500/30 transition-all">
                    <Plus size={32} /> <span className="font-black text-[10px] uppercase">Nouveau Profil</span>
                  </button>
                  {profiles.map(p => (
                    <ProfileCard key={p.id} profile={p} onEdit={() => { setFormData(p); setEditingId(p.id); setIsAdding(true); }} onDelete={() => handleDelete(p.id)} onDuplicate={() => handleDuplicate(p)} onTest={() => testWebhook(p)} />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'permissions' && (
            <motion.div key="permissions" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-6">
              {/* Permissions Tab */}
              <div className="bg-[#09090b] p-10 rounded-[2.5rem] border border-violet-900/10 shadow-2xl space-y-8">
                <div className="flex justify-between items-center border-b border-violet-900/10 pb-6">
                  <h4 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                    <Lock className="text-violet-500" /> Permissions
                  </h4>
                  <button 
                    onClick={() => setIsAddingPermission(true)}
                    className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl font-black text-xs uppercase flex items-center gap-2 transition-all"
                  >
                    <Plus size={14} /> Nouvelle
                  </button>
                </div>

                {isAddingPermission && (
                  <PermissionForm 
                    form={permissionForm}
                    setForm={setPermissionForm}
                    onSubmit={handleAddPermission}
                    onCancel={() => setIsAddingPermission(false)}
                  />
                )}

                <div className="space-y-3">
                  {permissions.map(perm => (
                    <div key={perm.id} className="flex justify-between items-start bg-black/40 p-4 rounded-xl border border-white/5 hover:border-violet-500/30 transition-all">
                      <div className="flex-1">
                        <h5 className="font-black text-white text-sm uppercase">{perm.name}</h5>
                        <p className="text-xs text-zinc-500 mt-1">{perm.description}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => {
                            setEditingPermissionId(perm.id);
                            setPermissionForm({ name: perm.name, description: perm.description });
                          }}
                          className="p-2 text-zinc-600 hover:text-violet-400 transition-colors"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button 
                          onClick={() => handleDeletePermission(perm.id)}
                          className="p-2 text-zinc-600 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {editingPermissionId && (
                  <PermissionForm 
                    form={permissionForm}
                    setForm={setPermissionForm}
                    onSubmit={() => handleUpdatePermission(editingPermissionId)}
                    onCancel={() => {
                      setEditingPermissionId(null);
                      setPermissionForm({ name: '', description: '' });
                    }}
                    isEditing
                  />
                )}
              </div>

              {/* Roles Tab */}
              <div className="bg-[#09090b] p-10 rounded-[2.5rem] border border-violet-900/10 shadow-2xl space-y-8">
                <div className="flex justify-between items-center border-b border-violet-900/10 pb-6">
                  <h4 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                    <Shield className="text-violet-500" /> Rôles
                  </h4>
                  <button 
                    onClick={() => setIsAddingRole(true)}
                    className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl font-black text-xs uppercase flex items-center gap-2 transition-all"
                  >
                    <Plus size={14} /> Nouveau
                  </button>
                </div>

                {isAddingRole && (
                  <RoleForm 
                    form={roleForm}
                    setForm={setRoleForm}
                    permissions={permissions}
                    togglePermission={togglePermissionInRole}
                    onSubmit={handleAddRole}
                    onCancel={() => setIsAddingRole(false)}
                  />
                )}

                <div className="space-y-3">
                  {roles.map(role => (
                    <div key={role.id} className="bg-black/40 p-4 rounded-xl border border-white/5 hover:border-violet-500/30 transition-all">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h5 className="font-black text-white text-sm uppercase flex items-center gap-2">
                            {role.name}
                            {role.isAdmin && <span className="text-[8px] bg-red-600/20 text-red-400 px-2 py-1 rounded font-black">ADMIN</span>}
                          </h5>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              setEditingRoleId(role.id);
                              setRoleForm({ name: role.name, permissions: role.permissions, isAdmin: role.isAdmin || false });
                            }}
                            className="p-2 text-zinc-600 hover:text-violet-400 transition-colors"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button 
                            onClick={() => handleDeleteRole(role.id)}
                            className="p-2 text-zinc-600 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {role.permissions.map(permId => (
                          <span key={permId} className="text-[8px] bg-violet-600/20 text-violet-400 px-2 py-1 rounded font-black">
                            {getPermissionName(permId)}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {editingRoleId && (
                  <RoleForm 
                    form={roleForm}
                    setForm={setRoleForm}
                    permissions={permissions}
                    togglePermission={togglePermissionInRole}
                    onSubmit={() => handleUpdateRole(editingRoleId)}
                    onCancel={() => {
                      setEditingRoleId(null);
                      setRoleForm({ name: '', permissions: [], isAdmin: false });
                    }}
                    isEditing
                  />
                )}
              </div>

              {/* Users Tab */}
              <div className="bg-[#09090b] p-10 rounded-[2.5rem] border border-violet-900/10 shadow-2xl space-y-8">
                <div className="flex justify-between items-center border-b border-violet-900/10 pb-6">
                  <h4 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                    <Users className="text-violet-500" /> Utilisateurs
                  </h4>
                  <button 
                    onClick={() => setIsAddingUser(true)}
                    className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl font-black text-xs uppercase flex items-center gap-2 transition-all"
                  >
                    <Plus size={14} /> Nouveau
                  </button>
                </div>

                {isAddingUser && (
                  <UserForm 
                    form={userForm}
                    setForm={setUserForm}
                    roles={roles}
                    onSubmit={handleAddUser}
                    onCancel={() => setIsAddingUser(false)}
                  />
                )}

                <div className="space-y-3">
                  {usersList.map(user => {
                    const userRole = roles.find(r => r.id === user.roleId);
                    const userPermissions = userRole ? userRole.permissions : [];
                    return (
                      <div key={user.id} className="bg-black/40 p-4 rounded-xl border border-white/5 hover:border-violet-500/30 transition-all">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1">
                            <h5 className="font-black text-white text-sm uppercase">{user.name}</h5>
                            <p className="text-xs text-zinc-500 mt-1">Rôle: <span className="text-violet-400">{getRoleName(user.roleId)}</span></p>
                          </div>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => {
                                setEditingUserId(user.id);
                                setUserForm({ name: user.name, roleId: user.roleId });
                              }}
                              className="p-2 text-zinc-600 hover:text-violet-400 transition-colors"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button 
                              onClick={() => handleDeleteUser(user.id)}
                              className="p-2 text-zinc-600 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {userPermissions.map(permId => (
                            <span key={permId} className="text-[7px] bg-emerald-600/20 text-emerald-400 px-2 py-1 rounded font-black">
                              {getPermissionName(permId)}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {editingUserId && (
                  <UserForm 
                    form={userForm}
                    setForm={setUserForm}
                    roles={roles}
                    onSubmit={() => handleUpdateUser(editingUserId)}
                    onCancel={() => {
                      setEditingUserId(null);
                      setUserForm({ name: '', roleId: '' });
                    }}
                    isEditing
                  />
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'email' && (
            <motion.div key="email" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
              <div className="bg-[#09090b] p-10 rounded-[2.5rem] border border-violet-900/10 shadow-2xl space-y-10">
                <SectionTitle icon={Mail} title="Email & Suivi Automatique" />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                   <div className="space-y-8">
                      <ToggleBox 
                        title="Confirmation de Commande" 
                        desc="Envoie un mail auto à chaque vente" 
                        active={shopSettings.emailSettings?.enabled || false}
                        onClick={() => onUpdateSettings({ emailSettings: { ...shopSettings.emailSettings!, enabled: !shopSettings.emailSettings?.enabled } as any })}
                      />
                      <div className="space-y-4">
                        <Input label="Email Professionnel (Expéditeur)" placeholder="contact@votre-shop.com" />
                        <Input label="EmailJS Service ID" value={shopSettings.emailSettings?.serviceId || ''} onChange={(val: string) => onUpdateSettings({ emailSettings: { ...shopSettings.emailSettings!, serviceId: val } as any })} placeholder="service_xxxxx" />
                        <Input label="EmailJS Template ID" value={shopSettings.emailSettings?.templateId || ''} onChange={(val: string) => onUpdateSettings({ emailSettings: { ...shopSettings.emailSettings!, templateId: val } as any })} placeholder="template_xxxxx" />
                        <Input label="EmailJS Public Key" value={shopSettings.emailSettings?.apiKey || ''} onChange={(val: string) => onUpdateSettings({ emailSettings: { ...shopSettings.emailSettings!, apiKey: val } as any })} placeholder="user_xxxxx" type="password" />
                      </div>
                   </div>
                   <div className="bg-violet-600/5 p-8 rounded-[2.5rem] border border-violet-500/10 space-y-6">
                      <h5 className="text-[10px] font-black text-violet-400 uppercase tracking-widest flex items-center gap-2"><ShieldCheck size={14} /> Guide d'activation</h5>
                      <div className="text-xs text-zinc-500 space-y-4 leading-relaxed font-medium">
                        <p>Pour envoyer des emails automatiquement, ShopBot utilise l'API <span className="text-white">EmailJS</span>.</p>
                        <p>1. Créez un compte sur emailjs.com</p>
                        <p>2. Créez un Template avec les variables suivantes :</p>
                        <ul className="list-disc list-inside text-violet-400 font-mono text-[10px]">
                           <li>{"{{client_name}}"}</li>
                           <li>{"{{order_id}}"}</li>
                           <li>{"{{product_name}}"}</li>
                        </ul>
                        <p>3. Désormais, le bot enverra le suivi dès que vous validerez une vente !</p>
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Sub-components for cleaner code
const TabButton = ({ id, label, icon: Icon, active, onClick }: any) => (
  <button onClick={() => onClick(id)} className={cn("px-8 py-3 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center gap-3", active === id ? "bg-violet-600 text-white shadow-lg" : "text-zinc-600 hover:text-zinc-300")}>
    <Icon size={16} /> {label}
  </button>
);

const SectionTitle = ({ icon: Icon, title }: any) => (
  <div className="flex items-center gap-4 border-b border-violet-900/10 pb-6">
    <div className="bg-violet-600/10 p-3 rounded-2xl text-violet-400"><Icon size={20} /></div>
    <h4 className="font-black text-white uppercase tracking-widest text-sm">{title}</h4>
  </div>
);

const ColorGrid = ({ title, themes, current, onClick }: any) => (
  <div className="space-y-4">
    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">{title}</p>
    <div className="flex flex-wrap gap-2.5">
      {themes.map((t: any) => (
        <button 
          key={t.id} 
          onClick={() => onClick(t.id)} 
          className={cn(
            "flex items-center gap-3 px-6 py-3 rounded-full border transition-all active:scale-95", 
            current === t.id ? "bg-violet-600/10 border-violet-500 text-white shadow-[0_0_15px_var(--accent-soft)]" : "bg-black/40 border-white/5 text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
          )}
        >
          <div className="w-3 h-3 rounded-full shadow-lg border border-white/10" style={{ backgroundColor: t.color }} />
          <span className="text-[9px] font-black uppercase tracking-[0.2em]">{t.name}</span>
        </button>
      ))}
    </div>
  </div>
);

const SidebarGrid = ({ title, themes, current, onClick }: any) => (
  <div className="space-y-4">
    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">{title}</p>
    <div className="flex flex-wrap gap-2.5">
      {themes.map((t: any) => (
        <button 
          key={t.id} 
          onClick={() => onClick(t.id)} 
          className={cn(
            "flex items-center gap-3 px-6 py-3 rounded-full border transition-all active:scale-95", 
            current === t.id ? "bg-violet-600/10 border-violet-500 text-white shadow-[0_0_15px_var(--accent-soft)]" : "bg-black/40 border-white/5 text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
          )}
        >
          <div 
            className="w-3 h-3 rounded-full shadow-lg" 
            style={{ 
              background: t.id === 'default' ? '#09090b' : (t.id === 'deep' ? '#050505' : (t.id === 'discord' ? '#2b2d31' : (t.id === 'gold' ? `linear-gradient(to bottom, #5c4a16, #1c1605 50%, #050505)` : `linear-gradient(to bottom, ${t.color}, #09090b)`))),
              border: '1px solid rgba(255,255,255,0.1)'
            }} 
          />
          <span className="text-[9px] font-black uppercase tracking-[0.2em]">{t.name}</span>
        </button>
      ))}
    </div>
  </div>
);

const DropZone = ({ title, value, onUpdate, id, isAnim }: any) => {
  const [isOver, setIsOver] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-1">
        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{title}</p>
        {value && (
          <button 
            onClick={(e) => { e.stopPropagation(); onUpdate(''); }}
            className="text-[9px] font-black text-red-500 hover:text-red-400 uppercase tracking-tighter flex items-center gap-1"
          >
            <Trash2 size={10} /> Effacer
          </button>
        )}
      </div>
      <div 
        className={cn(
          "relative border-2 border-dashed rounded-[2rem] p-6 transition-all flex flex-col items-center justify-center gap-3 cursor-pointer h-[140px] group",
          value 
            ? "border-emerald-500/40 bg-emerald-500/5 shadow-[0_0_20px_rgba(16,185,129,0.05)]" 
            : "border-zinc-800 bg-black/40 hover:border-violet-500/50",
          isOver && "border-violet-500 bg-violet-500/5 scale-[0.98]"
        )}
        onDragOver={e => { e.preventDefault(); setIsOver(true); }}
        onDragLeave={() => setIsOver(false)}
        onDrop={e => {
          e.preventDefault();
          setIsOver(false);
          const file = e.dataTransfer.files[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = ev => onUpdate(ev.target?.result as string);
            reader.readAsDataURL(file);
          }
        }}
        onClick={() => document.getElementById(id)?.click()}
      >
        <input id={id} type="file" className="hidden" accept={isAnim ? "video/*,image/gif,image/png" : "image/*"} onChange={e => {
          const file = e.target.files?.[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = ev => onUpdate(ev.target?.result as string);
            reader.readAsDataURL(file);
          }
        }} />
        {value ? (
          <div className="flex flex-col items-center gap-2">
            <div className="bg-emerald-500/20 p-3 rounded-2xl shadow-inner text-emerald-400"><Save size={20} /></div>
            <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Fichier configuré</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="bg-violet-600/10 p-3 rounded-2xl group-hover:scale-110 transition-transform text-violet-400"><Plus size={20} strokeWidth={3} /></div>
            <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Glisser ou Cliquer</p>
          </div>
        )}
      </div>
      <div className="relative group/input">
        <input 
          type="url" 
          className="w-full bg-[#121214] border border-violet-900/20 rounded-xl py-3 px-4 text-white font-bold text-[10px] outline-none focus:ring-1 focus:ring-violet-500/50 transition-all placeholder:text-zinc-800" 
          placeholder="Ou collez un lien URL (https://...)" 
          value={value?.startsWith('data:') ? '' : value} 
          onChange={e => onUpdate(e.target.value)} 
        />
      </div>
    </div>
  );
};

const ConfigCard = ({ icon: Icon, title, children }: any) => (
  <div className="bg-[#09090b] p-8 rounded-[2.5rem] border border-violet-900/10 shadow-2xl space-y-8">
    <div className="flex items-center gap-4 border-b border-violet-900/10 pb-6">
      <div className="bg-violet-600/10 p-3 rounded-2xl text-violet-400"><Icon size={20} /></div>
      <h4 className="font-black text-white uppercase tracking-widest text-sm">{title}</h4>
    </div>
    {children}
  </div>
);

const LayoutSelect = ({ current, onUpdate }: any) => (
  <div className="space-y-4">
    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Affichage</p>
    <div className="flex gap-2">
      <button onClick={() => onUpdate({ dashboardLayout: 'grid' })} className={cn("flex-1 py-3 rounded-xl border transition-all text-[9px] font-black uppercase", current === 'grid' || !current ? "bg-violet-600 text-white" : "bg-black/40 border-white/5 text-zinc-500")}>Grille</button>
      <button onClick={() => onUpdate({ dashboardLayout: 'list' })} className={cn("flex-1 py-3 rounded-xl border transition-all text-[9px] font-black uppercase", current === 'list' ? "bg-violet-600 text-white" : "bg-black/40 border-white/5 text-zinc-500")}>Liste</button>
    </div>
  </div>
);

const RoundnessSelect = ({ current, onUpdate }: any) => (
  <div className="space-y-4">
    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Arrondi</p>
    <div className="grid grid-cols-4 gap-1">
      {['none', 'small', 'medium', 'full'].map(r => (
        <button key={r} onClick={() => onUpdate({ roundness: r as any })} className={cn("py-2 rounded-lg border transition-all text-[7px] font-black uppercase", current === r || (!current && r === 'medium') ? "bg-violet-600 text-white" : "bg-black/40 border-white/5 text-zinc-500")}>{r}</button>
      ))}
    </div>
  </div>
);

const EffectSelect = ({ current, onUpdate }: any) => (
  <div className="space-y-4">
    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1 text-center">Effets Spéciaux</p>
    <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
      {[
        { id: 'none', name: 'Off', emoji: '❌' },
        { id: 'snow', name: 'Neige', emoji: '❄️' },
        { id: 'rain', name: 'Pluie', emoji: '🌧️' },
        { id: 'stars', name: 'Stars', emoji: '🌟' },
        { id: 'matrix', name: 'Tech', emoji: '📟' },
        { id: 'bubbles', name: 'Bulles', emoji: '🫧' }
      ].map(eff => (
        <button 
          key={eff.id} 
          onClick={() => onUpdate(eff.id as any)} 
          className={cn(
            "flex-1 py-3 rounded-xl border transition-all text-[8px] font-black uppercase flex items-center justify-center gap-2", 
            current === eff.id ? "bg-violet-600 text-white border-violet-500 shadow-lg" : "bg-black/40 border-white/5 text-zinc-500 hover:text-zinc-300"
          )}
        >
          <span>{eff.name}</span>
          <span className="text-[10px]">{eff.emoji}</span>
        </button>
      ))}
    </div>
  </div>
);

const CurrencySelect = ({ current, onUpdate }: any) => (
  <div className="space-y-4">
    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">Monnaie</p>
    <div className="flex gap-1">
      {['€', '$', '£', 'LTC', 'BTC'].map(curr => (
        <button key={curr} onClick={() => onUpdate(curr)} className={cn("flex-1 py-3 rounded-xl border transition-all text-[10px] font-black", current === curr ? "bg-violet-600 text-white" : "bg-black/40 border-white/5 text-zinc-500")}>{curr}</button>
      ))}
    </div>
  </div>
);

const ToggleBox = ({ title, desc, active, onClick }: any) => (
  <div className="flex justify-between items-center bg-white/5 p-6 rounded-3xl border border-white/5">
    <div>
      <h5 className="text-sm font-black text-white uppercase tracking-widest">{title}</h5>
      <p className="text-[10px] text-zinc-500 font-bold uppercase mt-1">{desc}</p>
    </div>
    <button onClick={onClick} className={`w-12 h-6 rounded-full transition-all relative ${active ? 'bg-emerald-600' : 'bg-zinc-800'}`}>
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${active ? 'right-1' : 'left-1'}`} />
    </button>
  </div>
);

const Input = ({ label, value, onChange, placeholder, type = 'text' }: any) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest ml-1">{label}</label>
    <input type={type} className="w-full bg-[#121214] border border-violet-900/20 rounded-xl py-3 px-4 text-white font-bold text-xs outline-none focus:ring-1 focus:ring-violet-500/50" value={value} onChange={e => onChange?.(e.target.value)} placeholder={placeholder} />
  </div>
);

const ProfileForm = ({ editingId, formData, setFormData, onCancel, onSubmit }: any) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#09090b] p-10 rounded-[2.5rem] border border-violet-900/30 shadow-2xl space-y-8">
    <div className="flex justify-between items-center border-b border-violet-900/20 pb-6">
      <h4 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
        <Bot className="text-violet-500" /> {editingId ? 'Modifier Profil' : 'Nouveau Bot'}
      </h4>
      <button onClick={onCancel} className="text-zinc-500 hover:text-white"><X /></button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       <div className="space-y-4">
         <Input label="Nom Profil" value={formData.profileName} onChange={(val:any) => setFormData({...formData, profileName: val})} placeholder="Nom Interne" />
         <Input label="Nom Bot" value={formData.botName} onChange={(val:any) => setFormData({...formData, botName: val})} placeholder="Nom Discord" />
         <Input label="Avatar URL" value={formData.botAvatar} onChange={(val:any) => setFormData({...formData, botAvatar: val})} placeholder="https://..." />
       </div>
       <div className="space-y-4">
         <Input label="Serveur" value={formData.serverName} onChange={(val:any) => setFormData({...formData, serverName: val})} placeholder="Nom Serveur" />
         <Input label="Salon" value={formData.channelName} onChange={(val:any) => setFormData({...formData, channelName: val})} placeholder="#annonces" />
         <Input label="Webhook URL" value={formData.webhookUrl} onChange={(val:any) => setFormData({...formData, webhookUrl: val})} placeholder="https://..." type="password" />
       </div>
    </div>
    <button onClick={onSubmit} className="w-full bg-violet-600 hover:bg-violet-500 text-white font-black py-4 rounded-2xl transition-all uppercase tracking-widest text-xs">Sauvegarder</button>
  </motion.div>
);

const ProfileCard = ({ profile, onEdit, onDelete, onDuplicate, onTest }: any) => (
  <div className="bg-[#121214] p-6 rounded-3xl border border-white/5 hover:border-violet-500/30 transition-all flex flex-col gap-6 group">
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-4">
        {profile.botAvatar ? <img src={profile.botAvatar} className="w-12 h-12 rounded-xl object-cover" /> : <div className="w-12 h-12 rounded-xl bg-violet-600/10 flex items-center justify-center text-violet-400"><Bot /></div>}
        <div>
          <h4 className="text-sm font-black text-white uppercase truncate max-w-[100px]">{profile.profileName}</h4>
          <p className="text-[9px] font-black text-violet-500 uppercase flex items-center gap-1"><Hash size={10} /> {profile.channelName}</p>
        </div>
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={onDuplicate} className="p-1.5 text-zinc-600 hover:text-emerald-400"><Copy size={14} /></button>
        <button onClick={onEdit} className="p-1.5 text-zinc-600 hover:text-violet-400"><Edit3 size={14} /></button>
        <button onClick={onDelete} className="p-1.5 text-zinc-600 hover:text-red-500"><Trash2 size={14} /></button>
      </div>
    </div>
    <button onClick={onTest} className="w-full py-2 bg-white/5 hover:bg-violet-600/10 text-zinc-500 hover:text-violet-400 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all">Tester</button>
  </div>
);

const PermissionForm = ({ form, setForm, onSubmit, onCancel, isEditing }: any) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-black/40 p-6 rounded-xl border border-violet-500/30 space-y-4">
    <input 
      type="text" 
      placeholder="Nom de la permission" 
      value={form.name}
      onChange={e => setForm({ ...form, name: e.target.value })}
      className="w-full bg-[#121214] border border-violet-900/20 rounded-lg py-2 px-3 text-white font-bold text-xs outline-none focus:ring-1 focus:ring-violet-500/50"
    />
    <textarea 
      placeholder="Description" 
      value={form.description}
      onChange={e => setForm({ ...form, description: e.target.value })}
      className="w-full bg-[#121214] border border-violet-900/20 rounded-lg py-2 px-3 text-white font-bold text-xs outline-none focus:ring-1 focus:ring-violet-500/50 resize-none h-20"
    />
    <div className="flex gap-2">
      <button 
        onClick={onSubmit}
        className="flex-1 bg-violet-600 hover:bg-violet-500 text-white py-2 rounded-lg font-black text-xs uppercase transition-all flex items-center justify-center gap-2"
      >
        <Save size={14} /> {isEditing ? 'Mettre à jour' : 'Créer'}
      </button>
      <button 
        onClick={onCancel}
        className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-2 rounded-lg font-black text-xs uppercase transition-all flex items-center justify-center gap-2"
      >
        <X size={14} /> Annuler
      </button>
    </div>
  </motion.div>
);

const RoleForm = ({ form, setForm, permissions, togglePermission, onSubmit, onCancel, isEditing }: any) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-black/40 p-6 rounded-xl border border-violet-500/30 space-y-4">
    <input 
      type="text" 
      placeholder="Nom du rôle" 
      value={form.name}
      onChange={e => setForm({ ...form, name: e.target.value })}
      className="w-full bg-[#121214] border border-violet-900/20 rounded-lg py-2 px-3 text-white font-bold text-xs outline-none focus:ring-1 focus:ring-violet-500/50"
    />
    
    <div className="flex items-center gap-3 bg-[#121214] p-3 rounded-lg border border-violet-900/20">
      <input 
        type="checkbox" 
        id="isAdmin"
        checked={form.isAdmin}
        onChange={e => setForm({ ...form, isAdmin: e.target.checked })}
        className="w-4 h-4 cursor-pointer"
      />
      <label htmlFor="isAdmin" className="text-xs font-black text-white uppercase cursor-pointer">Admin (Accès complet)</label>
    </div>

    <div className="space-y-2">
      <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Permissions</p>
      <div className="grid grid-cols-2 gap-2">
        {permissions.map((perm: Permission) => (
          <label key={perm.id} className="flex items-center gap-2 bg-[#121214] p-3 rounded-lg border border-violet-900/20 cursor-pointer hover:border-violet-500/30 transition-all">
            <input 
              type="checkbox" 
              checked={form.permissions.includes(perm.id)}
              onChange={() => togglePermission(perm.id)}
              className="w-4 h-4 cursor-pointer"
            />
            <span className="text-xs font-black text-white uppercase">{perm.name}</span>
          </label>
        ))}
      </div>
    </div>

    <div className="flex gap-2">
      <button 
        onClick={onSubmit}
        className="flex-1 bg-violet-600 hover:bg-violet-500 text-white py-2 rounded-lg font-black text-xs uppercase transition-all flex items-center justify-center gap-2"
      >
        <Save size={14} /> {isEditing ? 'Mettre à jour' : 'Créer'}
      </button>
      <button 
        onClick={onCancel}
        className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-2 rounded-lg font-black text-xs uppercase transition-all flex items-center justify-center gap-2"
      >
        <X size={14} /> Annuler
      </button>
    </div>
  </motion.div>
);

const UserForm = ({ form, setForm, roles, onSubmit, onCancel, isEditing }: any) => {
  const selectedRole = roles.find((r: Role) => r.id === form.roleId);
  const rolePermissions = selectedRole ? selectedRole.permissions : [];
  const allPermissions = roles.length > 0 && roles[0].permissions ? 
    roles.flatMap((r: Role) => r.permissions).filter((v: string, i: number, a: string[]) => a.indexOf(v) === i) : [];
  
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-black/40 p-6 rounded-xl border border-violet-500/30 space-y-4">
      <input 
        type="text" 
        placeholder="Nom de l'utilisateur" 
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        className="w-full bg-[#121214] border border-violet-900/20 rounded-lg py-2 px-3 text-white font-bold text-xs outline-none focus:ring-1 focus:ring-violet-500/50"
      />
      
      <select 
        value={form.roleId}
        onChange={e => setForm({ ...form, roleId: e.target.value })}
        className="w-full bg-[#121214] border border-violet-900/20 rounded-lg py-2 px-3 text-white font-bold text-xs outline-none focus:ring-1 focus:ring-violet-500/50"
      >
        <option value="">Sélectionner un rôle</option>
        {roles.map((role: Role) => (
          <option key={role.id} value={role.id}>{role.name} {role.isAdmin ? '(Admin)' : ''}</option>
        ))}
      </select>

      {selectedRole && (
        <div className="bg-[#121214] p-4 rounded-lg border border-violet-900/20 space-y-3">
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Permissions attribuées:</p>
          <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
            {rolePermissions.length > 0 ? (
              rolePermissions.map((permId: string) => {
                const perm = allPermissions.find((p: any) => p.id === permId);
                return (
                  <div key={permId} className="bg-black/40 p-2 rounded border border-violet-500/20">
                    <p className="text-[9px] font-black text-violet-400">{permId}</p>
                  </div>
                );
              })
            ) : (
              <p className="text-[9px] text-zinc-500">Aucune permission</p>
            )}
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <button 
          onClick={onSubmit}
          className="flex-1 bg-violet-600 hover:bg-violet-500 text-white py-2 rounded-lg font-black text-xs uppercase transition-all flex items-center justify-center gap-2"
        >
          <Save size={14} /> {isEditing ? 'Mettre à jour' : 'Créer'}
        </button>
        <button 
          onClick={onCancel}
          className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-2 rounded-lg font-black text-xs uppercase transition-all flex items-center justify-center gap-2"
        >
          <X size={14} /> Annuler
        </button>
      </div>
    </motion.div>
  );
};
const OpacityControl = ({ title, value, onUpdate }: any) => (
  <div className="space-y-4">
    <div className="flex justify-between items-center px-1">
      <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{title}</p>
      <span className="text-[10px] font-black text-violet-400 uppercase tracking-widest">{value}%</span>
    </div>
    <div className="relative">
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => onUpdate(parseInt(e.target.value))}
        className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer slider"
        style={{
          background: `linear-gradient(to right, var(--accent-primary) 0%, var(--accent-primary) ${value}%, #27272a ${value}%, #27272a 100%)`
        } as any}
      />
    </div>
    <div className="flex justify-between text-[8px] font-black text-zinc-600 uppercase tracking-widest">
      <span>Transparent</span>
      <span>Opaque</span>
    </div>
  </div>
);