export type SocialPlatform = 
  | 'youtube'
  | 'tiktok'
  | 'instagram'
  | 'facebook'
  | 'twitter'
  | 'linkedin'
  | 'threads'
  | 'pinterest'
  | 'snapchat'
  | 'twitch'
  | 'reddit'
  | 'telegram'
  | 'whatsapp'
  | 'discord';

export type AccountType = 'creator' | 'brand' | 'agency' | 'saas' | 'educator' | 'personal';

export interface ConnectedAccountDetail {
  platform: SocialPlatform;
  handle: string;
  accountName?: string;
  connected: boolean;
  followers?: string;
  avatarUrl?: string;
  authMethod: 'oauth2' | 'bot_token' | 'webhook' | 'api_key';
  lastSyncedAt?: string;
  status: 'active' | 'warning' | 'expired' | 'disconnected';
  channelId?: string;
  webhookUrl?: string;
  targetCategory?: string;
}

export type ContentNiche = 
  | 'tech_ai' 
  | 'finance_investing' 
  | 'fitness_health' 
  | 'motivation_mindset' 
  | 'business_startup' 
  | 'storytelling_facts' 
  | 'productivity_lifehacks' 
  | 'ecommerce_products';

export type VideoStyle = 
  | 'kinetic_typography' 
  | 'split_screen_viral' 
  | 'faceless_explainer' 
  | 'asmr_b_roll' 
  | 'ai_avatar' 
  | 'cinematic_story';

export type VideoFormatType = 'reel' | 'long_video';

export type VideoStatus = 'pending_approval' | 'approved' | 'skipped' | 'published' | 'regenerating';

export interface TimeSlot {
  id: string;
  time: string; // e.g. "09:00"
  label?: string; // e.g. "Morning Peak"
  platform: SocialPlatform;
}

export interface VideoChapter {
  timestamp: string; // e.g. "00:00", "03:45"
  startSec: number;
  title: string;
  summary?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  platforms: SocialPlatform[];
  accountType: AccountType;
  niche: ContentNiche;
  videoStyle: VideoStyle;
  videoFormatType: VideoFormatType; // 'reel' (01 to 03 min) | 'long_video' (01 to 60 min)
  dailyFrequency: number; // e.g., 1 to 8 posts/day
  scheduleTimeSlots: string[]; // e.g., ["09:00", "14:00", "19:30"]
  timezone: string;
  language: string; // 'en' | 'es' | 'fr' | etc.
  targetDurationSec: number; // 60-180 for reel, 60-3600 for long video
  targetDurationMinutes?: number; // 1-3 for reel, 1-60 for long video
  autoApprove: boolean;
  status: 'active' | 'paused' | 'syncing';
  createdAt: string;
  stats: {
    totalGenerated: number;
    approvedCount: number;
    skippedCount: number;
    avgEngagementRate: number;
    lastGeneratedAt: string;
    nextScheduledAt: string;
  };
  connectedAccounts: {
    [key in SocialPlatform]?: {
      handle: string;
      connected: boolean;
      followers?: string;
    };
  };
}

export interface VideoCaptionSegment {
  startSec: number;
  endSec: number;
  text: string;
}

export interface QueuedVideo {
  id: string;
  projectId: string;
  projectName: string;
  platform: SocialPlatform;
  scheduledFor: string; // ISO string 24 hours in advance
  status: VideoStatus;
  videoFormatType?: VideoFormatType;
  hook: string;
  headline: string;
  script: string;
  captionText: string;
  hashtags: string[];
  durationSec: number;
  language: string;
  videoStyle: VideoStyle;
  thumbnailGradient: string;
  backgroundTheme: string;
  audioTrack: {
    voice: string;
    mood: string;
    musicTrack: string;
  };
  captionSegments: VideoCaptionSegment[];
  chapters?: VideoChapter[];
  metricsPrediction?: {
    viralScore: number;
    estViews: string;
    estShares: string;
  };
  reviewedAt?: string;
}

export interface LanguageConfig {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  voiceName: string;
  voicePitch: number;
  voiceRate: number;
  heroHeadline: string;
  heroSubheadline: string;
  heroVideoTitle: string;
  demoCaptions: VideoCaptionSegment[];
  translations: {
    [key: string]: string;
  };
}
