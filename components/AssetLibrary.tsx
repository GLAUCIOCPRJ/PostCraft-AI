
import React, { useState } from 'react';
import { Asset, AssetType, Project } from '../types';
import { 
  Search, 
  Plus, 
  Folder, 
  Grid, 
  List, 
  Filter, 
  MoreVertical, 
  Image as ImageIcon, 
  Video, 
  FileText, 
  Layout, 
  Calendar,
  Tag as TagIcon,
  ChevronDown,
  Download,
  Trash2,
  Share2,
  Info,
  Maximize2,
  Sparkles,
  Palette,
  CheckSquare,
  Square,
  FileArchive,
  Zap,
  Loader2,
  X
} from 'lucide-react';

const AssetLibrary: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<AssetType | 'all'>('all');
  const [selectedProject, setSelectedProject] = useState<string | 'all'>('all');
  
  // Batch Selection States
  const [selectedAssetIds, setSelectedAssetIds] = useState<string[]>([]);
  const [isBatchProcessing, setIsBatchProcessing] = useState(false);

  const projects: Project[] = [
    { id: 'p1', name: 'Campanha Natal 2024', description: 'Ativos festivos para dezembro', assetCount: 12 },
    { id: 'p2', name: 'Lançamento App V2', description: 'Screenshots e mockups', assetCount: 8 },
    { id: 'p3', name: 'Social Media Mensal', description: 'Posts recorrentes', assetCount: 45 },
  ];

  const assets: Asset[] = [
    { 
      id: 'a1', 
      name: 'Banner Promocional Natal', 
      url: 'https://picsum.photos/seed/natal1/400/400', 
      type: 'image', 
      mimeType: 'image/png', 
      size: 204800, 
      dimensions: { width: 1080, height: 1080 },
      dominantColor: '#e11d48',
      tags: ['natal', 'promoção', 'vermelho'],
      projectId: 'p1',
      createdAt: '2024-11-20',
      ocrText: 'Oferta Especial de Natal 50% OFF'
    },
    { 
      id: 'a2', 
      name: 'Video Tutorial Teaser', 
      url: 'https://picsum.photos/seed/video1/400/400', 
      type: 'video', 
      mimeType: 'video/mp4', 
      size: 5242880, 
      tags: ['tutorial', 'app', 'dark-mode'],
      projectId: 'p2',
      createdAt: '2024-11-22'
    },
    { 
      id: 'a3', 
      name: 'Template Quote Minimalist', 
      url: 'https://picsum.photos/seed/quote1/400/400', 
      type: 'template', 
      mimeType: 'application/json', 
      size: 10240, 
      tags: ['quote', 'minimalist', 'white'],
      projectId: 'p3',
      createdAt: '2024-11-23'
    },
    { 
      id: 'a4', 
      name: 'Logo PostCraft Horizontal', 
      url: 'https://api.dicebear.com/7.x/initials/svg?seed=PC', 
      type: 'logo', 
      mimeType: 'image/svg+xml', 
      size: 5120, 
      dominantColor: '#6366f1',
      tags: ['branding', 'oficial'],
      createdAt: '2024-10-01'
    },
  ];

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         (asset.ocrText?.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         asset.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = selectedType === 'all' || asset.type === selectedType;
    const matchesProject = selectedProject === 'all' || asset.projectId === selectedProject;
    return matchesSearch && matchesType && matchesProject;
  });

  const toggleSelectAsset = (id: string) => {
    setSelectedAssetIds(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const handleBatchExport = () => {
    setIsBatchProcessing(true);
    setTimeout(() => {
      setIsBatchProcessing(false);
      setSelectedAssetIds([]);
      alert(`${selectedAssetIds.length} ativos compactados e exportados como batch-craft.zip`);
    }, 3000);
  };

  const getAssetIcon = (type: AssetType) => {
    switch (type) {
      case 'image': return <ImageIcon size={18} className="text-blue-500" />;
      case 'video': return <Video size={18} className="text-pink-500" />;
      case 'template': return <Layout size={18} className="text-amber-500" />;
      case 'logo': return <Palette size={18} className="text-indigo-500" />;
      default: return <FileText size={18} className="text-slate-500" />;
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  };

  return (
    <div className="flex flex-col h-full space-y-6 pb-24 relative">
      {/* Header & Main Search */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Busca avançada: nome, tags ou cor..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-slate-800"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20">
            <Plus size={20} /> Upload
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Sidebar */}
        <aside className="w-full lg:w-64 space-y-6 shrink-0">
          <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
              <Folder size={14} className="text-indigo-500" /> Projetos
            </h3>
            <div className="space-y-2">
              <button 
                onClick={() => setSelectedProject('all')}
                className={`w-full text-left px-4 py-2 rounded-xl text-sm font-bold transition-all ${selectedProject === 'all' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                Todos os Ativos
              </button>
              {projects.map(p => (
                <button 
                  key={p.id}
                  onClick={() => setSelectedProject(p.id)}
                  className={`w-full text-left px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center justify-between ${selectedProject === p.id ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <span className="truncate">{p.name}</span>
                </button>
              ))}
            </div>
          </section>
        </aside>

        {/* Right Content */}
        <div className="flex-1 w-full space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-500">
              Mostrando <span className="text-slate-900">{filteredAssets.length} ativos</span>
            </p>
            <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}><Grid size={18} /></button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}><List size={18} /></button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredAssets.map(asset => {
              const isSelected = selectedAssetIds.includes(asset.id);
              return (
                <div 
                  key={asset.id} 
                  onClick={() => toggleSelectAsset(asset.id)}
                  className={`group bg-white rounded-[2rem] border-2 overflow-hidden shadow-sm transition-all relative cursor-pointer ${
                    isSelected ? 'border-indigo-600 ring-4 ring-indigo-50 shadow-xl' : 'border-slate-100 hover:border-indigo-300'
                  }`}
                >
                  <div className="aspect-video relative overflow-hidden bg-slate-50">
                    <img src={asset.url} className="w-full h-full object-cover" alt={asset.name} />
                    <div className="absolute top-3 left-3 flex gap-2">
                       <div className="bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-sm">
                          {getAssetIcon(asset.type)}
                       </div>
                       <div className={`p-2 rounded-xl shadow-sm transition-all ${isSelected ? 'bg-indigo-600 text-white' : 'bg-white/90 backdrop-blur-sm text-slate-300'}`}>
                          {isSelected ? <CheckSquare size={18} /> : <Square size={18} />}
                       </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <h4 className="font-bold text-slate-900 truncate">{asset.name}</h4>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50 text-[10px] font-bold text-slate-400">
                      <span>{formatSize(asset.size)}</span>
                      <span className="bg-slate-50 px-2 py-0.5 rounded uppercase">{asset.mimeType.split('/')[1]}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* --- FLOATING BATCH ACTIONS BAR --- */}
      {selectedAssetIds.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] animate-in slide-in-from-bottom-12 duration-500">
          <div className="bg-slate-900 text-white px-8 py-5 rounded-[2.5rem] shadow-2xl flex items-center gap-8 border border-white/10 ring-8 ring-indigo-600/10">
            <div className="flex flex-col">
               <div className="flex items-center gap-2">
                  <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-lg font-black text-sm">{selectedAssetIds.length}</span>
                  <p className="font-bold text-sm">Itens selecionados</p>
               </div>
               <p className="text-[10px] text-slate-400 font-medium">Processamento em lote disponível</p>
            </div>
            
            <div className="h-8 w-px bg-white/10"></div>

            <div className="flex items-center gap-3">
               <button 
                onClick={handleBatchExport}
                disabled={isBatchProcessing}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg min-w-[180px] justify-center"
               >
                 {isBatchProcessing ? (
                   <>
                     <Loader2 size={18} className="animate-spin" /> Compactando...
                   </>
                 ) : (
                   <>
                     <FileArchive size={18} /> Exportar ZIP (Batch)
                   </>
                 )}
               </button>
               
               <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-lg">
                  <Zap size={18} /> Smart Compress
               </button>

               <button 
                onClick={() => setSelectedAssetIds([])}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-slate-400 hover:text-white"
               >
                  <X size={20} />
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssetLibrary;
