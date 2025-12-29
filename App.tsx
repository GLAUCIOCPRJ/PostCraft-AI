
import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import PostEditor from './components/PostEditor';
import CalendarView from './components/CalendarView';
import Analytics from './components/Analytics';
import Pricing from './components/Pricing';
import Sidebar from './components/Sidebar';
import BrandKitView from './components/BrandKit';
import AssetLibrary from './components/AssetLibrary';
import TechStack from './components/TechStack';
import Onboarding from './components/Onboarding';
import AdvancedEditor from './components/AdvancedEditor';
import TeamSettings from './components/TeamSettings';
import { AppView, SocialPost, UserProfile, BrandKit, UserRole } from './types';
import { Layout, Menu, X, Bell, User } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('landing');
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [brandKit, setBrandKit] = useState<BrandKit>({
    name: 'PostCraft AI',
    description: 'SaaS platform for social media management.',
    tone: 'Professional',
    primaryColor: '#6366f1',
    style: 'minimalist',
    logos: [
      { id: '1', url: 'https://api.dicebear.com/7.x/initials/svg?seed=PC', format: 'svg', type: 'main' }
    ],
    fonts: [
      { family: 'Inter', provider: 'google', usage: 'heading' },
      { family: 'Inter', provider: 'google', usage: 'body' }
    ]
  });

  const handleLoginTrigger = () => {
    setView('onboarding');
  };

  const handleOnboardingComplete = (data: Partial<UserProfile & { brand: BrandKit }>) => {
    setUser({
      id: 'u1',
      name: data.name || 'Alex Rivera',
      email: data.email || 'alex@postcraft.ai',
      role: 'owner',
      plan: 'pro',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name || 'Alex'}`,
      isOnboarded: true,
      industry: data.industry,
      goals: data.goals
    });
    if (data.brand) {
      setBrandKit(prev => ({ ...prev, ...data.brand }));
    }
    setView('dashboard');
  };

  const handleCreatePost = (newPost: SocialPost) => {
    const postWithMeta: SocialPost = {
      ...newPost,
      createdBy: user?.id || 'system',
      lastEditedBy: user?.id || 'system',
      approvalStatus: user?.role === 'owner' || user?.role === 'admin' ? 'approved' : 'pending',
      comments: [],
      versions: [{
        id: 'v1',
        caption: newPost.caption,
        imageUrl: newPost.imageUrl,
        timestamp: new Date().toISOString(),
        userId: user?.id || 'u1',
        userName: user?.name || 'Alex',
        label: 'Initial Draft'
      }]
    };
    setPosts(prev => [postWithMeta, ...prev]);
    setView('dashboard');
  };

  const renderView = () => {
    if (!user && view !== 'landing' && view !== 'onboarding') {
      return <LandingPage onStart={handleLoginTrigger} />;
    }

    switch (view) {
      case 'landing':
        return <LandingPage onStart={handleLoginTrigger} />;
      case 'onboarding':
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case 'dashboard':
        return <Dashboard posts={posts} onNavigate={setView} />;
      case 'editor':
        return <PostEditor 
          brandKit={brandKit} 
          onSave={handleCreatePost} 
          onCancel={() => setView('dashboard')} 
          onOpenAdvanced={() => setIsAdvancedOpen(true)}
        />;
      case 'calendar':
        return <CalendarView posts={posts} />;
      case 'analytics':
        return <Analytics />;
      case 'brand-kit':
        return <BrandKitView brand={brandKit} onSave={setBrandKit} />;
      case 'assets':
        return <AssetLibrary />;
      case 'tech-stack':
        return <TechStack />;
      case 'team':
        return <TeamSettings userRole={user?.role || 'viewer'} />;
      case 'pricing':
        return <Pricing currentPlan={user?.plan || 'free'} onUpgrade={() => {}} />;
      default:
        return <Dashboard posts={posts} onNavigate={setView} />;
    }
  };

  if (view === 'landing') {
    return <LandingPage onStart={handleLoginTrigger} />;
  }

  if (view === 'onboarding') {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar 
        currentView={view} 
        setView={setView} 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} 
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-semibold capitalize text-slate-800">
              {view.replace('-', ' ')}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 leading-tight">{user?.name}</p>
                <div className="flex items-center gap-1 justify-end">
                   <span className="text-[10px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded font-black uppercase tracking-widest">{user?.role}</span>
                </div>
              </div>
              <img src={user?.avatar} alt="User" className="w-9 h-9 rounded-full border border-slate-200 shadow-sm" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-grid scrollbar-hide">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>
      </div>

      {view === 'editor' && isAdvancedOpen && <AdvancedEditor onBack={() => setIsAdvancedOpen(false)} />}
    </div>
  );
};

export default App;
