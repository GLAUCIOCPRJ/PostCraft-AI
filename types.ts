
export type PostStatus = 'draft' | 'scheduled' | 'published';
export type ApprovalStatus = 'draft' | 'pending' | 'approved' | 'rejected';
export type UserRole = 'owner' | 'admin' | 'designer' | 'copywriter' | 'analyst' | 'viewer';
export type AssetType = 'image' | 'video' | 'template' | 'logo' | 'document';

export type OutputFormat = 'png' | 'jpg' | 'webp' | 'pdf' | 'mp4' | 'gif';

export interface SocialPreset {
  id: string;
  name: string;
  width: number;
  height: number;
  format: OutputFormat;
  platform: SocialPost['platform'] | 'pinterest' | 'generic';
  label: string;
}

export interface ExportSettings {
  format: OutputFormat;
  quality: number;
  smartCompression: boolean;
  autoWebP: boolean;
  presetId?: string;
}

export interface BrandKit {
  name: string;
  description: string;
  tone: string;
  primaryColor: string;
  secondaryColor?: string;
  accentColor?: string;
  style: 'minimalist' | 'vibrant' | 'corporate' | 'organic';
  logos: BrandLogo[];
  fonts: BrandFont[];
  styleGuide?: string;
  brandConsistencyScore?: number;
}

export interface BrandLogo {
  id: string;
  url: string;
  format: 'svg' | 'png' | 'jpg';
  type: 'main' | 'symbol' | 'monochrome';
}

export interface BrandFont {
  family: string;
  provider: 'google' | 'custom' | 'system';
  usage: 'heading' | 'body' | 'accent';
}

export interface Asset {
  id: string;
  name: string;
  url: string;
  type: AssetType;
  mimeType: string;
  size: number; // bytes
  dimensions?: { width: number; height: number };
  dominantColor?: string;
  tags: string[];
  projectId?: string;
  createdAt: string;
  ocrText?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  icon?: string;
  assetCount: number;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: string;
  replies?: Comment[];
  annotation?: { x: number; y: number };
}

export interface PostVersion {
  id: string;
  caption: string;
  imageUrl?: string;
  timestamp: string;
  userId: string;
  userName: string;
  label?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  plan: 'free' | 'starter' | 'pro' | 'agency' | 'enterprise';
  avatar: string;
  isOnboarded: boolean;
  industry?: string;
  goals?: string[];
}

export interface SocialPost {
  id: string;
  caption: string;
  hashtags?: string;
  imageUrl?: string;
  platform: 'instagram' | 'twitter' | 'linkedin' | 'facebook' | 'story' | 'tiktok';
  scheduledDate: string;
  status: PostStatus;
  approvalStatus: ApprovalStatus;
  aiPrompt?: string;
  variationIndex?: number;
  qualityScore?: number;
  predictedEngagement?: string;
  comments: Comment[];
  versions: PostVersion[];
  createdBy: string;
  lastEditedBy: string;
}

export interface PostVariation {
  caption: string;
  hashtags?: string;
  imageUrl?: string;
  angle: string;
  qualityScore: number;
  predictedEngagement: string;
}

export interface EditorSettings {
  platform: SocialPost['platform'];
  goal: 'Sales' | 'Engagement' | 'Awareness' | 'Traffic';
  tone: string;
  style: string;
}

export interface TopPost {
  id: string;
  title: string;
  metrics: string;
  platform: SocialPost['platform'];
  imageUrl: string;
}

export type AppView = 'landing' | 'onboarding' | 'dashboard' | 'editor' | 'calendar' | 'analytics' | 'pricing' | 'brand-kit' | 'tech-stack' | 'team' | 'assets';

export type OnboardingStep = 'auth' | 'quiz' | 'brand' | 'connect' | 'tour';

export type MagicEditorStep = 1 | 2 | 3 | 4;
