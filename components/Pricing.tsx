
import React, { useState } from 'react';
import { 
  Check, Zap, Rocket, Building, ShieldCheck, X, Crown, Globe, ShieldAlert, Cpu, 
  Plus, Image as ImageIcon, Layout, MessageSquare, Palette, Share2, FileText, ShoppingBag 
} from 'lucide-react';

interface PricingProps {
  currentPlan: string;
  onUpgrade: (plan: string) => void;
}

const Pricing: React.FC<PricingProps> = ({ currentPlan, onUpgrade }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Free',
      icon: Zap,
      price: 'R$ 0',
      description: 'Sempre Grátis',
      features: [
        '10 postagens/mês com IA',
        '50 templates básicos',
        'Editor com funcionalidades essenciais',
        '1 conta social conectada',
        'Analytics básicos (7 dias)',
        '100 imagens stock library',
        'Suporte por email (72h)',
        'Marca d\'água PostCraft'
      ],
      unavailable: ['Agendamento automático', 'Colaboração em equipe', 'Exportação HD/4K'],
      buttonText: 'Plano Atual',
      buttonClass: 'bg-slate-100 text-slate-400 cursor-default'
    },
    {
      name: 'Starter',
      icon: Rocket,
      price: billingCycle === 'monthly' ? 'R$ 29' : 'R$ 24',
      yearlyPrice: 'R$ 290/ano',
      description: 'Ideal para iniciantes',
      saving: '20% OFF no anual',
      features: [
        'TUDO DO FREE, MAIS:',
        '100 postagens/mês com IA',
        '500+ templates premium',
        'Editor completo (sem limitações)',
        '3 contas sociais conectadas',
        'Analytics intermediários (30 dias)',
        'Agendamento básico (manual)',
        'Remoção de marca d\'água',
        '1GB de armazenamento',
        'Suporte prioritário (24h)',
        'Exportação em HD'
      ],
      unavailable: ['Otimização IA avançada', 'Máximo 1 colaborador extra'],
      buttonText: 'Assinar Starter',
      buttonClass: 'bg-white text-primary border-2 border-primary hover:bg-primary/5'
    },
    {
      name: 'Pro',
      icon: Building,
      price: billingCycle === 'monthly' ? 'R$ 79' : 'R$ 65',
      yearlyPrice: 'R$ 790/ano',
      popular: true,
      description: 'RECOMENDADO',
      features: [
        'TUDO DO STARTER, MAIS:',
        'Postagens ilimitadas com IA',
        '2.000+ templates premium',
        'Editor avançado + animações',
        '10 contas sociais conectadas',
        'Analytics avançados (90 dias)',
        'Agendamento inteligente com IA',
        '3 perfis de colaborador inclusos',
        'Biblioteca de marca completa',
        '10GB de armazenamento',
        'Suporte VIP (12h de resposta)',
        'Exportação em 4K',
        'API access (leitura)'
      ],
      buttonText: 'Assinar Pro',
      buttonClass: 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/30'
    },
    {
      name: 'Agency',
      icon: ShieldCheck,
      price: billingCycle === 'monthly' ? 'R$ 199' : 'R$ 165',
      yearlyPrice: 'R$ 1.990/ano',
      description: 'Para agências e times',
      features: [
        'TUDO DO PRO, MAIS:',
        '50 contas sociais conectadas',
        '10 perfis de colaborador',
        'White-label (logo e cores)',
        'Workflows de aprovação',
        'Treinamento de IA customizado',
        'Relatórios white-label',
        '100GB de armazenamento',
        'Gerente de conta dedicado',
        'API completa + Webhooks',
        'SSO (Single Sign-On)'
      ],
      buttonText: 'Assinar Agency',
      buttonClass: 'bg-slate-900 text-white hover:bg-slate-800 shadow-xl'
    },
    {
      name: 'Enterprise',
      icon: Crown,
      price: 'Custom',
      description: 'Consultar - R$ 499+',
      features: [
        'TUDO DO AGENCY, MAIS:',
        'Contas sociais ilimitadas',
        'Colaboradores ilimitados',
        'IA dedicada e isolada',
        'Conformidade LGPD/GDPR',
        'SLA de 1 hora contratual',
        'Roadmap influence (prioridade)',
        'Integrações customizadas',
        'Dashboard Holding multi-marcas'
      ],
      buttonText: 'Falar com Vendas',
      buttonClass: 'bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 shadow-2xl'
    }
  ];

  const addOns = [
    { title: 'Pacote 100 imagens IA premium', price: 'R$ 49', icon: ImageIcon, type: 'One-time' },
    { title: 'Templates premium avulsos', price: 'R$ 9-29', icon: Layout, type: 'Por unidade' },
    { title: 'Consultoria estratégica (1h)', price: 'R$ 299', icon: MessageSquare, type: 'Por sessão' },
    { title: 'Configuração de marca', price: 'R$ 199', icon: Palette, type: 'Taxa única' },
    { title: 'Migração de conteúdo', price: 'R$ 99', icon: Share2, type: 'Por conta' },
    { title: 'Relatórios personalizados', price: 'R$ 149', icon: FileText, type: 'Mensal' },
  ];

  return (
    <div className="py-8 space-y-16">
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-display font-bold text-text-primary mb-6">Escolha o plano ideal para sua escala</h2>
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-semibold ${billingCycle === 'monthly' ? 'text-text-primary' : 'text-text-secondary'}`}>Mensal</span>
          <button 
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="w-12 h-6 bg-slate-200 rounded-full relative p-1 transition-colors"
          >
            <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-all ${billingCycle === 'yearly' ? 'translate-x-6 bg-primary' : 'translate-x-0'}`} />
          </button>
          <span className={`text-sm font-semibold flex items-center gap-2 ${billingCycle === 'yearly' ? 'text-text-primary' : 'text-text-secondary'}`}>
            Anual <span className="bg-success/10 text-success text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">20% OFF</span>
          </span>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {plans.map((plan) => (
          <div key={plan.name} className={`relative bg-white rounded-2xl border ${plan.popular ? 'border-primary ring-4 ring-primary/5 z-10' : 'border-border'} p-6 flex flex-col transition-all hover:shadow-xl group`}>
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                Recomendado
              </span>
            )}
            
            <div className="flex flex-col gap-4 mb-6">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${plan.popular ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-50 text-text-secondary'}`}>
                <plan.icon size={24} />
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-text-primary leading-none">{plan.name}</h3>
                <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest mt-1">{plan.description}</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-text-primary">{plan.price}</span>
                {plan.price !== 'Custom' && <span className="text-text-secondary text-xs font-semibold">/mês</span>}
              </div>
              {billingCycle === 'yearly' && plan.yearlyPrice && <p className="text-[10px] font-bold text-success mt-1">{plan.yearlyPrice}</p>}
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-text-secondary leading-tight">
                  <Check size={14} className={`mt-0.5 shrink-0 ${feature.includes('TUDO DO') ? 'text-primary' : 'text-success'}`} />
                  <span className={feature.includes('TUDO DO') ? 'font-bold text-text-primary' : ''}>{feature}</span>
                </li>
              ))}
              {plan.unavailable?.map((feature, idx) => (
                <li key={`un-${idx}`} className="flex items-start gap-2 text-xs text-slate-300">
                  <X size={14} className="mt-0.5 shrink-0" />
                  <span className="line-through">{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => plan.name !== 'Free' && onUpgrade(plan.name)}
              className={`w-full py-3 rounded-lg font-bold text-xs transition-all ${plan.buttonClass}`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </section>

      {/* Add-ons */}
      <section className="bg-white rounded-[2rem] border border-border p-8 md:p-10 shadow-sm">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-primary mb-2">
              <ShoppingBag size={20} />
              <span className="text-[10px] font-bold uppercase tracking-widest">PostCraft Marketplace</span>
            </div>
            <h2 className="text-3xl font-display font-bold text-text-primary">Créditos e Add-ons</h2>
            <p className="text-text-secondary mt-1">Recursos sob demanda para escalar conforme sua necessidade.</p>
          </div>
          <button className="px-6 py-3 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition-all flex items-center gap-2">
            Ver Catálogo <Plus size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {addOns.map((addon, idx) => (
            <div key={idx} className="p-5 bg-background rounded-xl border border-border flex items-start gap-4 hover:border-primary/30 hover:bg-white hover:shadow-md transition-all group cursor-pointer">
              <div className="p-3 bg-white rounded-lg text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                <addon.icon size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-text-primary text-sm leading-tight mb-1">{addon.title}</h4>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-bold text-text-primary">{addon.price}</span>
                  <span className="text-[9px] font-bold text-text-secondary uppercase tracking-widest bg-white px-2 py-0.5 rounded border border-border">{addon.type}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Pricing;
