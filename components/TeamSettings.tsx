
import React from 'react';
import { UserRole } from '../types';
import { 
  Users, 
  ShieldCheck, 
  UserPlus, 
  MoreVertical, 
  Mail, 
  Settings2,
  Trash2,
  Lock,
  Eye,
  Type,
  ImageIcon,
  BarChart3
} from 'lucide-react';

interface TeamSettingsProps {
  userRole: UserRole;
}

const TeamSettings: React.FC<TeamSettingsProps> = ({ userRole }) => {
  const teamMembers = [
    { id: '1', name: 'Alex Rivera', email: 'alex@postcraft.ai', role: 'owner', status: 'active', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    { id: '2', name: 'Sarah Chen', email: 'sarah@agency.com', role: 'admin', status: 'active', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { id: '3', name: 'Marco Rossi', email: 'marco@studio.it', role: 'designer', status: 'active', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marco' },
    { id: '4', name: 'Elena Gilbert', email: 'elena@copy.com', role: 'copywriter', status: 'away', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena' },
    { id: '5', name: 'James Wilson', email: 'james@metrics.io', role: 'analyst', status: 'active', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James' },
  ];

  const roleConfigs = {
    owner: { icon: ShieldCheck, color: 'text-indigo-600 bg-indigo-50', desc: 'Full access + billing' },
    admin: { icon: Settings2, color: 'text-blue-600 bg-blue-50', desc: 'Everything except billing' },
    designer: { icon: ImageIcon, color: 'text-pink-600 bg-pink-50', desc: 'Editor + Templates only' },
    copywriter: { icon: Type, color: 'text-amber-600 bg-amber-50', desc: 'Text + Scheduling only' },
    analyst: { icon: BarChart3, color: 'text-emerald-600 bg-emerald-50', desc: 'Analytics view only' },
    viewer: { icon: Eye, color: 'text-slate-600 bg-slate-50', desc: 'Read-only access' },
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Gerenciamento de Time</h2>
          <p className="text-slate-500">Defina permissões e workflow de aprovação.</p>
        </div>
        <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20">
          <UserPlus size={18} /> Convidar Membro
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Users size={18} className="text-indigo-500" /> Membros Ativos
              </h3>
            </div>
            <div className="divide-y divide-slate-100">
              {teamMembers.map((member) => {
                const config = roleConfigs[member.role as UserRole];
                return (
                  <div key={member.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img src={member.avatar} className="w-12 h-12 rounded-full border border-slate-200 shadow-sm" alt="" />
                        <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${member.status === 'active' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{member.name}</h4>
                        <p className="text-xs text-slate-500">{member.email}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className={`px-3 py-1.5 rounded-lg flex items-center gap-2 ${config.color}`}>
                        <config.icon size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">{member.role}</span>
                      </div>
                      <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-lg transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full"></div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <ShieldCheck size={20} className="text-indigo-400" /> Níveis de Acesso
            </h3>
            <div className="space-y-4">
              {Object.entries(roleConfigs).map(([role, cfg]) => (
                <div key={role} className="flex gap-4 items-start p-3 rounded-2xl hover:bg-white/5 transition-all group">
                  <div className={`p-2 rounded-xl shrink-0 ${cfg.color.replace('bg-', 'bg-opacity-10 bg-')}`}>
                    <cfg.icon size={16} />
                  </div>
                  <div>
                    <h5 className="text-[10px] font-black uppercase text-indigo-300 tracking-widest mb-0.5">{role}</h5>
                    <p className="text-xs text-slate-400 leading-tight">{cfg.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Lock size={18} className="text-indigo-500" /> Workflow de Aprovação
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                   <p className="text-xs font-bold text-slate-800">Forçar Aprovação</p>
                   <p className="text-[10px] text-slate-500">Copywriters devem pedir review.</p>
                </div>
                <div className="w-10 h-5 bg-indigo-600 rounded-full relative p-1 cursor-pointer">
                  <div className="w-3 h-3 bg-white rounded-full absolute right-1"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 opacity-60">
                <div>
                   <p className="text-xs font-bold text-slate-800">Auto-Publicar Aprovados</p>
                   <p className="text-[10px] text-slate-500">Apenas posts do Owner.</p>
                </div>
                <div className="w-10 h-5 bg-slate-300 rounded-full relative p-1">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamSettings;
