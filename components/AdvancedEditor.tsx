
import React, { useState } from 'react';
import { 
  Layout, 
  Square, 
  Circle, 
  Type, 
  Image as ImageIcon, 
  Sparkles, 
  Undo2, 
  Redo2, 
  Download, 
  Layers, 
  Search, 
  Plus, 
  ChevronRight, 
  History, 
  HelpCircle, 
  Maximize, 
  Smartphone, 
  Monitor, 
  Tablet,
  Trash2,
  Copy,
  AlignCenter,
  AlignLeft,
  AlignRight,
  Move,
  Grid3X3,
  Scissors,
  Wand2,
  Minus,
  Filter,
  Star,
  Share2,
  Play,
  Zap,
  Tag,
  Eraser,
  CloudSun,
  Palette,
  RotateCcw,
  ArrowUpCircle,
  ImagePlus,
  Loader2,
  X,
  FileText,
  Video,
  Settings,
  Instagram,
  Facebook,
  Linkedin,
  Target,
  FileArchive,
  CheckCircle2,
  Activity
} from 'lucide-react';
import { OutputFormat, SocialPreset, ExportSettings } from '../types';

type PanelType = 'templates' | 'elements' | 'text' | 'media' | 'ai';

const AdvancedEditor: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activePanel, setActivePanel] = useState<PanelType>('ai');
  const [zoom, setZoom] = useState(100);
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportProcessing, setExportProcessing] = useState(false);
  
  // AI Panel States
  const [aiPrompt, setAiPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Fotorealista');
  const [isGenerating, setIsGenerating] = useState(false);

  // Export Settings
  const [exportSettings, setExportSettings] = useState<ExportSettings>({
    format: 'png',
    quality: 90,
    smartCompression: true,
    autoWebP: true,
    presetId: 'ig-feed'
  });

  const socialPresets: SocialPreset[] = [
    { id: 'ig-feed', name: 'Instagram Feed', width: 1080, height: 1080, format: 'jpg', platform: 'instagram', label: '1080x1080px' },
    { id: 'ig-story', name: 'Instagram Story', width: 1080, height: 1920, format: 'png', platform: 'instagram', label: '1080x1920px' },
    { id: 'fb-post', name: 'Facebook Post', width: 1200, height: 630, format: 'jpg', platform: 'facebook', label: '1200x630px' },
    { id: 'li-post', name: 'LinkedIn Post', width: 1200, height: 627, format: 'jpg', platform: 'linkedin', label: '1200x627px' },
    { id: 'pt-pin', name: 'Pinterest Pin', width: 1000, height: 1500, format: 'png', platform: 'pinterest', label: '1000x1500px' },
  ];

  const handleExport = () => {
    setExportProcessing(true);
    setTimeout(() => {
      setExportProcessing(false);
      setShowExportModal(false);
      alert('Arquivo exportado com sucesso com compressão inteligente!');
    }, 2500);
  };

  const panels = [
    { id: 'templates', icon: Layout, label: 'Templates' },
    { id: 'elements', icon: Square, label: 'Elements' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'media', icon: ImageIcon, label: 'Media' },
    { id: 'ai', icon: Sparkles, label: 'AI Studio' },
  ];

  const aiStyles = [
    { name: 'Fotorealista', img: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=100&h=100&fit=crop' },
    { name: 'Ilustração Vetor', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop' },
    { name: '3D Render', img: 'https://images.unsplash.com/photo-1633167606207-d840b5070fc2?w=100&h=100&fit=crop' },
    { name: 'Vintage/Retrô', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=100&h=100&fit=crop' },
    { name: 'Minimalista', img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=100&h=100&fit=crop' },
    { name: 'Abstrato', img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=100&h=100&fit=crop' },
  ];

  const editTools = [
    { id: 'bg', name: 'Remover Fundo', icon: Scissors, desc: '99% preciso' },
    { id: 'expand', name: 'Expandir Imagem', icon: Maximize, desc: 'Preenchimento IA' },
    { id: 'upscale', name: 'Melhorar Qualidade', icon: ArrowUpCircle, desc: 'Upscale para 4K' },
    { id: 'remove', name: 'Remover Objetos', icon: Eraser, desc: 'Apague elementos' },
  ];

  return (
    <div className="flex flex-col h-screen bg-slate-100 overflow-hidden fixed inset-0 z-[60]">
      {/* --- TOP BAR --- */}
      <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <Undo2 size={20} className="text-slate-600" />
          </button>
          <div className="h-6 w-px bg-slate-200 mx-1"></div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter leading-none">PostCraft AI Engine</span>
            <input 
              type="text" 
              defaultValue="Campanha Black Friday" 
              className="text-sm font-bold text-slate-800 border-none p-0 focus:ring-0 w-48 bg-transparent"
            />
          </div>
        </div>

        <div className="hidden lg:flex items-center bg-slate-100 p-1 rounded-xl gap-1">
          <button onClick={() => setDeviceMode('desktop')} className={`p-1.5 rounded-lg transition-all ${deviceMode === 'desktop' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400'}`}><Monitor size={18}/></button>
          <button onClick={() => setDeviceMode('tablet')} className={`p-1.5 rounded-lg transition-all ${deviceMode === 'tablet' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400'}`}><Tablet size={18}/></button>
          <button onClick={() => setDeviceMode('mobile')} className={`p-1.5 rounded-lg transition-all ${deviceMode === 'mobile' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400'}`}><Smartphone size={18}/></button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowExportModal(true)}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20"
          >
            <Download size={18} /> Exportar
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* SIDEBAR STRIP */}
        <aside className="w-18 bg-slate-900 flex flex-col items-center py-4 gap-2 border-r border-slate-800 shrink-0">
          {panels.map((p) => (
            <button 
              key={p.id}
              onClick={() => setActivePanel(p.id as PanelType)}
              className={`flex flex-col items-center justify-center gap-1.5 w-14 h-14 rounded-xl transition-all group relative ${
                activePanel === p.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <p.icon size={20} />
              <span className="text-[9px] font-bold uppercase tracking-widest">{p.label}</span>
            </button>
          ))}
        </aside>

        {/* LEFT PANEL */}
        <div className="w-80 bg-white border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-600" /> AI Studio
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
            <div className="space-y-3">
              <textarea 
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ex: Café em Paris estilo aquarela..."
                className="w-full h-24 p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none transition-all"
              />
              <button 
                onClick={() => setIsGenerating(true)}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2"
              >
                {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <ImagePlus size={18} />}
                Gerar Imagem
              </button>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Estilos</h4>
              <div className="grid grid-cols-2 gap-2">
                {aiStyles.map((style) => (
                  <button 
                    key={style.name}
                    onClick={() => setSelectedStyle(style.name)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selectedStyle === style.name ? 'border-indigo-600 ring-2 ring-indigo-50' : 'border-transparent'
                    }`}
                  >
                    <img src={style.img} className="w-full h-full object-cover" alt={style.name} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CANVAS */}
        <main className="flex-1 relative bg-slate-100 overflow-hidden flex items-center justify-center p-20">
           <div className="bg-white shadow-2xl relative" style={{ width: '400px', height: '500px', transform: `scale(${zoom / 100})` }}>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                 <h1 className="text-4xl font-black text-slate-900 leading-tight">BLACK FRIDAY</h1>
                 <p className="text-sm font-bold text-slate-400">Ofertas Exclusivas</p>
              </div>
           </div>
        </main>
      </div>

      {/* --- EXPORT MODAL --- */}
      {showExportModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
               <div>
                  <h2 className="text-2xl font-bold text-slate-900">Configurações de Exportação</h2>
                  <p className="text-slate-500 text-sm">Escolha o formato e a otimização ideal.</p>
               </div>
               <button onClick={() => setShowExportModal(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400"><X size={24}/></button>
            </div>

            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Left: Presets */}
               <div className="space-y-6">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Presets Sociais</h3>
                  <div className="space-y-2">
                     {socialPresets.map(p => (
                        <button 
                          key={p.id}
                          onClick={() => setExportSettings({...exportSettings, presetId: p.id, format: p.format})}
                          className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left group ${
                            exportSettings.presetId === p.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-700 border-slate-100 hover:border-indigo-300'
                          }`}
                        >
                           <div className={`p-2 rounded-lg ${exportSettings.presetId === p.id ? 'bg-white/20' : 'bg-white shadow-sm'}`}>
                              {p.platform === 'instagram' && <Instagram size={18} className={exportSettings.presetId === p.id ? 'text-white' : 'text-pink-500'} />}
                              {p.platform === 'facebook' && <Facebook size={18} className={exportSettings.presetId === p.id ? 'text-white' : 'text-blue-600'} />}
                              {p.platform === 'linkedin' && <Linkedin size={18} className={exportSettings.presetId === p.id ? 'text-white' : 'text-blue-700'} />}
                           </div>
                           <div className="flex-1">
                              <p className="font-bold text-sm leading-none">{p.name}</p>
                              <p className={`text-[10px] mt-1 ${exportSettings.presetId === p.id ? 'text-indigo-100' : 'text-slate-400'}`}>{p.label}</p>
                           </div>
                           <CheckCircle2 size={16} className={`transition-opacity ${exportSettings.presetId === p.id ? 'opacity-100' : 'opacity-0'}`} />
                        </button>
                     ))}
                  </div>
               </div>

               {/* Right: Options */}
               <div className="space-y-8">
                  <div className="space-y-4">
                     <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Formato & Qualidade</h3>
                     <div className="grid grid-cols-3 gap-2">
                        {(['png', 'jpg', 'webp', 'pdf', 'mp4', 'gif'] as OutputFormat[]).map(f => (
                           <button 
                            key={f}
                            onClick={() => setExportSettings({...exportSettings, format: f, presetId: undefined})}
                            className={`py-2 rounded-xl text-xs font-bold border transition-all uppercase ${
                              exportSettings.format === f ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'
                            }`}
                           >
                              {f}
                           </button>
                        ))}
                     </div>
                  </div>

                  <div className="space-y-4">
                     <div className="flex items-center justify-between p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                        <div className="flex items-center gap-3">
                           <Zap size={20} className="text-emerald-600" />
                           <div>
                              <p className="text-xs font-bold text-emerald-900">Compressão Inteligente</p>
                              <p className="text-[10px] text-emerald-600">Reduz tamanho sem perder qualidade.</p>
                           </div>
                        </div>
                        <div 
                          onClick={() => setExportSettings({...exportSettings, smartCompression: !exportSettings.smartCompression})}
                          className={`w-10 h-5 rounded-full relative p-1 cursor-pointer transition-colors ${exportSettings.smartCompression ? 'bg-emerald-600' : 'bg-slate-300'}`}
                        >
                           <div className={`w-3 h-3 bg-white rounded-full absolute transition-all ${exportSettings.smartCompression ? 'right-1' : 'left-1'}`} />
                        </div>
                     </div>

                     <div className="flex items-center justify-between p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                        <div className="flex items-center gap-3">
                           <Activity size={20} className="text-indigo-600" />
                           <div>
                              <p className="text-xs font-bold text-indigo-900">Auto-conversão WebP</p>
                              <p className="text-[10px] text-indigo-600">Melhor performance web.</p>
                           </div>
                        </div>
                        <div 
                          onClick={() => setExportSettings({...exportSettings, autoWebP: !exportSettings.autoWebP})}
                          className={`w-10 h-5 rounded-full relative p-1 cursor-pointer transition-colors ${exportSettings.autoWebP ? 'bg-indigo-600' : 'bg-slate-300'}`}
                        >
                           <div className={`w-3 h-3 bg-white rounded-full absolute transition-all ${exportSettings.autoWebP ? 'right-1' : 'left-1'}`} />
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="p-8 bg-slate-50 flex items-center justify-between">
               <div className="flex items-center gap-2 text-slate-500">
                  <FileText size={18} />
                  <span className="text-xs font-medium">Tamanho estimado: <strong className="text-slate-900">~145 KB</strong> (Reduzido de 1.2MB)</span>
               </div>
               <button 
                  onClick={handleExport}
                  disabled={exportProcessing}
                  className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-600/30 flex items-center gap-3 transition-all min-w-[200px] justify-center"
                >
                  {exportProcessing ? (
                    <>
                      <Loader2 size={24} className="animate-spin" /> Processando...
                    </>
                  ) : (
                    <>
                      <Download size={22} /> Exportar Agora
                    </>
                  )}
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedEditor;
