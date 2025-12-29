
import React, { useState } from 'react';
import { 
  Sparkles, CheckCircle2, Shield, Smartphone, Globe, ArrowRight, Instagram, Twitter, 
  Linkedin, Facebook, X, Check, Zap, Mail, BookOpen, Gift, Rocket, Layers, BarChart 
} from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const competitors = [
    { name: 'PostCraft AI', imageAI: true, textAI: true, editor: true, schedule: true, analytics: true, price: 'R$ 29+' },
    { name: 'Canva', imageAI: false, textAI: false, editor: true, schedule: false, analytics: false, price: 'R$ 35+' },
    { name: 'Buffer', imageAI: false, textAI: false, editor: false, schedule: true, analytics: true, price: 'R$ 30+' },
    { name: 'Hootsuite', imageAI: false, textAI: false, editor: false, schedule: true, analytics: true, price: 'R$ 499+' },
  ];

  const roadmap = [
    { phase: 'Fase 1: MVP', status: 'done', features: ['Cadastro básico', 'Editor visual', 'IA de Texto', 'Agendamento Instagram'] },
    { phase: 'Fase 2: Lançamento', status: 'current', features: ['IA de Imagem', 'Suporte Facebook', 'App Mobile', 'Analytics'] },
    { phase: 'Fase 3: Expansão', status: 'upcoming', features: ['Integração TikTok/LinkedIn', 'Marketplace', 'E-commerce sync'] },
    { phase: 'Fase 4: Inovação', status: 'upcoming', features: ['IA Multimodal', 'Realidade Aumentada', 'Automação completa'] },
  ];

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <div className="min-h-screen bg-background text-text-primary selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-border sticky top-0 bg-background/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg shadow-lg shadow-primary/20">
            <Sparkles size={20} className="text-white" />
          </div>
          <span className="text-xl font-display font-bold tracking-tight text-text-primary">PostCraft AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-text-secondary">
          <a href="#features" className="hover:text-primary transition-colors">Funcionalidades</a>
          <a href="#comparison" className="hover:text-primary transition-colors">Comparação</a>
          <a href="#roadmap" className="hover:text-primary transition-colors">Roadmap</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Preços</a>
        </div>
        <button 
          onClick={onStart}
          className="px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-dark transition-all shadow-md shadow-primary/20"
        >
          Entrar agora
        </button>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-20 pb-32 px-6 overflow-hidden text-center bg-grid">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 blur-[100px] rounded-full -z-10"></div>
        
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/20 text-primary text-xs font-bold mb-8 uppercase tracking-widest">
            <Zap size={14} />
            <span>A Revolução da Inteligência Social</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 leading-[1.1] text-text-primary">
            Crie, agende e otimize postagens com <span className="bg-clip-text text-transparent bg-hero-gradient">IA em um só lugar</span>
          </h1>
          <p className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Sua plataforma tudo-em-um para empreendedores e social media. Gerencie Instagram, Facebook, LinkedIn e TikTok com o poder da IA.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onStart}
              className="w-full sm:w-auto px-10 py-5 bg-primary text-white rounded-xl text-lg font-bold transition-all shadow-2xl shadow-primary/40 flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
            >
              Começar Beta Grátis
              <ArrowRight size={22} />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-text-primary rounded-xl text-lg font-bold border border-border transition-all hover:bg-slate-50 flex items-center justify-center gap-2">
              Ver Demo <BookOpen size={20} className="text-secondary" />
            </button>
          </div>
          
          <div className="mt-24 relative px-4">
            <div className="rounded-[2.5rem] border border-border bg-white p-3 shadow-2xl relative">
              <div className="absolute -top-6 -right-6 bg-secondary text-white p-4 rounded-2xl shadow-xl hidden md:block animate-bounce">
                <Sparkles size={24} />
              </div>
              <img 
                src="https://picsum.photos/seed/postcraft_v3/1400/800" 
                alt="PostCraft AI Dashboard" 
                className="rounded-[2rem] w-full"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Roadmap Section */}
      <section id="roadmap" className="max-w-7xl mx-auto px-6 py-24 border-t border-border">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold mb-4">Nossa Jornada</h2>
          <p className="text-text-secondary">Acompanhe a evolução do PostCraft AI.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roadmap.map((item, idx) => (
            <div key={idx} className={`p-8 rounded-3xl border transition-all ${item.status === 'done' ? 'bg-success/5 border-success/20 opacity-60' : item.status === 'current' ? 'bg-white border-primary shadow-xl ring-2 ring-primary/10' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between mb-4">
                <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${item.status === 'done' ? 'bg-success/10 text-success' : item.status === 'current' ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500'}`}>
                  {item.phase}
                </span>
                {item.status === 'done' && <Check size={16} className="text-success" />}
              </div>
              <ul className="space-y-3">
                {item.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs font-medium text-text-secondary">
                    <div className={`w-1 h-1 rounded-full ${item.status === 'done' ? 'bg-success' : item.status === 'current' ? 'bg-primary' : 'bg-slate-300'}`} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="bg-slate-900 text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-lg text-primary-light text-xs font-bold uppercase tracking-widest">
              <Gift size={14} /> Lead Magnet
            </div>
            <h2 className="text-4xl font-display font-bold">Ganhe o E-book: "30 Ideias que Vendem"</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Entre para nossa lista VIP e receba estratégias de marketing usadas pelas maiores agências do Brasil.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-300 font-medium">
                <CheckCircle2 size={20} className="text-success" /> Templates de Legendas de Alta Conversão
              </li>
              <li className="flex items-center gap-3 text-slate-300 font-medium">
                <CheckCircle2 size={20} className="text-success" /> Guia de Agendamento Inteligente
              </li>
              <li className="flex items-center gap-3 text-slate-300 font-medium">
                <CheckCircle2 size={20} className="text-success" /> Bônus: 50% de desconto no 1º ano
              </li>
            </ul>
          </div>
          
          <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 backdrop-blur-md">
            {subscribed ? (
              <div className="text-center py-8 space-y-4 animate-in fade-in zoom-in">
                <div className="w-16 h-16 bg-success/20 text-success rounded-full flex items-center justify-center mx-auto">
                  <Check size={32} />
                </div>
                <h3 className="text-2xl font-bold">Quase lá!</h3>
                <p className="text-slate-400">Verifique seu e-mail para baixar o material gratuito.</p>
              </div>
            ) : (
              <form onSubmit={handleWaitlist} className="space-y-6">
                <h3 className="text-xl font-bold mb-2">Resgatar meu presente</h3>
                <div className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input 
                      type="email" 
                      required
                      placeholder="seu@email.com"
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/10 rounded-xl outline-none focus:ring-2 focus:ring-primary transition-all text-white font-medium"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-lg shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2">
                    Garantir E-book + Desconto <ArrowRight size={20} />
                  </button>
                </div>
                <p className="text-[10px] text-center text-slate-500 font-medium">Seus dados estão protegidos pela LGPD. Não enviamos spam.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="comparison" className="max-w-7xl mx-auto px-6 py-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">O fim das múltiplas ferramentas</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">Uma única plataforma para substituir Copywriter, Designer e Social Media.</p>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-border bg-white shadow-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="py-8 px-8 text-text-secondary text-xs font-bold uppercase tracking-widest">Recurso IA</th>
                <th className="py-8 px-4 text-primary text-xs font-bold uppercase tracking-widest text-center font-black">PostCraft AI</th>
                <th className="py-8 px-4 text-text-secondary text-xs font-bold uppercase tracking-widest text-center">Alternativas</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Geração de Imagem Pro (Gemini)', pc: true, legacy: false },
                { label: 'Copywriting Persuasivo', pc: true, legacy: 'Limitado' },
                { label: 'Agendamento Multicanal', pc: true, legacy: true },
                { label: 'Análise Preditiva de Engajamento', pc: true, legacy: false },
                { label: 'Workflow de Aprovação em Time', pc: true, legacy: 'Somente Planos Caros' },
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-border last:border-none">
                  <td className="py-6 px-8 font-semibold text-text-primary">{row.label}</td>
                  <td className="py-6 px-4 text-center">
                    <CheckCircle2 className="mx-auto text-success" size={24} />
                  </td>
                  <td className="py-6 px-4 text-center">
                    {row.legacy === true ? <CheckCircle2 className="mx-auto text-slate-300" size={20} /> : row.legacy === false ? <X className="mx-auto text-error opacity-30" size={20} /> : <span className="text-[10px] font-bold text-slate-400 uppercase">{row.legacy}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-20 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1 rounded-md">
                <Sparkles size={20} className="text-white" />
              </div>
              <span className="text-xl font-display font-bold">PostCraft AI</span>
            </div>
            <p className="text-text-secondary text-sm max-w-sm font-medium">
              Transformando o tempo de criação em tempo de estratégia. A ferramenta definitiva para social media moderna.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Plataforma</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li className="hover:text-primary cursor-pointer transition-colors">Magic Editor IA</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Calendário Inteligente</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Relatórios (Fase 2)</li>
              <li className="hover:text-primary cursor-pointer transition-colors">White-label</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Suporte</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li className="hover:text-primary cursor-pointer transition-colors">Blog & Dicas</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Centro de Ajuda</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Afiliados (20% Recorrente)</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Privacidade</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-8 border-t border-border">
          <p className="text-text-secondary text-[10px] font-bold uppercase tracking-widest">© 2024 PostCraft AI. Designed for Scale in Brazil.</p>
          <div className="flex gap-6">
            <Instagram size={20} className="text-text-secondary hover:text-primary transition-colors cursor-pointer" />
            <Twitter size={20} className="text-text-secondary hover:text-primary transition-colors cursor-pointer" />
            <Linkedin size={20} className="text-text-secondary hover:text-primary transition-colors cursor-pointer" />
            <Facebook size={20} className="text-text-secondary hover:text-primary transition-colors cursor-pointer" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
