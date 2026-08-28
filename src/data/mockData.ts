import { Project, QueuedVideo, SocialPlatform, ContentNiche, VideoStyle, AccountType, ConnectedAccountDetail } from '../types';

export const PLATFORM_INFO: Record<SocialPlatform, {
  name: string;
  category: 'video' | 'feed' | 'community' | 'broadcast';
  color: string;
  iconName: string;
  aspectRatio: string;
  maxDurationSec: number;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  authMethod: 'oauth2' | 'bot_token' | 'webhook' | 'api_key';
  description: string;
  recommendedDuration: string;
}> = {
  youtube: {
    name: 'YouTube',
    category: 'video',
    color: '#ff0000',
    iconName: 'Youtube',
    aspectRatio: '16:9 / 9:16',
    maxDurationSec: 3600,
    badgeBg: 'bg-red-500/10',
    badgeBorder: 'border-red-500/30',
    badgeText: 'text-red-500',
    authMethod: 'oauth2',
    description: 'YouTube Shorts (9:16) & Full-Length Masterclasses (16:9 4K)',
    recommendedDuration: '1-60 mins'
  },
  tiktok: {
    name: 'TikTok',
    category: 'video',
    color: '#00f2fe',
    iconName: 'Music2',
    aspectRatio: '9:16',
    maxDurationSec: 180,
    badgeBg: 'bg-cyan-500/10',
    badgeBorder: 'border-cyan-500/30',
    badgeText: 'text-cyan-400',
    authMethod: 'oauth2',
    description: 'Ultra-retention vertical reels, sound sync & kinetic captions',
    recommendedDuration: '1-3 mins'
  },
  instagram: {
    name: 'Instagram',
    category: 'video',
    color: '#e1306c',
    iconName: 'Instagram',
    aspectRatio: '9:16',
    maxDurationSec: 180,
    badgeBg: 'bg-pink-500/10',
    badgeBorder: 'border-pink-500/30',
    badgeText: 'text-pink-400',
    authMethod: 'oauth2',
    description: 'Instagram Reels, Carousels & Creator Feed Auto-dispatch',
    recommendedDuration: '1-3 mins'
  },
  facebook: {
    name: 'Facebook',
    category: 'video',
    color: '#1877f2',
    iconName: 'Facebook',
    aspectRatio: '9:16 / 16:9',
    maxDurationSec: 300,
    badgeBg: 'bg-blue-500/10',
    badgeBorder: 'border-blue-500/30',
    badgeText: 'text-blue-500',
    authMethod: 'oauth2',
    description: 'Facebook Pages, Groups & Video Reels Syndication',
    recommendedDuration: '1-5 mins'
  },
  twitter: {
    name: 'X (Twitter)',
    category: 'feed',
    color: '#0f1419',
    iconName: 'Twitter',
    aspectRatio: '16:9 / 1:1',
    maxDurationSec: 140,
    badgeBg: 'bg-slate-500/10',
    badgeBorder: 'border-slate-500/30',
    badgeText: 'text-slate-700',
    authMethod: 'oauth2',
    description: 'Viral video tweets, auto-threads, and quote broadcasts',
    recommendedDuration: '1-2 mins'
  },
  linkedin: {
    name: 'LinkedIn',
    category: 'feed',
    color: '#0a66c2',
    iconName: 'Linkedin',
    aspectRatio: '1:1 / 16:9',
    maxDurationSec: 600,
    badgeBg: 'bg-sky-500/10',
    badgeBorder: 'border-sky-500/30',
    badgeText: 'text-sky-500',
    authMethod: 'oauth2',
    description: 'B2B Thought Leadership, Document carousels & Native Video',
    recommendedDuration: '1-5 mins'
  },
  threads: {
    name: 'Threads',
    category: 'feed',
    color: '#000000',
    iconName: 'AtSign',
    aspectRatio: '9:16 / 1:1',
    maxDurationSec: 300,
    badgeBg: 'bg-zinc-500/10',
    badgeBorder: 'border-zinc-500/30',
    badgeText: 'text-zinc-700',
    authMethod: 'oauth2',
    description: 'Meta Threads viral short videos & conversational posts',
    recommendedDuration: '1-3 mins'
  },
  pinterest: {
    name: 'Pinterest',
    category: 'feed',
    color: '#e60023',
    iconName: 'Pin',
    aspectRatio: '9:16 / 2:3',
    maxDurationSec: 300,
    badgeBg: 'bg-red-500/10',
    badgeBorder: 'border-red-500/30',
    badgeText: 'text-red-500',
    authMethod: 'oauth2',
    description: 'Idea Pins, Vertical Video Pins & Shoppable Rich Media',
    recommendedDuration: '1-3 mins'
  },
  snapchat: {
    name: 'Snapchat',
    category: 'video',
    color: '#fffc00',
    iconName: 'Ghost',
    aspectRatio: '9:16',
    maxDurationSec: 180,
    badgeBg: 'bg-yellow-500/10',
    badgeBorder: 'border-yellow-500/30',
    badgeText: 'text-yellow-600',
    authMethod: 'oauth2',
    description: 'Snapchat Spotlight, Public Stories & Creator Lens clips',
    recommendedDuration: '1-2 mins'
  },
  twitch: {
    name: 'Twitch',
    category: 'video',
    color: '#9146ff',
    iconName: 'Tv',
    aspectRatio: '16:9',
    maxDurationSec: 1200,
    badgeBg: 'bg-purple-500/10',
    badgeBorder: 'border-purple-500/30',
    badgeText: 'text-purple-600',
    authMethod: 'oauth2',
    description: 'Twitch Stream Highlights, Clips & VOD Broadcast syndication',
    recommendedDuration: '2-15 mins'
  },
  reddit: {
    name: 'Reddit',
    category: 'community',
    color: '#ff4500',
    iconName: 'Flame',
    aspectRatio: '16:9 / 1:1',
    maxDurationSec: 900,
    badgeBg: 'bg-orange-500/10',
    badgeBorder: 'border-orange-500/30',
    badgeText: 'text-orange-600',
    authMethod: 'oauth2',
    description: 'Targeted Subreddit native video posts & Community discussions',
    recommendedDuration: '1-10 mins'
  },
  telegram: {
    name: 'Telegram',
    category: 'broadcast',
    color: '#229ed9',
    iconName: 'Send',
    aspectRatio: '9:16 / 16:9',
    maxDurationSec: 3600,
    badgeBg: 'bg-sky-500/10',
    badgeBorder: 'border-sky-500/30',
    badgeText: 'text-sky-500',
    authMethod: 'bot_token',
    description: 'Direct Bot Channel & Supergroup Instant Video Broadcasts',
    recommendedDuration: '1-30 mins'
  },
  whatsapp: {
    name: 'WhatsApp Channel',
    category: 'broadcast',
    color: '#25d366',
    iconName: 'MessageSquare',
    aspectRatio: '9:16',
    maxDurationSec: 300,
    badgeBg: 'bg-emerald-500/10',
    badgeBorder: 'border-emerald-500/30',
    badgeText: 'text-emerald-600',
    authMethod: 'api_key',
    description: 'Verified WhatsApp Channels & Status Updates broadcast',
    recommendedDuration: '1-3 mins'
  },
  discord: {
    name: 'Discord',
    category: 'community',
    color: '#5865f2',
    iconName: 'Radio',
    aspectRatio: '16:9 / 9:16',
    maxDurationSec: 1800,
    badgeBg: 'bg-indigo-500/10',
    badgeBorder: 'border-indigo-500/30',
    badgeText: 'text-indigo-600',
    authMethod: 'webhook',
    description: 'Server Announcement Channels & Webhook Embed notifications',
    recommendedDuration: '1-15 mins'
  }
};

export const SEED_CONNECTED_ACCOUNTS: ConnectedAccountDetail[] = [
  {
    platform: 'youtube',
    handle: '@AutoContentStudioHQ',
    accountName: 'AutoContent Studio Official',
    connected: true,
    followers: '124.5K',
    authMethod: 'oauth2',
    lastSyncedAt: '12 mins ago',
    status: 'active',
    channelId: 'UC_autocontent_studio_official',
    targetCategory: 'Shorts & Long Masterclasses'
  },
  {
    platform: 'tiktok',
    handle: '@autocontent.ai',
    accountName: 'AutoContent Tech Hub',
    connected: true,
    followers: '286.2K',
    authMethod: 'oauth2',
    lastSyncedAt: '5 mins ago',
    status: 'active',
    targetCategory: 'Viral Short Reels'
  },
  {
    platform: 'instagram',
    handle: '@autocontent_daily',
    accountName: 'AutoContent Studio Global',
    connected: true,
    followers: '94.8K',
    authMethod: 'oauth2',
    lastSyncedAt: '18 mins ago',
    status: 'active',
    targetCategory: 'Reels & Carousel Feeds'
  },
  {
    platform: 'facebook',
    handle: 'AutoContentStudioPage',
    accountName: 'AutoContent Page & Groups',
    connected: true,
    followers: '45.1K',
    authMethod: 'oauth2',
    lastSyncedAt: '1 hour ago',
    status: 'active',
    targetCategory: 'Page Video Posts & Reels'
  },
  {
    platform: 'twitter',
    handle: '@autocontent_app',
    accountName: 'AutoContent X Dispatch',
    connected: true,
    followers: '68.3K',
    authMethod: 'oauth2',
    lastSyncedAt: '30 mins ago',
    status: 'active',
    targetCategory: 'Video Tweets & Threads'
  },
  {
    platform: 'linkedin',
    handle: 'company/autocontent-ai',
    accountName: 'AutoContent AI Enterprise',
    connected: true,
    followers: '32.4K',
    authMethod: 'oauth2',
    lastSyncedAt: '45 mins ago',
    status: 'active',
    targetCategory: 'Thought Leadership Videos'
  },
  {
    platform: 'threads',
    handle: '@autocontent_threads',
    accountName: 'AutoContent Threads',
    connected: true,
    followers: '18.9K',
    authMethod: 'oauth2',
    lastSyncedAt: '2 hours ago',
    status: 'active',
    targetCategory: 'Micro-Video Threads'
  },
  {
    platform: 'pinterest',
    handle: '@AutoContentPins',
    accountName: 'AutoContent Visual Boards',
    connected: false,
    followers: '12.1K',
    authMethod: 'oauth2',
    status: 'disconnected',
    targetCategory: 'Idea Pins & Video Pins'
  },
  {
    platform: 'snapchat',
    handle: '@autocontentsnap',
    accountName: 'AutoContent Spotlight',
    connected: false,
    followers: '22.0K',
    authMethod: 'oauth2',
    status: 'disconnected',
    targetCategory: 'Spotlight & Stories'
  },
  {
    platform: 'twitch',
    handle: 'AutoContentLive',
    accountName: 'AutoContent Stream Vault',
    connected: false,
    followers: '15.6K',
    authMethod: 'oauth2',
    status: 'disconnected',
    targetCategory: 'Clips & Highlights'
  },
  {
    platform: 'reddit',
    handle: 'u/AutoContent_Official',
    accountName: 'Reddit Video Broadcaster',
    connected: true,
    followers: '8.4K members',
    authMethod: 'oauth2',
    lastSyncedAt: '3 hours ago',
    status: 'active',
    targetCategory: 'r/artificial, r/productivity'
  },
  {
    platform: 'telegram',
    handle: '@AutoContentRadarBot',
    accountName: 'AutoContent VIP Broadcast',
    connected: true,
    followers: '54.2K subscribers',
    authMethod: 'bot_token',
    lastSyncedAt: '10 mins ago',
    status: 'active',
    channelId: '-1001928472910',
    targetCategory: 'VIP Broadcast Channel'
  },
  {
    platform: 'whatsapp',
    handle: 'AutoContent Updates Channel',
    accountName: 'AutoContent WhatsApp Broadcast',
    connected: true,
    followers: '41.0K followers',
    authMethod: 'api_key',
    lastSyncedAt: '25 mins ago',
    status: 'active',
    channelId: 'whatsapp_ch_99214',
    targetCategory: 'Official WhatsApp Channel'
  },
  {
    platform: 'discord',
    handle: 'AutoContent Community Server',
    accountName: 'AutoContent Announcements',
    connected: true,
    followers: '29.7K members',
    authMethod: 'webhook',
    lastSyncedAt: '4 mins ago',
    status: 'active',
    webhookUrl: 'https://discord.com/api/webhooks/12093849/xyz_sample',
    targetCategory: '#daily-video-drops'
  }
];

export const NICHE_INFO: Record<ContentNiche, { label: string; description: string; emoji: string; suggestedHook: string }> = {
  tech_ai: {
    label: 'Tech & AI Insights',
    description: 'Breakthrough tools, AI workflows, gadgets, and software secrets.',
    emoji: '🤖',
    suggestedHook: 'This 1 AI tool replaced a $5,000 agency in 30 seconds...'
  },
  finance_investing: {
    label: 'Finance & Wealth',
    description: 'Index funds, tax loopholes, money psychology, and crypto analysis.',
    emoji: '📈',
    suggestedHook: 'Why the top 1% never keep their savings in cash...'
  },
  fitness_health: {
    label: 'Fitness & Longevity',
    description: 'Evidence-based workouts, sleep optimization, and nutrition hacks.',
    emoji: '⚡',
    suggestedHook: 'Do this 2-minute morning stretch to double your afternoon energy...'
  },
  motivation_mindset: {
    label: 'Mindset & Discipline',
    description: 'Stoic philosophy, high-performance habits, and daily drive.',
    emoji: '🔥',
    suggestedHook: 'If you feel stuck right now, remember this single rule...'
  },
  business_startup: {
    label: 'Startups & Business',
    description: 'Bootstrapping growth, marketing case studies, and business teardowns.',
    emoji: '💼',
    suggestedHook: 'How a solo founder scaled to $80k/mo with zero paid ads...'
  },
  storytelling_facts: {
    label: 'Fascinating Facts & History',
    description: 'Bizarre historical events, psychology experiments, and mysteries.',
    emoji: '🌌',
    suggestedHook: 'The most bizarre psychological glitch scientists cannot explain...'
  },
  productivity_lifehacks: {
    label: 'Productivity Systems',
    description: 'Time blocking, notion setups, deep work triggers, and life systems.',
    emoji: '⏳',
    suggestedHook: 'How I reclaimed 3 hours every day with the 80/20 rule...'
  },
  ecommerce_products: {
    label: 'E-commerce & Dropshipping',
    description: 'Viral product spotlights, unboxing demos, and conversion tricks.',
    emoji: '🛍️',
    suggestedHook: 'This problem-solving kitchen gadget went viral with 12M views...'
  }
};

export const VIDEO_STYLES: Record<VideoStyle, { label: string; description: string; visualBadge: string }> = {
  kinetic_typography: {
    label: 'Kinetic Typography',
    description: 'High-contrast glowing captions, dynamic spring transitions, and bold punch-in text.',
    visualBadge: '⚡ Ultra High Retention'
  },
  split_screen_viral: {
    label: 'Split-Screen Multi-Layer',
    description: 'Top hook explainer paired with satisfying ASMR/B-Roll or gaming backdrop.',
    visualBadge: '📱 Viral Algorithm Match'
  },
  faceless_explainer: {
    label: 'Faceless Motion Graphics',
    description: 'Curated 4K cinematic footage overlays with sleek minimal infographic callouts.',
    visualBadge: '🎥 Premium Aesthetic'
  },
  asmr_b_roll: {
    label: 'ASMR Ambient B-Roll',
    description: 'Sensory macro visuals, sound design focus, calming aesthetics.',
    visualBadge: '🎧 High Watch-Through'
  },
  ai_avatar: {
    label: 'AI Neural Presenter',
    description: 'Hyper-realistic digital spokesperson with synced lip movement and gestures.',
    visualBadge: '👤 Persona Brand'
  },
  cinematic_story: {
    label: 'Cinematic Docu-Style',
    description: 'Documentary pacing, widescreen bars, suspenseful scoring, deep voiceover.',
    visualBadge: '🎬 Storytelling Tier'
  }
};

export const formatDurationDisplay = (seconds: number): string => {
  if (isNaN(seconds) || seconds <= 0) return '01:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const formatDurationBadge = (seconds: number, formatType?: 'reel' | 'long_video'): string => {
  const mins = Math.round(seconds / 60);
  if (formatType === 'long_video' || seconds > 180) {
    return `${Math.max(1, mins)} min Long Video`;
  }
  return `${Math.max(1, mins)} min Reel`;
};

export const SEED_PROJECTS: Project[] = [
  {
    id: 'proj-tech-daily',
    name: 'FutureAI Daily Radar',
    description: 'Autonomous high-retention reels reviewing groundbreaking AI tools and developer workflows.',
    platforms: ['tiktok', 'instagram', 'youtube'],
    accountType: 'brand',
    niche: 'tech_ai',
    videoStyle: 'kinetic_typography',
    videoFormatType: 'reel',
    dailyFrequency: 3,
    scheduleTimeSlots: ['08:30', '13:00', '19:45'],
    timezone: 'America/New_York (EST)',
    language: 'en',
    targetDurationSec: 120, // 02 min reel
    targetDurationMinutes: 2,
    autoApprove: false,
    status: 'active',
    createdAt: '2026-08-15T10:00:00Z',
    stats: {
      totalGenerated: 142,
      approvedCount: 136,
      skippedCount: 6,
      avgEngagementRate: 8.7,
      lastGeneratedAt: 'Today, 06:30 AM',
      nextScheduledAt: 'Tomorrow, 08:30 AM'
    },
    connectedAccounts: {
      tiktok: { handle: '@FutureAIRadar', connected: true, followers: '124.8K' },
      instagram: { handle: '@futureai.daily', connected: true, followers: '89.2K' },
      youtube: { handle: 'Future AI Radar Shorts', connected: true, followers: '45.1K' }
    }
  },
  {
    id: 'proj-long-masterclass',
    name: 'AI Engineering Masterclass',
    description: 'Deep-dive 15 to 45 minute full architectural breakdowns, live code walkthroughs, and scalable system designs.',
    platforms: ['youtube', 'linkedin'],
    accountType: 'educator',
    niche: 'tech_ai',
    videoStyle: 'faceless_explainer',
    videoFormatType: 'long_video',
    dailyFrequency: 1,
    scheduleTimeSlots: ['11:00'],
    timezone: 'America/New_York (EST)',
    language: 'en',
    targetDurationSec: 900, // 15 min long video
    targetDurationMinutes: 15,
    autoApprove: false,
    status: 'active',
    createdAt: '2026-08-16T09:00:00Z',
    stats: {
      totalGenerated: 24,
      approvedCount: 22,
      skippedCount: 2,
      avgEngagementRate: 16.2,
      lastGeneratedAt: 'Today, 07:00 AM',
      nextScheduledAt: 'Tomorrow, 11:00 AM'
    },
    connectedAccounts: {
      youtube: { handle: 'AI Systems Deep Dives', connected: true, followers: '142.5K' },
      linkedin: { handle: 'AI Architects Guild', connected: true, followers: '38.6K' }
    }
  },
  {
    id: 'proj-wealth-growth',
    name: 'Compound Wealth Blueprint',
    description: 'Automated personal finance, asset allocation, and wealth preservation 3-minute reels & carousels.',
    platforms: ['instagram', 'youtube', 'linkedin'],
    accountType: 'creator',
    niche: 'finance_investing',
    videoStyle: 'faceless_explainer',
    videoFormatType: 'reel',
    dailyFrequency: 2,
    scheduleTimeSlots: ['09:15', '18:00'],
    timezone: 'America/Los_Angeles (PST)',
    language: 'en',
    targetDurationSec: 180, // 03 min reel
    targetDurationMinutes: 3,
    autoApprove: false,
    status: 'active',
    createdAt: '2026-08-18T14:30:00Z',
    stats: {
      totalGenerated: 88,
      approvedCount: 82,
      skippedCount: 6,
      avgEngagementRate: 11.4,
      lastGeneratedAt: 'Today, 05:00 AM',
      nextScheduledAt: 'Tomorrow, 09:15 AM'
    },
    connectedAccounts: {
      instagram: { handle: '@compoundwealth.ai', connected: true, followers: '210.5K' },
      youtube: { handle: 'Compound Wealth Media', connected: true, followers: '68.0K' },
      linkedin: { handle: 'Compound Wealth Studio', connected: true, followers: '14.2K' }
    }
  },
  {
    id: 'proj-fitness-hacks',
    name: 'Apex Biohack Daily',
    description: 'Rapid 1-minute longevity triggers, muscle protein synthesis hacks, and sleep metrics.',
    platforms: ['tiktok', 'instagram'],
    accountType: 'personal',
    niche: 'fitness_health',
    videoStyle: 'split_screen_viral',
    videoFormatType: 'reel',
    dailyFrequency: 2,
    scheduleTimeSlots: ['07:00', '17:30'],
    timezone: 'Europe/London (GMT)',
    language: 'en',
    targetDurationSec: 60, // 01 min reel
    targetDurationMinutes: 1,
    autoApprove: true,
    status: 'active',
    createdAt: '2026-08-20T08:00:00Z',
    stats: {
      totalGenerated: 64,
      approvedCount: 63,
      skippedCount: 1,
      avgEngagementRate: 9.2,
      lastGeneratedAt: 'Today, 04:00 AM',
      nextScheduledAt: 'Tomorrow, 07:00 AM'
    },
    connectedAccounts: {
      tiktok: { handle: '@apex.biohacks', connected: true, followers: '42.9K' },
      instagram: { handle: '@apexbiohack', connected: true, followers: '33.1K' }
    }
  },
  {
    id: 'proj-stoic-mindset',
    name: 'Iron Will Philosophy',
    description: 'Deep voiceover stoic discipline clips and Marcus Aurelius quotes formatted for cinematic storytelling.',
    platforms: ['tiktok', 'youtube', 'facebook'],
    accountType: 'creator',
    niche: 'motivation_mindset',
    videoStyle: 'cinematic_story',
    videoFormatType: 'reel',
    dailyFrequency: 1,
    scheduleTimeSlots: ['06:30'],
    timezone: 'America/New_York (EST)',
    language: 'en',
    targetDurationSec: 120, // 02 min reel
    targetDurationMinutes: 2,
    autoApprove: false,
    status: 'active',
    createdAt: '2026-08-22T11:20:00Z',
    stats: {
      totalGenerated: 32,
      approvedCount: 30,
      skippedCount: 2,
      avgEngagementRate: 14.8,
      lastGeneratedAt: 'Yesterday, 06:00 AM',
      nextScheduledAt: 'Tomorrow, 06:30 AM'
    },
    connectedAccounts: {
      tiktok: { handle: '@ironwill.stoic', connected: true, followers: '315.0K' },
      youtube: { handle: 'Iron Will Mindset', connected: true, followers: '180.2K' },
      facebook: { handle: 'Iron Will Media', connected: true, followers: '92.4K' }
    }
  },
  {
    id: 'proj-long-documentary',
    name: 'Silicon Empires Documentary',
    description: 'In-depth 30 to 60 minute comprehensive tech documentaries exploring the history and future of tech giants.',
    platforms: ['youtube', 'facebook'],
    accountType: 'brand',
    niche: 'business_startup',
    videoStyle: 'cinematic_story',
    videoFormatType: 'long_video',
    dailyFrequency: 1,
    scheduleTimeSlots: ['14:00'],
    timezone: 'America/New_York (EST)',
    language: 'en',
    targetDurationSec: 2400, // 40 min long video
    targetDurationMinutes: 40,
    autoApprove: false,
    status: 'active',
    createdAt: '2026-08-23T15:00:00Z',
    stats: {
      totalGenerated: 12,
      approvedCount: 12,
      skippedCount: 0,
      avgEngagementRate: 21.5,
      lastGeneratedAt: '3 days ago',
      nextScheduledAt: 'Tomorrow, 02:00 PM'
    },
    connectedAccounts: {
      youtube: { handle: 'Silicon Empires Docs', connected: true, followers: '450.0K' },
      facebook: { handle: 'Silicon Empires Network', connected: true, followers: '190.2K' }
    }
  }
];

export const SEED_QUEUED_VIDEOS: QueuedVideo[] = [
  {
    id: 'vid-adv-1',
    projectId: 'proj-tech-daily',
    projectName: 'FutureAI Daily Radar',
    platform: 'tiktok',
    scheduledFor: 'Tomorrow at 08:30 AM (in 18h 24m)',
    status: 'pending_approval',
    videoFormatType: 'reel',
    hook: 'This new AI model builds full production web apps in 60 seconds...',
    headline: 'AI Code Generators Just Hit Level 5 Autonomy',
    script: "Most engineers don't realize this yet, but software development just transformed overnight. The latest AI models can now scaffold complete backend APIs, configure live databases, and test their own UI in real-time. Here are the 3 workflows you need to master today before you get left behind in 2026.",
    captionText: "Automated coding just went from autocomplete to full autonomous deployment. Are you adapting or resisting? Drop your thoughts below 👇 #ai #techtrends #coding #softwareengineer #futuretech",
    hashtags: ['#ai', '#techtrends', '#coding', '#softwareengineer', '#futuretech'],
    durationSec: 120, // 02 min (Reel: 01 to 03 min)
    language: 'en',
    videoStyle: 'kinetic_typography',
    thumbnailGradient: 'from-cyan-950 via-slate-900 to-indigo-950',
    backgroundTheme: 'cyber_grid',
    audioTrack: {
      voice: 'Marcus (Deep Tech Punchy)',
      mood: 'Suspenseful & Urgent',
      musicTrack: 'Neon Pulse Beat (128 BPM)'
    },
    captionSegments: [
      { startSec: 0, endSec: 3.5, text: "This new AI model builds full production apps in 60 seconds." },
      { startSec: 3.5, endSec: 8.2, text: "Backend APIs, live databases, and responsive UI auto-configured." },
      { startSec: 8.2, endSec: 15.0, text: "Here are the top 3 developer workflows you must learn right now." },
      { startSec: 15.0, endSec: 25.0, text: "Comment 'TOOLS' to get the full automated prompt breakdown!" }
    ],
    metricsPrediction: {
      viralScore: 94,
      estViews: '180K - 450K',
      estShares: '3.4K'
    }
  },
  {
    id: 'vid-adv-long-1',
    projectId: 'proj-long-masterclass',
    projectName: 'AI Engineering Masterclass',
    platform: 'youtube',
    scheduledFor: 'Tomorrow at 11:00 AM (in 20h 54m)',
    status: 'pending_approval',
    videoFormatType: 'long_video',
    hook: 'Building a production-ready AI Agent from scratch with real-time tooling and database memory...',
    headline: 'Full Architecture Breakdown: Scalable AI Agent Mesh',
    script: "Welcome to this 25-minute deep masterclass on autonomous agent architecture. In this comprehensive session, we will unpack how to construct production-ready agentic loops, manage tool declarations, persist context with vector search, and eliminate hallucination loops with automated test harnesses.",
    captionText: "Master modern AI architecture with our complete 25-minute technical guide. Timestamps and repository links in the description! 💻 #aiengineering #softwarearchitecture #agenticai #webdev #deepdive",
    hashtags: ['#aiengineering', '#softwarearchitecture', '#agenticai', '#deepdive', '#youtube'],
    durationSec: 1500, // 25 min (Long Video: 01 to 60 min)
    language: 'en',
    videoStyle: 'faceless_explainer',
    thumbnailGradient: 'from-blue-950 via-slate-900 to-indigo-950',
    backgroundTheme: 'cyber_grid',
    audioTrack: {
      voice: 'Professor Eric (Authoritative Explainer)',
      mood: 'Deep Technical & Pedagogical',
      musicTrack: 'Focus Flow Ambient Electronics'
    },
    chapters: [
      { timestamp: '00:00', startSec: 0, title: 'Introduction & System Overview', summary: 'Understanding the problem statement and agentic architecture.' },
      { timestamp: '03:45', startSec: 225, title: 'Core Tool Execution Loop', summary: 'How the Antigravity engine coordinates schema validation.' },
      { timestamp: '09:30', startSec: 570, title: 'Vector Database & Memory Persistence', summary: 'Connecting Firestore & Cloud SQL for durable session context.' },
      { timestamp: '16:15', startSec: 975, title: 'Live Demonstration & Code Review', summary: 'Step-by-step walkthrough of the backend TypeScript implementation.' },
      { timestamp: '22:00', startSec: 1320, title: 'Deployment & Production Benchmarks', summary: 'Cost efficiency, latency optimizations, and final conclusions.' }
    ],
    captionSegments: [
      { startSec: 0, endSec: 4.5, text: "Welcome to this 25-minute masterclass on scalable AI Agent mesh architecture." },
      { startSec: 4.5, endSec: 10.0, text: "We will build a production-grade tool loop with persistent database memory." },
      { startSec: 10.0, endSec: 18.0, text: "Check out the chapters below to jump straight to specific implementation steps." }
    ],
    metricsPrediction: {
      viralScore: 98,
      estViews: '340K - 850K',
      estShares: '18.2K'
    }
  },
  {
    id: 'vid-adv-2',
    projectId: 'proj-wealth-growth',
    projectName: 'Compound Wealth Blueprint',
    platform: 'instagram',
    scheduledFor: 'Tomorrow at 09:15 AM (in 19h 09m)',
    status: 'pending_approval',
    videoFormatType: 'reel',
    hook: 'The 3 bank accounts you must set up before turning 30...',
    headline: 'The Automated Cash Flow Bucket System',
    script: "If all your income hits one single checking account, you are unconsciously leaking wealth. Wealthy individuals split every dollar into 3 dedicated buckets: The Operating Core, The High-Yield Buffer, and The Non-Negotiable Wealth Compounder. Let's break down the exact percentages in this 3-minute breakdown.",
    captionText: "Stop letting lifestyle creep destroy your compound interest. Follow the 3-bucket cash flow rule. Save this reel for your next payday! 📊 #wealth #personalfinance #investing #moneytips #compoundinterest",
    hashtags: ['#wealth', '#personalfinance', '#investing', '#moneytips', '#compoundinterest'],
    durationSec: 180, // 03 min (Reel: 01 to 03 min)
    language: 'en',
    videoStyle: 'faceless_explainer',
    thumbnailGradient: 'from-emerald-950 via-slate-900 to-teal-950',
    backgroundTheme: 'charts_gold',
    audioTrack: {
      voice: 'Sarah (Calm Financial Authority)',
      mood: 'Sophisticated & Inspiring',
      musicTrack: 'Lofi Ambient Chill (85 BPM)'
    },
    captionSegments: [
      { startSec: 0, endSec: 3.5, text: "The 3 bank accounts you must set up before turning thirty." },
      { startSec: 3.5, endSec: 8.0, text: "Never let your entire paycheck sit in one standard checking account." },
      { startSec: 8.0, endSec: 15.0, text: "Split into: Operating Core, Emergency Vault, and Compound Growth." },
      { startSec: 15.0, endSec: 22.0, text: "Save this reel and start automating your savings today." }
    ],
    metricsPrediction: {
      viralScore: 89,
      estViews: '95K - 220K',
      estShares: '5.1K'
    }
  },
  {
    id: 'vid-adv-3',
    projectId: 'proj-fitness-hacks',
    projectName: 'Apex Biohack Daily',
    platform: 'tiktok',
    scheduledFor: 'Tomorrow at 07:00 AM (in 16h 54m)',
    status: 'approved',
    videoFormatType: 'reel',
    hook: 'Never drink cold water first thing in the morning. Do this instead...',
    headline: 'The 60-Second Morning Hydration & Cortisol Reset',
    script: "When you wake up, your body is in an acute state of cellular dehydration. Chugging ice water shocks your vagus nerve. Instead, drink 500ml of room temperature water with 1 pinch of Celtic sea salt and a squeeze of lemon to ignite cellular ATP production.",
    captionText: "Simple biological shift that gives you clean caffeine-free energy. Try this for 7 days straight! ⚡ #biohacking #longevity #healthhacks #morningroutine #energyboost",
    hashtags: ['#biohacking', '#longevity', '#healthhacks', '#morningroutine', '#energyboost'],
    durationSec: 60, // 01 min (Reel: 01 to 03 min)
    language: 'en',
    videoStyle: 'split_screen_viral',
    thumbnailGradient: 'from-amber-950 via-slate-900 to-orange-950',
    backgroundTheme: 'macro_nature',
    audioTrack: {
      voice: 'David (Energetic Coach)',
      mood: 'Fast-Paced & High Energy',
      musicTrack: 'Drill Beat Momentum (140 BPM)'
    },
    captionSegments: [
      { startSec: 0, endSec: 3.0, text: "Never drink ice cold water first thing when you wake up." },
      { startSec: 3.0, endSec: 7.0, text: "Add a pinch of mineral salt and lemon to warm water instead." },
      { startSec: 7.0, endSec: 12.0, text: "It activates cellular electrolytes without spiking cortisol." },
      { startSec: 12.0, endSec: 18.0, text: "Double tap if you want tomorrow's 1-minute sleep protocol!" }
    ],
    metricsPrediction: {
      viralScore: 96,
      estViews: '320K - 700K',
      estShares: '8.9K'
    }
  },
  {
    id: 'vid-adv-long-2',
    projectId: 'proj-long-documentary',
    projectName: 'Silicon Empires Documentary',
    platform: 'youtube',
    scheduledFor: 'Tomorrow at 02:00 PM (in 23h 54m)',
    status: 'pending_approval',
    videoFormatType: 'long_video',
    hook: 'How a 3-person team outcompeted a billion-dollar monopoly in 18 months...',
    headline: 'The Guerilla Software Playbook: Silicon Empires Ep. 4',
    script: "In this 45-minute documentary investigation, we examine the untold story of how lean autonomous engineering teams dismantled legacy SaaS pricing models and ushered in the era of AI-native software creation.",
    captionText: "Ep 4: The Guerilla Software Playbook. An in-depth 45-minute documentary exploring the modern software revolution. 🎬 #documentary #startups #techhistory #business #youtube",
    hashtags: ['#documentary', '#startups', '#techhistory', '#business', '#youtube'],
    durationSec: 2700, // 45 min (Long Video: 01 to 60 min)
    language: 'en',
    videoStyle: 'cinematic_story',
    thumbnailGradient: 'from-stone-950 via-neutral-900 to-slate-950',
    backgroundTheme: 'macro_nature',
    audioTrack: {
      voice: 'Eldridge (Deep Baritone Voice)',
      mood: 'Profound & Resonant',
      musicTrack: 'Cinematic Orchestral Drone'
    },
    chapters: [
      { timestamp: '00:00', startSec: 0, title: 'The Fall of Legacy SaaS', summary: 'How bloated software pricing created a historic vulnerability.' },
      { timestamp: '08:30', startSec: 510, title: 'The 3-Person Breakthrough', summary: 'Building with autonomous agents instead of 50 engineers.' },
      { timestamp: '19:45', startSec: 1185, title: 'Distribution Warfare & Viral Loops', summary: 'Scaling organic reach across short and long form channels.' },
      { timestamp: '32:10', startSec: 1930, title: 'The Counter-Attack from Silicon Valley', summary: 'How legacy giants attempted to protect their market share.' },
      { timestamp: '41:00', startSec: 2460, title: 'The Future of Autonomous Commerce', summary: 'Predictions for the 2026-2030 software landscape.' }
    ],
    captionSegments: [
      { startSec: 0, endSec: 5.0, text: "In this 45-minute documentary, we uncover how a 3-person team disrupted an empire." },
      { startSec: 5.0, endSec: 12.0, text: "Explore the complete timeline, strategic maneuvers, and technological breakthroughs." }
    ],
    metricsPrediction: {
      viralScore: 99,
      estViews: '650K - 1.8M',
      estShares: '29.4K'
    }
  },
  {
    id: 'vid-adv-5',
    projectId: 'proj-stoic-mindset',
    projectName: 'Iron Will Philosophy',
    platform: 'tiktok',
    scheduledFor: 'Tomorrow at 06:30 AM (in 16h 24m)',
    status: 'pending_approval',
    videoFormatType: 'reel',
    hook: 'You suffer more in imagination than in reality...',
    headline: 'Seneca’s Remedy for Overthinking & Anxiety',
    script: "The Roman philosopher Seneca wrote: 'We are more often frightened than hurt; and we suffer more from imagination than from reality.' Whenever dread paralyzes you, ask yourself: Is this happening right now, or is your mind generating ghosts? Watch this 2-minute stoic meditation.",
    captionText: "Master your internal dialogue. Stoicism isn't emotionless—it is mastery of judgment. ⚔️ #stoicism #mindset #philosophy #seneca #discipline",
    hashtags: ['#stoicism', '#mindset', '#philosophy', '#seneca', '#discipline'],
    durationSec: 120, // 02 min (Reel: 01 to 03 min)
    language: 'en',
    videoStyle: 'cinematic_story',
    thumbnailGradient: 'from-stone-950 via-neutral-900 to-slate-950',
    backgroundTheme: 'marble_statue',
    audioTrack: {
      voice: 'Eldridge (Deep Baritone Voice)',
      mood: 'Profound & Resonant',
      musicTrack: 'Ancient Strings & Drone (60 BPM)'
    },
    captionSegments: [
      { startSec: 0, endSec: 4.0, text: "You suffer more in imagination than you ever do in reality." },
      { startSec: 4.0, endSec: 9.0, text: "Seneca warned us 2,000 years ago about the traps of overthinking." },
      { startSec: 9.0, endSec: 15.0, text: "Focus entirely on the present moment that is within your power." },
      { startSec: 15.0, endSec: 22.0, text: "Follow for your daily morning stoic reminder." }
    ],
    metricsPrediction: {
      viralScore: 97,
      estViews: '450K - 1.1M',
      estShares: '16.5K'
    }
  }
];
