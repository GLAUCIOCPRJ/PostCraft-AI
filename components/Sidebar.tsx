
import React from 'react';
import { AppView } from '../types';
import { 
  LayoutDashboard, PlusSquare, Calendar, BarChart3, CreditCard, LogOut, Sparkles, Palette, Cpu, Users, FolderOpen
} from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, toggleSidebar }) => {
  const menuItems = [
    { id: 'dashboard' as AppView, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'editor' as AppView, label: 'Magic Editor', icon: PlusSquare },
    { id: 'calendar' as AppView, label: 'Calendário', icon: Calendar },
    { id: 'analytics' as AppView, label: 'Analytics', icon: BarChart3 },
    { id: 'assets' as AppView, label: 'Biblioteca', icon: FolderOpen },
    { id: 'brand-kit' as AppView, label: 'Brand Kit', icon: Palette, badge: 'New' },
    { id: 'team' as AppView, label: 'Time', icon: Users },
    { id: 'tech-stack' as AppView, label: 'Roadmap', icon: Cpu },
    { id: 'pricing' as AppView, label: 'Plano', icon: CreditCard },
  ];

  return (
    <aside className={`${isOpen ? 'w-64' : 'w-20'} transition-all duration-300 ease-in-out bg-slate-900 text-white flex flex-col z-20 overflow-hidden shrink-0`}>
      <div className="h-20 flex items-center px-6 gap-3 border-b border-white/5 shrink-0">
        <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
          <Sparkles className="text-white" size={20} />
        </div>
        {isOpen && <span className="font-display font-bold text-xl tracking-tight">PostCraft AI</span>}
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto scrollbar-hide">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all relative group ${
              currentView === item.id 
                ? 'bg-primary text-white shadow-lg shadow-primary/10' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <item.icon size={20} className={currentView === item.id ? 'text-white' : 'text-slate-500 group-hover:text-primary transition-colors'} />
            {isOpen && (
              <div className="flex-1 flex items-center justify-between">
                <span className="font-semibold text-sm">{item.label}</span>
                {item.badge && (
                  <span className="text-[8px] bg-secondary text-slate-900 px-1.5 py-0.5 rounded-full font-black uppercase">
                    {item.badge}
                  </span>
                )}
              </div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 space-y-4 shrink-0">
        {isOpen && (
          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Status do Plano</p>
            <p className="text-xs font-bold text-white leading-tight">Plano Pro - Ativo</p>
            <div className="w-full bg-white/10 h-1 rounded-full mt-3 overflow-hidden">
               <div className="bg-secondary h-full w-[65%]"></div>
            </div>
            <button 
              onClick={() => setView('pricing')}
              className="mt-4 w-full py-2 bg-primary hover:bg-primary-dark rounded-lg text-[10px] font-black uppercase transition-all"
            >
              UPGRADE
            </button>
          </div>
        )}
        <button className={`w-full flex items-center gap-4 px-4 py-3 text-slate-500 hover:text-error transition-colors font-semibold text-sm`}>
          <LogOut size={20} />
          {isOpen && <span>Sair</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
