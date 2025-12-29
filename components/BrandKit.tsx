
import React, { useState } from 'react';
import { BrandKit as BrandKitType, BrandLogo, BrandFont } from '../types';
import { 
  Save, 
  Palette, 
  Type as TypeIcon, 
  Info, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  BarChart3, 
  Image as ImageIcon, 
  Plus,
  Trash2,
  Settings2,
  FileText,
  Smartphone,
  Layout,
  Globe
} from 'lucide-react';

interface BrandKitProps {
  brand: BrandKitType;
  onSave: (brand: BrandKitType) => void;
}

const BrandKit: React.FC<BrandKitProps> = ({ brand, onSave }) => {
  const [formData, setFormData] = useState<BrandKitType>({
    ...brand,
    brandConsistencyScore: brand.brandConsistencyScore || 84
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    alert("Identidade da Marca atualizada! IA agora aprendeu suas novas diretrizes.");
  };

  const addLogo = () => {
    const newLogo: BrandLogo = {
      id: Math.random().toString(36).substr(2, 9),
      url: 'https://api.dicebear.com/7.x/initials/svg?seed=' + Math.random(),
      format: 'svg',
      type: 'main'
    };
    setFormData({ ...formData, logos: [...formData.logos, newLogo] });
  };

  const removeLogo = (id: string) => {
    setFormData({ ...formData, logos: formData.logos.filter(l => l.id !== id) });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Brand AI Intelligence</h2>
          <p className="text-slate-500">Centralize todos os ativos oficiais da sua marca em um só lugar.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="relative w-12 h-12">
                 <svg className="w-full h-full transform -rotate-90">
                    <circle cx="24" cy="24" r="20" fill="transparent" stroke="#f1f5f9" strokeWidth="4" />
                    <circle cx="24" cy="24" r="20" fill="transparent" stroke="#6366f1" strokeWidth="4" strokeDasharray={126} strokeDashoffset={126 - (126 * (formData.brandConsistencyScore || 0)) / 100} />
                 </svg>
                 <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-indigo-600">{formData.brandConsistencyScore}%</span>
              </div>
              <div>
                 <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Saúde da Marca</p>
                 <p className="text-xs font-bold text-slate-800">Excelente Consistência</p>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form Sections */}
        <div className="lg:col-span-8 space-y-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Logos Section */}
            <section className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="flex items-center gap-2 font-bold text-slate-800">
                  <ImageIcon className="text-indigo-500" size={20} />
                  Logos da Marca
                </h3>
                <button type="button" onClick={addLogo} className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                  <Plus size={14} /> Adicionar Formato
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {formData.logos.map((logo) => (
                  <div key={logo.id} className="group relative bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all hover:border-indigo-200">
                    <div className="w-16 h-16 bg-white rounded-xl shadow-sm border border-slate-50 flex items-center justify-center p-2">
                       <img src={logo.url} alt="Logo" className="max-w-full max-h-full object-contain" />
                    </div>
                    <div className="text-center">
                       <p className="text-[10px] font-black text-slate-800 uppercase tracking-widest">{logo.type}</p>
                       <p className="text-[9px] text-slate-400 font-bold uppercase">{logo.format.toUpperCase()}</p>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => removeLogo(logo.id)}
                      className="absolute top-2 right-2 p-1.5 bg-white text-rose-500 rounded-lg shadow-sm opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-50"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Colors Section */}
            <section className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-6">
                <Palette className="text-indigo-500" size={20} />
                Paleta de Cores Oficial
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Primária</label>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-2xl">
                    <input type="color" className="w-10 h-10 rounded-lg cursor-pointer p-0 border-none" value={formData.primaryColor} onChange={e => setFormData({...formData, primaryColor: e.target.value})} />
                    <span className="text-xs font-mono font-bold text-slate-800">{formData.primaryColor}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secundária</label>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-2xl">
                    <input type="color" className="w-10 h-10 rounded-lg cursor-pointer p-0 border-none" value={formData.secondaryColor || '#ffffff'} onChange={e => setFormData({...formData, secondaryColor: e.target.value})} />
                    <span className="text-xs font-mono font-bold text-slate-800">{formData.secondaryColor || '#FFFFFF'}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Acento</label>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-2xl">
                    <input type="color" className="w-10 h-10 rounded-lg cursor-pointer p-0 border-none" value={formData.accentColor || '#000000'} onChange={e => setFormData({...formData, accentColor: e.target.value})} />
                    <span className="text-xs font-mono font-bold text-slate-800">{formData.accentColor || '#000000'}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Typography Section */}
            <section className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-6">
                <TypeIcon className="text-indigo-500" size={20} />
                Tipografia Aprovada
              </h3>
              <div className="space-y-4">
                {formData.fonts.map((font, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-serif text-lg text-slate-400">Aa</div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{font.family}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{font.provider}</p>
                      </div>
                    </div>
                    <div className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-black uppercase tracking-widest text-indigo-600">
                      {font.usage}
                    </div>
                  </div>
                ))}
                <button type="button" className="w-full py-3 bg-white border-2 border-dashed border-slate-200 rounded-2xl text-xs font-bold text-slate-400 hover:border-indigo-300 hover:text-indigo-600 transition-all">
                  + Importar da Google Fonts
                </button>
              </div>
            </section>

            {/* Style Guide Section */}
            <section className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-slate-800 mb-6">
                <FileText className="text-indigo-500" size={20} />
                Guia de Estilo (Manual da Marca)
              </h3>
              <textarea 
                rows={6}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm text-slate-700 leading-relaxed outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                placeholder="Descreva as regras de uso: tons proibidos, margens de logo, tipos de fotos permitidas..."
                value={formData.styleGuide}
                onChange={e => setFormData({...formData, styleGuide: e.target.value})}
              />
            </section>

            <button type="submit" className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2rem] font-black text-lg transition-all shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-3">
               <Save size={24} /> ATUALIZAR IDENTITY AI
            </button>
          </form>
        </div>

        {/* Right Column: AI Insights & Quick Actions */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full"></div>
             <h3 className="text-lg font-bold mb-6 flex items-center gap-2 relative z-10">
               <Sparkles size={20} className="text-indigo-400" /> IA Brand Insights
             </h3>
             <div className="space-y-4 relative z-10">
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                   <div className="flex items-center gap-2 mb-2">
                     <AlertCircle size={16} className="text-amber-400" />
                     <p className="text-[10px] font-black uppercase text-indigo-300 tracking-widest">Alerta de Contraste</p>
                   </div>
                   <p className="text-xs text-slate-300 leading-relaxed">"Sua cor de acento (#000000) tem baixo contraste com fundos escuros. Considere adicionar uma variação clara para modo noturno."</p>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                   <div className="flex items-center gap-2 mb-2">
                     <CheckCircle2 size={16} className="text-emerald-400" />
                     <p className="text-[10px] font-black uppercase text-indigo-300 tracking-widest">Dica de Tipografia</p>
                   </div>
                   <p className="text-xs text-slate-300 leading-relaxed">"Sua fonte secundária é ideal para legibilidade em dispositivos mobile. Continue usando-a em legendas longas."</p>
                </div>
             </div>
           </div>

           <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
             <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2"><Layout size={18} className="text-indigo-500" /> Templates Padrão</h3>
             <div className="grid grid-cols-2 gap-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="aspect-square bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden relative group cursor-pointer">
                    <img src={`https://picsum.photos/seed/temp${i}/200/200`} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all" alt="" />
                    <div className="absolute inset-0 bg-indigo-600/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                      <Plus size={20} className="text-white" />
                    </div>
                  </div>
                ))}
             </div>
             <button className="w-full mt-4 py-3 text-xs font-bold text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                Criar Novo Template Oficial
             </button>
           </div>

           <div className="bg-indigo-50 p-6 rounded-[2.5rem] border border-indigo-100">
              <h4 className="font-bold text-indigo-800 text-sm mb-2 flex items-center gap-2">
                <ShieldCheck size={18} /> Consistência Automatizada
              </h4>
              <p className="text-xs text-indigo-700 leading-relaxed">
                Nossa IA verificará cada novo post contra estas diretrizes. Se houver desvio de cor ou tom, você será alertado imediatamente.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BrandKit;
