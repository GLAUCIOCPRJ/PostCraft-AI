
import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, PieChart, Pie, AreaChart, Area, LineChart, Line, Legend 
} from 'recharts';
import { 
  Target, Users, Zap, TrendingUp, DollarSign, MousePointer2, 
  AlertCircle, Lightbulb, BarChart3, Download, Calendar, 
  ChevronDown, ExternalLink, Copy, Instagram, Twitter, 
  Linkedin, Facebook, Smartphone, Image as ImageIcon, Video, Layers,
  Sparkles
} from 'lucide-react';
import { TopPost } from '../types';

const performanceData = [
  { name: 'Mon', reach: 2400, engagement: 400, clicks: 120 },
  { name: 'Tue', reach: 1398, engagement: 300, clicks: 98 },
  { name: 'Wed', reach: 9800, engagement: 900, clicks: 350 },
  { name: 'Thu', reach: 3908, engagement: 1480, clicks: 210 },
  { name: 'Fri', reach: 4800, engagement: 1890, clicks: 310 },
  { name: 'Sat', reach: 3800, engagement: 2390, clicks: 420 },
  { name: 'Sun', reach: 4300, engagement: 3490, clicks: 580 },
];

const contentAnalysis = [
  { type: 'Photos', rate: 3.2, color: '#6366f1' },
  { type: 'Videos', rate: 5.8, color: '#ec4899' },
  { type: 'Carousels', rate: 7.1, color: '#f59e0b' },
  { type: 'Stories', rate: 2.1, color: '#10b981' },
];

const demographicData = [
  { name: '18-24', value: 25 },
  { name: '25-34', value: 45 },
  { name: '35-44', value: 20 },
  { name: '45+', value: 10 },
];

const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981'];

const topPosts: TopPost[] = [
  { id: '1', title: 'Oferta Especial de Verão', metrics: '2.4K likes • 156 shares', platform: 'instagram', imageUrl: 'https://picsum.photos/seed/post1/300/300' },
  { id: '2', title: 'Bastidores: Tutorial Vídeo', metrics: '15K views • 42 comments', platform: 'twitter', imageUrl: 'https://picsum.photos/seed/post2/300/300' },
  { id: '3', title: 'Pergunta Interativa: Qual café?', metrics: '350 comentários • 1.2K reach', platform: 'facebook', imageUrl: 'https://picsum.photos/seed/post3/300/300' },
];

const Analytics: React.FC = () => {
  const [period, setPeriod] = useState('30d');

  // Heatmap Data (Mock intensity)
  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const hours = [0, 4, 8, 12, 16, 20];

  const getIntensity = (dayIdx: number, hour: number) => {
    // Artificial logic for heatmap visualization
    if (hour >= 16 && hour <= 22) return 'bg-indigo-600';
    if (hour >= 10 && hour <= 15) return 'bg-indigo-400';
    if (dayIdx >= 4 && hour > 12) return 'bg-indigo-500';
    return 'bg-indigo-100';
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Report Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Social Intelligence</h2>
          <p className="text-slate-500 text-sm">Overview for the last {period === '7d' ? '7 days' : period === '30d' ? '30 days' : 'quarter'}.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {['7d', '30d', '90d'].map(p => (
              <button 
                key={p} 
                onClick={() => setPeriod(p)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${period === p ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {p.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
            <Download size={14} /> EXPORT PDF
          </button>
        </div>
      </div>

      {/* Main Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Users size={20}/></div>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+12%</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Alcance</p>
          <p className="text-2xl font-black text-slate-900">24.5K</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-pink-50 text-pink-600 rounded-xl"><Zap size={20}/></div>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+0.5%</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Engajamento</p>
          <p className="text-2xl font-black text-slate-900">4.2%</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl"><TrendingUp size={20}/></div>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+145</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Seguidores</p>
          <p className="text-2xl font-black text-slate-900">+3,4K</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl"><MousePointer2 size={20}/></div>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+8%</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Cliques</p>
          <p className="text-2xl font-black text-slate-900">324</p>
        </div>
        <div className="bg-indigo-600 p-6 rounded-2xl border border-indigo-500 hover:shadow-lg transition-all text-white shadow-xl shadow-indigo-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-white/10 text-white rounded-xl"><DollarSign size={20}/></div>
            <span className="text-[10px] font-bold text-indigo-100 bg-white/20 px-2 py-0.5 rounded-full">ESTIMATED</span>
          </div>
          <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">ROI Previsto</p>
          <p className="text-2xl font-black">R$ 2.400</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desempenho ao Longo do Tempo */}
        <div className="lg:col-span-8 bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800 flex items-center gap-2"><BarChart3 size={20} className="text-indigo-500"/> Desempenho Geral</h3>
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-indigo-500"/> Alcance</span>
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-pink-500"/> Engajamento</span>
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"/> Cliques</span>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                />
                <Line type="monotone" dataKey="reach" stroke="#6366f1" strokeWidth={4} dot={false} tension={0.4} />
                <Line type="monotone" dataKey="engagement" stroke="#ec4899" strokeWidth={4} dot={false} tension={0.4} />
                <Line type="monotone" dataKey="clicks" stroke="#10b981" strokeWidth={4} dot={false} tension={0.4} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* IA Recommendations Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full"></div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10">
              <Sparkles size={24} className="text-indigo-400" /> IA Insights
            </h3>
            
            <div className="space-y-6 relative z-10">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <div className="flex items-start gap-3 mb-2">
                  <AlertCircle size={18} className="text-amber-400 mt-0.5" />
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Alerta de Tendência</p>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">"Posts às quartas têm 40% mais engajamento. Considere mover seus posts principais para este dia."</p>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <div className="flex items-start gap-3 mb-2">
                  <Lightbulb size={18} className="text-emerald-400 mt-0.5" />
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Sugestão de Conteúdo</p>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">"Vídeos com legendas têm 2x mais tempo de retenção. Use o nosso gerador de legendas automático."</p>
              </div>

              <div className="p-4 bg-indigo-600/30 border border-indigo-400/30 rounded-2xl">
                <div className="flex items-start gap-3 mb-2">
                  <TrendingUp size={18} className="text-indigo-300 mt-0.5" />
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-100">Previsão</p>
                </div>
                <p className="text-sm leading-relaxed text-indigo-50">"Baseado no seu histórico, o próximo post às 18h pode atingir ~800 likes."</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Análise por Tipo de Conteúdo */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-8 flex items-center gap-2"><Layers size={20} className="text-indigo-500"/> Engagement by Type</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={contentAnalysis} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="type" type="category" axisLine={false} tickLine={false} tick={{fill: '#1e293b', fontWeight: 'bold', fontSize: 11}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="rate" radius={[0, 8, 8, 0]} barSize={32}>
                  {contentAnalysis.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Melhor Formato</p>
              <p className="font-black text-indigo-600">Carrosséis</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Crescimento</p>
              <p className="font-black text-emerald-600">Vídeos (+15%)</p>
            </div>
          </div>
        </div>

        {/* Horários de Pico (Custom Heatmap) */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6 flex items-center justify-between">
            <span className="flex items-center gap-2"><Calendar size={20} className="text-indigo-500"/> Horários de Pico</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Baseado em cliques</span>
          </h3>
          <div className="flex flex-col h-[300px]">
            <div className="flex-1 grid grid-cols-7 gap-1">
              {days.map(d => <div key={d} className="text-[10px] font-black text-slate-400 text-center uppercase">{d}</div>)}
              {Array.from({ length: 42 }).map((_, i) => (
                <div key={i} className={`rounded-sm transition-all hover:scale-110 cursor-help ${getIntensity(i % 7, Math.floor(i/7) * 4)}`} title={`${days[i%7]} @ ${Math.floor(i/7)*4}h`}></div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-sm bg-indigo-100"></div>
                <span className="text-[10px] text-slate-400 font-bold">Baixo</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-sm bg-indigo-600"></div>
                <span className="text-[10px] text-slate-400 font-bold">Alto</span>
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center gap-4">
            <div className="text-indigo-600 font-black text-xl">18:00</div>
            <p className="text-xs text-indigo-700 font-medium leading-tight">Seu horário ideal de postagem para amanhã é às 15:30.</p>
          </div>
        </div>

        {/* Demografia do Público */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-8 flex items-center gap-2"><Users size={20} className="text-indigo-500"/> Demografia</h3>
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={demographicData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {demographicData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Principal</p>
              <p className="text-xl font-black text-slate-800">25-34</p>
            </div>
          </div>
          <div className="space-y-3 mt-4">
            {demographicData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i]}}/>
                  <span className="font-bold text-slate-600">{d.name}</span>
                </div>
                <span className="font-black text-slate-800">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performers Section */}
      <section className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
            <Sparkles size={24} className="text-indigo-500" /> Top Performers
          </h3>
          <button className="text-indigo-600 text-sm font-bold hover:underline flex items-center gap-1">
            Ver Galeria Completa <ExternalLink size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topPosts.map((post, idx) => (
            <div key={post.id} className="group relative bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden hover:border-indigo-300 transition-all hover:shadow-xl hover:shadow-indigo-100/30">
              <div className="aspect-square relative">
                <img src={post.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-1.5 rounded-lg shadow-sm">
                  {post.platform === 'instagram' && <Instagram size={14} className="text-pink-600" />}
                  {post.platform === 'twitter' && <Twitter size={14} className="text-blue-400" />}
                  {post.platform === 'facebook' && <Facebook size={14} className="text-blue-600" />}
                </div>
                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button className="p-3 bg-white rounded-xl text-slate-900 hover:bg-indigo-600 hover:text-white transition-all shadow-lg" title="Criar Similar"><Copy size={18}/></button>
                  <button className="p-3 bg-white rounded-xl text-slate-900 hover:bg-indigo-600 hover:text-white transition-all shadow-lg" title="Ver Detalhes"><ExternalLink size={18}/></button>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-black uppercase bg-indigo-600 text-white px-2 py-0.5 rounded-md">Rank #{idx + 1}</span>
                </div>
                <h4 className="font-bold text-slate-800 text-sm mb-1 truncate">{post.title}</h4>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{post.metrics}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Analytics;
