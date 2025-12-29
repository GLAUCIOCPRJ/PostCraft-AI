
import React from 'react';
import { SocialPost, AppView } from '../types';
import { 
  Plus, 
  TrendingUp, 
  Users, 
  MousePointer2, 
  MessageSquare, 
  Calendar,
  ChevronRight,
  MoreVertical,
  Instagram,
  Twitter,
  Linkedin,
  Facebook,
  DollarSign,
  Zap,
  Sparkles
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Seg', engagement: 400, reach: 2400 },
  { name: 'Ter', engagement: 300, reach: 1398 },
  { name: 'Qua', engagement: 900, reach: 9800 },
  { name: 'Qui', engagement: 1480, reach: 3908 },
  { name: 'Sex', engagement: 1890, reach: 4800 },
  { name: 'Sab', engagement: 2390, reach: 3800 },
  { name: 'Dom', engagement: 3490, reach: 4300 },
];

const StatCard = ({ title, value, change, icon: Icon, color, isPositive }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10`}>
        <Icon className={color.replace('bg-', 'text-')} size={24} />
      </div>
      <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest ${isPositive ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
        {change}
      </span>
    </div>
    <h3 className="text-text-secondary text-xs font-bold uppercase tracking-widest">{title}</h3>
    <p className="text-3xl font-black text-text-primary mt-1">{value}</p>
  </div>
);

interface DashboardProps {
  posts: SocialPost[];
  onNavigate: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ posts, onNavigate }) => {
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram': return <Instagram size={16} className="text-pink-500" />;
      case 'twitter': return <Twitter size={16} className="text-blue-400" />;
      case 'linkedin': return <Linkedin size={16} className="text-blue-700" />;
      case 'facebook': return <Facebook size={16} className="text-blue-600" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-display font-bold text-text-primary">Olá, Alex! 👋</h2>
          <p className="text-text-secondary font-medium mt-1">Sua marca cresceu <span className="text-success font-bold">+12.4%</span> esta semana.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('editor')}
            className="px-6 py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl flex items-center justify-center gap-2 font-bold transition-all shadow-xl shadow-primary/30"
          >
            <Plus size={20} />
            Criar Post IA
          </button>
        </div>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Alcance Total" value="248.5k" change="+12.5%" icon={Users} color="bg-primary" isPositive={true} />
        <StatCard title="ROI Previsto" value="R$ 1.2k" change="+4.2%" icon={DollarSign} color="bg-secondary" isPositive={true} />
        <StatCard title="Engajamento" value="4.8%" change="+2.1%" icon={TrendingUp} color="bg-success" isPositive={true} />
        <StatCard title="Cliques" value="12,402" change="-3.4%" icon={MousePointer2} color="bg-warning" isPositive={false} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Engagement Chart */}
        <div className="lg:col-span-8 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="font-display font-bold text-xl text-text-primary">Visão Geral de Engajamento</h3>
              <p className="text-text-secondary text-xs font-medium">Dados agregados de todos os canais conectados.</p>
            </div>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button className="px-4 py-1.5 bg-white shadow-sm text-primary rounded-lg text-xs font-bold transition-all">7D</button>
              <button className="px-4 py-1.5 text-text-secondary rounded-lg text-xs font-bold transition-all hover:text-primary">30D</button>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6C63FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9ECEF" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#6C757D', fontSize: 12, fontWeight: 600}} 
                  dy={10} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#6C757D', fontSize: 12, fontWeight: 600}} 
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="engagement" 
                  stroke="#6C63FF" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorEngagement)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Smart Queue / Upcoming */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 blur-3xl rounded-full"></div>
            <div className="flex items-center justify-between mb-8 relative z-10">
              <h3 className="font-display font-bold text-lg flex items-center gap-2">
                <Sparkles size={20} className="text-secondary" /> Próximos na Fila
              </h3>
              <button onClick={() => onNavigate('calendar')} className="text-secondary text-xs font-bold hover:underline">Ver Calendário</button>
            </div>
            
            <div className="space-y-4 relative z-10">
              {posts.length > 0 ? (
                posts.slice(0, 3).map((post) => (
                  <div key={post.id} className="flex gap-4 items-center p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
                    <div className="w-14 h-14 rounded-xl bg-white/10 overflow-hidden shrink-0 border border-white/10">
                      {post.imageUrl ? (
                        <img src={post.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-all" alt="" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/30">
                          <Zap size={20} />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {getPlatformIcon(post.platform)}
                        <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{post.scheduledDate}</span>
                      </div>
                      <p className="text-sm text-slate-200 font-bold truncate">{post.caption}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-8 text-white/20 border-2 border-dashed border-white/5 rounded-3xl">
                  <Calendar size={48} className="mb-4 opacity-50" />
                  <p className="text-sm font-bold">Nenhum post agendado</p>
                  <p className="text-[10px] uppercase font-black mt-2 tracking-widest">Inicie no Magic Editor</p>
                </div>
              )}
            </div>

            <button 
              onClick={() => onNavigate('editor')}
              className="mt-8 w-full py-4 bg-white text-slate-900 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 uppercase tracking-widest hover:bg-secondary hover:text-white"
            >
              Novo Post IA
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <div className="flex items-center gap-3 mb-6">
               <div className="p-3 bg-success/10 text-success rounded-xl">
                 <Zap size={20} />
               </div>
               <h4 className="font-bold text-text-primary">IA Social Score</h4>
             </div>
             <div className="flex items-end gap-3">
               <span className="text-4xl font-black text-text-primary">8.5</span>
               <span className="text-text-secondary font-bold text-sm mb-1">/ 10.0</span>
             </div>
             <p className="text-xs text-text-secondary font-medium mt-3 leading-relaxed">
               Sua consistência visual está excelente. <span className="text-primary font-bold">Considere postar mais vídeos</span> para aumentar o alcance orgânico.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
