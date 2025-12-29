
import React from 'react';
import { 
  Cpu, 
  Smartphone, 
  Layout, 
  Activity, 
  Code2, 
  Zap, 
  ShieldCheck, 
  Server, 
  Database, 
  Share2, 
  Search, 
  Bell, 
  Clock, 
  Layers,
  Brain,
  Languages,
  Eye,
  Mic2,
  Image as ImageIcon,
  Cloud,
  Network,
  Workflow,
  Shield,
  Container,
  GitBranch,
  Key
} from 'lucide-react';

const TechStack: React.FC = () => {
  const frontendStack = [
    { 
      category: 'Web Ecosystem', 
      icon: Layout, 
      tech: 'Next.js 14 + React 18', 
      description: 'SSR & ISR strategies with TypeScript for a robust, SEO-friendly web experience.' 
    },
    { 
      category: 'Mobile Engine', 
      icon: Smartphone, 
      tech: 'React Native + Expo', 
      description: 'Unified cross-platform development for high-performance iOS and Android apps.' 
    },
    { 
      category: 'UI/UX Layer', 
      icon: Code2, 
      tech: 'Shadcn/UI + Tailwind CSS', 
      description: 'Component-driven design system with Framer Motion for premium user interactions.' 
    },
    { 
      category: 'Asset Exports', 
      icon: Zap, 
      tech: 'React-PDF + Sharp', 
      description: 'Dynamic PDF generation and real-time image transformation pipelines.' 
    },
  ];

  const aiIntelligenceCore = [
    { 
      category: 'Large Language Models', 
      icon: Brain, 
      tech: 'Gemini 3 + Claude 3', 
      description: 'Orchestrated captioning and brand-aware storytelling using state-of-the-art LLMs.' 
    },
    { 
      category: 'Generative Visuals', 
      icon: ImageIcon, 
      tech: 'Gemini 2.5 Image API', 
      description: 'High-resolution image generation with complex prompt engineering and style consistency.' 
    },
    { 
      category: 'Media Analysis', 
      icon: Eye, 
      tech: 'Google Vision + Rekognition', 
      description: 'Automated content moderation, tagging, and alt-text generation via computer vision.' 
    },
    { 
      category: 'Translation & NLP', 
      icon: Languages, 
      tech: 'DeepL API + BERT', 
      description: 'Fine-tuned models for sentiment analysis and flawless multilingual content localization.' 
    },
  ];

  const socialConnectivity = [
    { 
      category: 'Meta Integration', 
      icon: Network, 
      tech: 'Instagram & Facebook Graph API', 
      description: 'Full support for Posts, Stories, Reels, Pages, Groups, and Meta Ads management.' 
    },
    { 
      category: 'Future Expandability', 
      icon: Share2, 
      tech: 'Twitter v2, LinkedIn, TikTok', 
      description: 'Built-in support for upcoming integrations including Pinterest and emerging platforms.' 
    },
    { 
      category: 'Real-time Sync', 
      icon: Bell, 
      tech: 'Socket.io + Node.js', 
      description: 'Bidirectional communication for instant status updates on social publishing tasks.' 
    },
    { 
      category: 'Audio Synthesis', 
      icon: Mic2, 
      tech: 'ElevenLabs API', 
      description: 'High-fidelity text-to-speech for automated video content and narrative social ads.' 
    },
  ];

  const cloudInfrastructure = [
    { 
      category: 'Compute & Serverless', 
      icon: Server, 
      tech: 'ECS Fargate + Lambda', 
      description: 'Scalable container orchestration and event-driven functions for background processing.' 
    },
    { 
      category: 'Databases', 
      icon: Database, 
      tech: 'RDS Postgres + DocumentDB', 
      description: 'Relational data integrity paired with flexible NoSQL storage for media metadata.' 
    },
    { 
      category: 'Content Delivery', 
      icon: Cloud, 
      tech: 'S3 + CloudFront (CDN)', 
      description: 'Global asset delivery with low-latency edge caching and secure object storage.' 
    },
    { 
      category: 'Monitoring', 
      icon: Activity, 
      tech: 'CloudWatch + AWS X-Ray', 
      description: 'Distributed tracing and real-time observability across the entire microservice mesh.' 
    },
  ];

  const devOpsPipeline = [
    { 
      category: 'Containerization', 
      icon: Container, 
      tech: 'Docker + AWS ECR', 
      description: 'Immutable deployments using standard container images across all environments.' 
    },
    { 
      category: 'Orchestration', 
      icon: Layers, 
      tech: 'AWS EKS (Kubernetes)', 
      description: 'Managed K8s cluster for high-availability production workloads and auto-scaling.' 
    },
    { 
      category: 'CI/CD Workflow', 
      icon: GitBranch, 
      tech: 'GitHub Actions + ArgoCD', 
      description: 'Continuous integration and git-based deployments for rapid, safe feature releases.' 
    },
    { 
      category: 'Security & Secrets', 
      icon: Key, 
      tech: 'Secrets Manager + WAF', 
      description: 'Enterprise-grade encryption, secret rotation, and web application firewall protection.' 
    },
  ];

  const Section = ({ title, items, subtitle }: { title: string, items: any[], subtitle: string }) => (
    <div className="space-y-6">
      <div className="border-l-4 border-indigo-600 pl-4">
        <h3 className="text-xl font-bold text-slate-800">{title}</h3>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <item.icon size={24} />
            </div>
            <h4 className="font-bold text-slate-800 text-sm mb-1">{item.tech}</h4>
            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-2">{item.category}</p>
            <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-12 pb-20">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Enterprise Architecture</h2>
        <p className="text-slate-500">
          PostCraft AI is built on a high-availability, microservices-oriented architecture designed to scale with your business. 
          We leverage cutting-edge AI and cloud technologies to ensure maximum performance and security.
        </p>
      </div>

      <Section 
        title="Frontend Experience" 
        subtitle="Modern web and mobile technologies for a seamless interface."
        items={frontendStack} 
      />

      <Section 
        title="AI Intelligence Core" 
        subtitle="The brain behind our content generation and brand awareness."
        items={aiIntelligenceCore} 
      />

      <Section 
        title="Social Connectivity" 
        subtitle="Robust API integrations for multi-channel publishing."
        items={socialConnectivity} 
      />

      <Section 
        title="Cloud Infrastructure" 
        subtitle="Scalable and secure AWS-based backend services."
        items={cloudInfrastructure} 
      />

      <Section 
        title="DevOps & Reliability" 
        subtitle="Continuous deployment and automated quality assurance."
        items={devOpsPipeline} 
      />
    </div>
  );
};

// Add default export to resolve the import error in App.tsx
export default TechStack;
