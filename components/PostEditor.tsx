
import React, { useState } from 'react';
import { SocialPost, BrandKit, MagicEditorStep, EditorSettings, PostVariation, Comment, PostVersion } from '../types';
import { generateVariation, RefinementOptions } from '../geminiService';
import { 
  Wand2, ImageIcon, Loader2, Send, Instagram, Twitter, Linkedin, Facebook, CheckCircle2,
  Calendar as CalendarIcon, Sparkles, Download, ChevronRight, ChevronLeft, Target, MessageCircle,
  Zap, Layout, Smartphone, Copy, Plus, Maximize2, Hash, Type, MousePointer2, History,
  MessageSquare, GraduationCap, Trophy, Activity, BarChart, Eye, Settings2, X, MessageSquareQuote,
  Clock, User, ArrowUpRight, Music2, Check, TrendingUp, AlertCircle, MoreVertical
} from 'lucide-react';

interface PostEditorProps {
  brandKit: BrandKit;
  onSave: (post: SocialPost) => void;
  onCancel: () => void;
  onOpenAdvanced: () => void;
}

const PostEditor: React.FC<PostEditorProps> = ({ brandKit, onSave, onCancel, onOpenAdvanced }) => {
  const [step, setStep] = useState<MagicEditorStep>(1);
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [isSimulatingAB, setIsSimulatingAB] = useState(false);
  const [showCollab, setShowCollab] = useState(false);
  const [collabTab, setCollabTab] = useState<'comments' | 'versions'>('comments');
  const [settings, setSettings] = useState<EditorSettings>({
    platform: 'instagram',
    goal: 'Engagement',
    tone: brandKit.tone,
    style: brandKit.style
  });
  const [variations, setVariations] = useState<PostVariation[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scheduledDate, setScheduledDate] = useState(new Date().toISOString().split('T')[0]);

  // Mock collab data
  const [comments, setComments] = useState<Comment[]>([
    { id: '1', userId: 'u2', userName: 'Sarah Admin', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', text: 'Podemos testar um tom mais urgente aqui?', timestamp: 'Há 5 min' }
  ]);
  const [versions, setVersions] = useState<PostVersion[]>([
    { id: 'v1', caption: 'Initial version', timestamp: 'Há 10 min', userId: 'u1', userName: 'Alex Rivera', label: 'Draft 1' }
  ]);

  const handleStartGeneration = async () => {
    setIsGenerating(true);
    setStep(3);
    try {
      // Emulando a geração de 3 ângulos diferentes para o MVP
      const results = await Promise.all([
        generateVariation(topic, { ...settings, goal: 'Sales' }, brandKit),
        generateVariation(topic, { ...settings, goal: 'Engagement' }, brandKit),
        generateVariation(topic, { ...settings, goal: 'Awareness' }, brandKit)
      ]);
      setVariations(results);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefinement = async (options: RefinementOptions) => {
    setIsRefining(true);
    try {
      const refined = await generateVariation(topic, settings, brandKit, options);
      const updated = [...variations];
      updated[selectedIndex] = {
        ...refined,
        imageUrl: variations[selectedIndex].imageUrl
      };
      setVariations(updated);
      
      setVersions([{
        id: `v${Date.now()}`,
        caption: refined.caption,
        imageUrl: variations[selectedIndex].imageUrl,
        timestamp: 'Agora',
        userId: 'u1',
        userName: 'Alex Rivera',
        label: `Refined: ${options.style || 'Custom'}`
      }, ...versions]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsRefining(false);
    }
  };

  const handleFinalize = () => {
    const selected = variations[selectedIndex];
    onSave({
      id: Math.random().toString(36).substr(2, 9),
      caption: selected.caption,
      hashtags: selected.hashtags,
      imageUrl: selected.imageUrl,
      platform: settings.platform,
      scheduledDate,
      status: 'scheduled',
      approvalStatus: 'pending',
      aiPrompt: topic,
      variationIndex: selectedIndex,
      qualityScore: selected.qualityScore,
      predictedEngagement: selected.predictedEngagement,
      comments: comments,
      versions: versions,
      createdBy: 'u1',
      lastEditedBy: 'u1'
    });
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-between mb-12 max-w-xl mx-auto">
      {[1, 2, 3, 4].map((s) => (
        <div key={s} className="flex items-center group">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
            step === s ? 'bg-primary text-white ring-4 ring-primary/10' : 
            step > s ? 'bg-success text-white' : 'bg-slate-200 text-slate-500'
          }`}>
            {step > s ? <Check size={20} /> : s}
          </div>
          {s < 4 && (
            <div className={`w-12 h-1 mx-2 rounded-full ${step > s ? 'bg-success' : 'bg-slate-200'}`} />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto py-4 px-4">
      {renderStepIndicator()}

      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4 space-y-8 max-w-2xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-display font-bold text-text-primary mb-2">Sobre o que vamos postar?</h2>
            <p className="text-text-secondary font-medium">A IA irá analisar o seu tópico e sugerir os melhores ângulos.</p>
          </div>
          <div className="bg-white p-8 rounded-[2rem] border border-border shadow-xl shadow-primary/5">
            <textarea 
              className="w-full text-xl font-medium text-text-primary placeholder:text-slate-300 border-none focus:ring-0 resize-none min-h-[150px]"
              placeholder="Ex: Lançamento da nova coleção de inverno com 20% de desconto para os primeiros 50 clientes..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
          <button 
            disabled={!topic}
            onClick={() => setStep(2)}
            className="w-full py-5 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all disabled:opacity-50 text-lg shadow-xl shadow-primary/20"
          >
            Escolher Canais <ChevronRight size={24} />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in fade-in slide-in-from-right-4 space-y-8 max-w-3xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-display font-bold text-text-primary mb-2">Estratégia de Distribuição</h2>
            <p className="text-text-secondary">Onde e como queremos atingir o público?</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-border shadow-sm">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Plataformas</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'instagram', icon: Instagram, color: 'text-pink-600' },
                  { id: 'tiktok', icon: Music2, color: 'text-black' },
                  { id: 'linkedin', icon: Linkedin, color: 'text-blue-700' },
                  { id: 'facebook', icon: Facebook, color: 'text-blue-600' }
                ].map(p => (
                  <button 
                    key={p.id}
                    onClick={() => setSettings({...settings, platform: p.id as any})}
                    className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
                      settings.platform === p.id ? 'bg-primary text-white border-primary shadow-lg shadow-primary/10' : 'bg-slate-50 text-slate-600 border-slate-100'
                    }`}
                  >
                    <p.icon size={18} className={settings.platform === p.id ? 'text-white' : p.color} />
                    <span className="font-bold text-sm capitalize">{p.id}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-border shadow-sm">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Foco da Campanha</label>
              <div className="grid grid-cols-2 gap-3">
                {['Sales', 'Engagement', 'Awareness', 'Traffic'].map(g => (
                  <button 
                    key={g}
                    onClick={() => setSettings({...settings, goal: g as any})}
                    className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
                      settings.goal === g ? 'bg-primary text-white border-primary' : 'bg-slate-50 text-slate-600 border-slate-100'
                    }`}
                  >
                    <span className="font-bold text-sm">{g}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button 
            onClick={handleStartGeneration}
            className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 text-lg hover:bg-slate-800 transition-all"
          >
            Gerar Variações A/B <Sparkles size={24} className="text-secondary" />
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="animate-in fade-in slide-in-from-right-4 space-y-8">
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6">
              <div className="relative">
                <Loader2 size={80} className="text-primary animate-spin" />
                <Sparkles size={24} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-secondary" />
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-text-primary">Analisando Criativos...</h3>
                <p className="text-text-secondary font-medium">Calculando Quality Score e Previsão de Engajamento.</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-3xl font-display font-bold text-text-primary mb-2">Social Testing Lab</h2>
                  <p className="text-text-secondary">Escolha a versão com melhor performance prevista pela IA.</p>
                </div>
                <button 
                  onClick={() => setIsSimulatingAB(!isSimulatingAB)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-lg ${
                    isSimulatingAB ? 'bg-primary text-white ring-4 ring-primary/10' : 'bg-white text-text-primary border border-border'
                  }`}
                >
                  <Activity size={20} />
                  {isSimulatingAB ? 'Simulando Teste...' : 'Simular Teste A/B'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {variations.map((v, idx) => {
                  const isWinner = isSimulatingAB && idx === variations.reduce((max, cur, i) => cur.qualityScore > variations[max].qualityScore ? i : max, 0);
                  return (
                    <div 
                      key={idx}
                      onClick={() => setSelectedIndex(idx)}
                      className={`cursor-pointer group relative bg-white rounded-[2.5rem] border-2 transition-all p-5 hover:shadow-2xl ${
                        selectedIndex === idx ? 'border-primary ring-4 ring-primary/5 shadow-xl' : 'border-border'
                      } ${isWinner ? 'scale-105 border-success ring-success/10' : ''}`}
                    >
                      {isWinner && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-success text-white px-4 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-1 z-10 shadow-lg">
                          <Trophy size={12} /> Alta Performance
                        </div>
                      )}
                      
                      <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-slate-100 relative shadow-inner">
                        {v.imageUrl && <img src={v.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />}
                        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-sm border border-white/50">
                           <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                           <span className="text-xs font-black text-text-primary">{v.qualityScore}/10</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-black uppercase bg-primary/5 text-primary px-2.5 py-1 rounded-lg border border-primary/10 tracking-widest">{v.angle}</span>
                        </div>
                        <p className="text-sm text-text-secondary line-clamp-3 leading-relaxed font-medium">{v.caption}</p>
                        <div className="pt-4 border-t border-border flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-success">
                             <TrendingUp size={14} />
                             <span className="text-xs font-bold">{v.predictedEngagement}</span>
                          </div>
                          <ChevronRight size={18} className="text-slate-300 group-hover:text-primary transition-all group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-4 pt-10">
                <button onClick={() => setStep(2)} className="flex-1 py-4 text-text-secondary font-bold hover:text-text-primary transition-all flex items-center justify-center gap-2">
                   <ChevronLeft size={20} /> Voltar
                </button>
                <button 
                  onClick={() => setStep(4)}
                  className="flex-[2] py-4 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all text-lg shadow-2xl shadow-primary/20"
                >
                  Confirmar Escolha <ChevronRight size={20} />
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {step === 4 && (
        <div className="animate-in fade-in slide-in-from-right-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          <div className={`${showCollab ? 'lg:col-span-6' : 'lg:col-span-7'} space-y-8 transition-all duration-500`}>
            <div className="bg-white p-8 rounded-[2.5rem] border border-border shadow-xl relative">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-display font-bold text-text-primary flex items-center gap-3">
                  <Settings2 size={24} className="text-primary" /> Refinar Postagem
                </h3>
                <button 
                  onClick={() => setShowCollab(!showCollab)}
                  className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 font-bold text-xs ${showCollab ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-50 text-text-secondary border border-border hover:bg-slate-100'}`}
                >
                  <MessageSquareQuote size={18} />
                  {showCollab ? 'Fechar Chat' : 'Colaborar'}
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Conteúdo da Legenda</label>
                  <textarea 
                    rows={6}
                    className="w-full p-6 rounded-2xl bg-slate-50 border border-border focus:ring-2 focus:ring-primary outline-none text-text-primary leading-relaxed font-medium transition-all"
                    value={variations[selectedIndex]?.caption}
                    onChange={(e) => {
                      const updated = [...variations];
                      updated[selectedIndex].caption = e.target.value;
                      setVariations(updated);
                    }}
                  />
                </div>
                
                <div className="flex flex-wrap gap-2">
                    {['persuasive', 'educational', 'conversational', 'storytelling', 'direct'].map((s) => (
                      <button 
                        key={s}
                        onClick={() => handleRefinement({ style: s as any })}
                        className="px-4 py-2 bg-white hover:bg-primary/5 border border-border rounded-xl text-xs font-bold text-text-secondary hover:text-primary transition-all capitalize"
                      >
                        {s}
                      </button>
                    ))}
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10">
              <div>
                <h3 className="text-xl font-display font-bold flex items-center gap-3">
                  <CalendarIcon size={24} className="text-secondary" /> Finalizar Agendamento
                </h3>
                <p className="text-slate-400 text-sm mt-2 font-medium">A IA recomenda publicar em <span className="text-success font-bold">18/05 às 15:30</span> para máximo alcance.</p>
              </div>
              <button onClick={handleFinalize} className="w-full md:w-auto py-5 px-12 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold shadow-2xl shadow-primary/40 transition-all flex items-center justify-center gap-3 text-lg">
                Agendar Agora <ChevronRight size={20} />
              </button>
            </div>
            
            <div className="p-6 bg-warning/5 border border-warning/20 rounded-2xl">
               <h4 className="text-warning font-bold text-sm flex items-center gap-2 mb-2">
                 <AlertCircle size={18} /> Checklist de Publicação Manual (Fase 1)
               </h4>
               <ul className="space-y-2 text-xs text-text-secondary font-medium">
                 <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> Clique em "Agendar" para salvar na biblioteca.</li>
                 <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> No dia agendado, copie a legenda gerada pela IA.</li>
                 <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-success" /> Baixe a imagem e publique diretamente no app nativo.</li>
               </ul>
            </div>
          </div>

          <div className={`${showCollab ? 'lg:col-span-3' : 'lg:col-span-5'} space-y-8 sticky top-4 transition-all duration-500`}>
            {showCollab ? (
               <div className="bg-white border border-border rounded-[2.5rem] shadow-xl flex flex-col h-[600px] overflow-hidden">
                  <div className="p-4 border-b border-border flex bg-slate-50/50">
                    <button 
                      onClick={() => setCollabTab('comments')}
                      className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${collabTab === 'comments' ? 'bg-white text-primary shadow-sm' : 'text-slate-400'}`}
                    >
                      Chat
                    </button>
                    <button 
                      onClick={() => setCollabTab('versions')}
                      className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${collabTab === 'versions' ? 'bg-white text-primary shadow-sm' : 'text-slate-400'}`}
                    >
                      Versões
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {collabTab === 'comments' ? (
                      comments.map(c => (
                        <div key={c.id} className="bg-slate-50 p-4 rounded-2xl border border-border-light space-y-2">
                          <div className="flex items-center gap-2">
                            <img src={c.userAvatar} className="w-6 h-6 rounded-full border border-border" alt="" />
                            <span className="text-[10px] font-bold text-text-primary">{c.userName}</span>
                            <span className="text-[9px] text-text-secondary ml-auto">{c.timestamp}</span>
                          </div>
                          <p className="text-xs text-text-secondary leading-relaxed">{c.text}</p>
                        </div>
                      ))
                    ) : (
                      versions.map(v => (
                        <div key={v.id} className="p-4 bg-white border border-border rounded-2xl hover:bg-slate-50 cursor-pointer transition-all group">
                           <div className="flex items-center justify-between mb-2">
                             <span className="text-[10px] font-black text-primary uppercase">{v.label}</span>
                             <span className="text-[9px] text-slate-400">{v.timestamp}</span>
                           </div>
                           <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">{v.caption}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="p-4 border-t border-border bg-slate-50">
                     <div className="relative">
                       <input type="text" placeholder="Sugerir mudança..." className="w-full pl-4 pr-10 py-3 bg-white border border-border rounded-xl text-xs outline-none focus:ring-2 focus:ring-primary" />
                       <Send size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-primary cursor-pointer" />
                     </div>
                  </div>
               </div>
            ) : (
              <div className="space-y-8">
                 <div className="bg-white p-8 rounded-[2rem] border border-border shadow-sm">
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                     <Sparkles size={16} className="text-primary" /> Brand Safety & Consistency
                   </h4>
                   <div className="space-y-5">
                      <div className="flex gap-4 items-start">
                        <div className="p-2 bg-success/10 text-success rounded-xl shrink-0"><CheckCircle2 size={16}/></div>
                        <div>
                          <p className="text-xs font-bold text-text-primary">Alinhamento Visual</p>
                          <p className="text-[11px] text-text-secondary leading-tight mt-0.5">As cores e o estilo estão 95% alinhados com o Brand Kit.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="p-2 bg-primary/10 text-primary rounded-xl shrink-0"><Clock size={16}/></div>
                        <div>
                          <p className="text-xs font-bold text-text-primary">Timing de Postagem</p>
                          <p className="text-[11px] text-text-secondary leading-tight mt-0.5">O post será salvo na biblioteca para publicação manual.</p>
                        </div>
                      </div>
                   </div>
                 </div>

                 <div className="relative w-full max-w-[340px] mx-auto border-[12px] border-slate-900 rounded-[3rem] overflow-hidden bg-white shadow-2xl">
                  <div className="p-4 border-b border-border flex items-center justify-between pt-8 shrink-0">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs" style={{ backgroundColor: brandKit.primaryColor }}>
                        {brandKit.name[0]}
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-text-primary block leading-none">{brandKit.name}</span>
                        <span className="text-[9px] text-slate-400 font-medium">Patrocinado</span>
                      </div>
                    </div>
                    <MoreVertical size={16} className="text-slate-300" />
                  </div>
                  <div className="aspect-square bg-slate-100 relative group overflow-hidden">
                    {variations[selectedIndex]?.imageUrl && (
                      <img src={variations[selectedIndex].imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Preview" />
                    )}
                    <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-all backdrop-blur-[2px]">
                       <button 
                        onClick={onOpenAdvanced}
                        className="px-6 py-2.5 bg-white text-primary rounded-xl text-xs font-bold uppercase tracking-widest shadow-2xl flex items-center gap-2 hover:scale-105 transition-all"
                       >
                         <Maximize2 size={14} /> Estúdio IA
                       </button>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-4 mb-3">
                       <Instagram size={20} className="text-slate-400" />
                       <MessageCircle size={20} className="text-slate-400" />
                       <Send size={20} className="text-slate-400" />
                    </div>
                    <p className="text-[11px] text-text-secondary leading-relaxed line-clamp-4">
                      <span className="font-bold text-text-primary mr-2">@{brandKit.name.toLowerCase().replace(' ', '')}</span>
                      {variations[selectedIndex]?.caption}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostEditor;
