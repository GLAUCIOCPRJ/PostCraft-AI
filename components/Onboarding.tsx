
import React, { useState } from 'react';
import { 
  Sparkles, 
  Mail, 
  Github, 
  Chrome, 
  ArrowRight, 
  CheckCircle2, 
  Target, 
  Briefcase, 
  GraduationCap, 
  Palette,
  Instagram,
  Facebook,
  ChevronRight,
  ShieldCheck,
  Type
} from 'lucide-react';
import { OnboardingStep, BrandKit, UserProfile } from '../types';

interface OnboardingProps {
  onComplete: (data: Partial<UserProfile & { brand: BrandKit }>) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState<OnboardingStep>('auth');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    industry: '',
    goals: [] as string[],
    experience: 'Intermediate',
    brandName: '',
    brandColor: '#6366f1',
    brandStyle: 'minimalist' as BrandKit['style']
  });

  const industries = ['E-commerce', 'Agency', 'Personal Brand', 'Real Estate', 'Tech/SaaS', 'Education', 'Health & Wellness'];
  const goals = ['Increase Reach', 'Automate Workflow', 'Generate Leads', 'Brand Consistency', 'Multi-platform Growth'];

  const nextStep = () => {
    if (step === 'auth') setStep('quiz');
    else if (step === 'quiz') setStep('brand');
    else if (step === 'brand') setStep('connect');
    else if (step === 'connect') setStep('tour');
    else {
      // Fix: Added missing required properties 'logos' and 'fonts' to satisfy BrandKit type
      onComplete({
        name: formData.name || 'User',
        email: formData.email,
        industry: formData.industry,
        goals: formData.goals,
        brand: {
          name: formData.brandName || formData.name,
          description: `Focusing on ${formData.industry}`,
          tone: 'Professional',
          primaryColor: formData.brandColor,
          style: formData.brandStyle,
          logos: [
            { id: '1', url: `https://api.dicebear.com/7.x/initials/svg?seed=${formData.brandName || formData.name}`, format: 'svg', type: 'main' }
          ],
          fonts: [
            { family: 'Inter', provider: 'google', usage: 'heading' },
            { family: 'Inter', provider: 'google', usage: 'body' }
          ]
        }
      });
    }
  };

  const renderProgress = () => {
    const steps: OnboardingStep[] = ['auth', 'quiz', 'brand', 'connect', 'tour'];
    const currentIndex = steps.indexOf(step);
    return (
      <div className="flex gap-2 mb-12">
        {steps.map((_, i) => (
          <div 
            key={i} 
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
              i <= currentIndex ? 'bg-indigo-600' : 'bg-slate-200'
            }`} 
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 bg-grid">
      <div className="max-w-xl w-full bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-200/50 p-8 md:p-12 border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 blur-[100px] rounded-full -z-0"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-indigo-600 p-1 rounded-lg">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">PostCraft AI</span>
          </div>

          {renderProgress()}

          {step === 'auth' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Create your account</h1>
                <p className="text-slate-500">Join 10k+ creators optimizing their social workflow.</p>
              </div>
              <div className="space-y-3">
                <button onClick={nextStep} className="w-full py-4 px-6 border border-slate-200 rounded-2xl flex items-center justify-center gap-3 font-semibold hover:bg-slate-50 transition-all">
                  <Chrome size={20} className="text-rose-500" />
                  Continue with Google
                </button>
                <button onClick={nextStep} className="w-full py-4 px-6 border border-slate-200 rounded-2xl flex items-center justify-center gap-3 font-semibold hover:bg-slate-50 transition-all">
                  <Facebook size={20} className="text-blue-600" />
                  Continue with Facebook
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-bold">Or use email</span></div>
              </div>
              <div className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Email address"
                  className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
                <button onClick={nextStep} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all">
                  Get Started
                </button>
              </div>
            </div>
          )}

          {step === 'quiz' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Personalize your AI</h1>
                <p className="text-slate-500">We'll tune our algorithms to your specific industry.</p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                    <Briefcase size={16} className="text-indigo-500" /> What's your industry?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {industries.map(ind => (
                      <button 
                        key={ind}
                        onClick={() => setFormData({...formData, industry: ind})}
                        className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                          formData.industry === ind ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-200'
                        }`}
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                    <Target size={16} className="text-indigo-500" /> What are your main goals?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {goals.map(goal => (
                      <button 
                        key={goal}
                        onClick={() => {
                          const newGoals = formData.goals.includes(goal) 
                            ? formData.goals.filter(g => g !== goal)
                            : [...formData.goals, goal];
                          setFormData({...formData, goals: newGoals});
                        }}
                        className={`px-3 py-2 rounded-full border text-xs font-bold transition-all ${
                          formData.goals.includes(goal) ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-white text-slate-500 border-slate-200'
                        }`}
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={nextStep} 
                disabled={!formData.industry || formData.goals.length === 0}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                Next Step <ArrowRight size={20} />
              </button>
            </div>
          )}

          {step === 'brand' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Visual Identity</h1>
                <p className="text-slate-500">Define colors and styles for your AI-generated graphics.</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-sm font-bold text-slate-700 mb-2 block">Brand Name</label>
                  <input 
                    type="text"
                    placeholder="e.g. Acme Studio"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={formData.brandName}
                    onChange={e => setFormData({...formData, brandName: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-2 block">Brand Color</label>
                    <div className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50">
                      <input 
                        type="color" 
                        className="w-10 h-10 rounded cursor-pointer p-0 overflow-hidden border-none"
                        value={formData.brandColor}
                        onChange={e => setFormData({...formData, brandColor: e.target.value})}
                      />
                      <span className="text-xs font-mono font-bold text-slate-500">{formData.brandColor}</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-2 block">Aesthetic</label>
                    <select 
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                      value={formData.brandStyle}
                      onChange={e => setFormData({...formData, brandStyle: e.target.value as any})}
                    >
                      <option value="minimalist">Minimalist</option>
                      <option value="vibrant">Vibrant</option>
                      <option value="corporate">Corporate</option>
                      <option value="organic">Organic</option>
                    </select>
                  </div>
                </div>
              </div>

              <button onClick={nextStep} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all">
                Continue
              </button>
            </div>
          )}

          {step === 'connect' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Connect Channels</h1>
                <p className="text-slate-500">Securely link your accounts for automated scheduling.</p>
              </div>

              <div className="space-y-4">
                <div className="p-4 border border-slate-200 rounded-2xl flex items-center justify-between hover:border-indigo-500 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center">
                      <Instagram size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">Instagram</h3>
                      <p className="text-xs text-slate-400 italic">Posts, Stories, Reels</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    Connect
                  </button>
                </div>
                
                <div className="p-4 border border-slate-200 rounded-2xl flex items-center justify-between hover:border-blue-500 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Facebook size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">Facebook</h3>
                      <p className="text-xs text-slate-400 italic">Pages & Groups</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    Connect
                  </button>
                </div>

                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl text-slate-500 text-[10px] font-bold uppercase tracking-widest justify-center border border-slate-100">
                  <ShieldCheck size={14} className="text-emerald-500" /> Official Meta Partner API
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button onClick={nextStep} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all">
                  Next
                </button>
                <button onClick={nextStep} className="text-sm font-bold text-slate-400 hover:text-slate-600">
                  I'll do this later
                </button>
              </div>
            </div>
          )}

          {step === 'tour' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 text-center">
              <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Sparkles size={40} />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">You're all set!</h1>
                <p className="text-slate-500">Welcome to the future of social media. Your brand-tuned AI is ready to create.</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-left">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="bg-indigo-600 w-8 h-8 rounded-lg flex items-center justify-center text-white mb-2">1</div>
                  <h4 className="font-bold text-sm text-slate-800">Magic Editor</h4>
                  <p className="text-[10px] text-slate-500">Create dual AI posts (image + caption) in seconds.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="bg-slate-900 w-8 h-8 rounded-lg flex items-center justify-center text-white mb-2">2</div>
                  <h4 className="font-bold text-sm text-slate-800">Smart Calendar</h4>
                  <p className="text-[10px] text-slate-500">Automated scheduling at optimal hours.</p>
                </div>
              </div>

              <button onClick={nextStep} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 text-lg">
                Enter Dashboard <ChevronRight size={24} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
