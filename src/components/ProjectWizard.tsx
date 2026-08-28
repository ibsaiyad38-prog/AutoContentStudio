import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Check, 
  Sliders, 
  Layers, 
  Clock, 
  Globe, 
  ArrowRight, 
  ArrowLeft,
  ChevronLeft,
  CheckCircle2, 
  Plus, 
  Trash2, 
  Smartphone, 
  HelpCircle,
  Link as LinkIcon,
  ShieldCheck,
  Zap,
  Wand2,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { 
  SocialPlatform, 
  AccountType, 
  ContentNiche, 
  VideoStyle, 
  VideoFormatType,
  Project 
} from '../types';
import { PLATFORM_INFO, NICHE_INFO, VIDEO_STYLES } from '../data/mockData';
import { LANGUAGES } from '../data/languages';

interface ProjectWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onProjectCreated: (newProject: Project) => void;
}

export const ProjectWizard: React.FC<ProjectWizardProps> = ({
  isOpen,
  onClose,
  onProjectCreated,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiGeneratingIdea, setAiGeneratingIdea] = useState(false);

  // Form State
  const [projectName, setProjectName] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>(['tiktok', 'instagram']);
  const [accountType, setAccountType] = useState<AccountType>('creator');
  const [niche, setNiche] = useState<ContentNiche>('tech_ai');
  const [videoStyle, setVideoStyle] = useState<VideoStyle>('kinetic_typography');
  const [language, setLanguage] = useState('en');
  
  // Video Format & Duration State
  const [videoFormatType, setVideoFormatType] = useState<VideoFormatType>('reel');
  const [targetDurationMinutes, setTargetDurationMinutes] = useState<number>(2); // 1-3 for reel, 1-60 for long video
  const [customPrompt, setCustomPrompt] = useState('');
  
  // Frequency & Automation Setup
  const [dailyFrequency, setDailyFrequency] = useState<number>(3);
  const [timeSlots, setTimeSlots] = useState<string[]>(['08:30', '13:15', '19:45']);
  const [timezone, setTimezone] = useState('America/New_York (EST)');
  const [autoApprove, setAutoApprove] = useState(false);

  // Connected accounts handles
  const [platformHandles, setPlatformHandles] = useState<{ [key in SocialPlatform]?: string }>({
    youtube: '@AutoContentStudioHQ',
    tiktok: '@autocontent.ai',
    instagram: '@autocontent_daily',
    facebook: 'AutoContentStudioPage',
    twitter: '@autocontent_app',
    linkedin: 'company/autocontent-ai',
    threads: '@autocontent_threads',
    pinterest: '@AutoContentPins',
    snapchat: '@autocontentsnap',
    twitch: 'AutoContentLive',
    reddit: 'u/AutoContent_Official',
    telegram: '@AutoContentRadarBot',
    whatsapp: 'AutoContent Updates Channel',
    discord: 'AutoContent Announcements'
  });

  const [platformFilter, setPlatformFilter] = useState<'all' | 'video' | 'feed' | 'community' | 'broadcast'>('all');

  if (!isOpen) return null;

  const togglePlatform = (p: SocialPlatform) => {
    if (selectedPlatforms.includes(p)) {
      if (selectedPlatforms.length > 1) {
        setSelectedPlatforms(selectedPlatforms.filter((item) => item !== p));
      }
    } else {
      setSelectedPlatforms([...selectedPlatforms, p]);
    }
  };

  const handleSelectAllPlatforms = () => {
    setSelectedPlatforms(Object.keys(PLATFORM_INFO) as SocialPlatform[]);
  };

  const handleSelectVideoPlatforms = () => {
    setSelectedPlatforms(['youtube', 'tiktok', 'instagram', 'facebook', 'snapchat', 'twitch']);
  };

  const handleFormatTypeChange = (newType: VideoFormatType) => {
    setVideoFormatType(newType);
    if (newType === 'reel') {
      setTargetDurationMinutes(2); // default 2 min reel
      if (!selectedPlatforms.includes('tiktok') && !selectedPlatforms.includes('instagram')) {
        setSelectedPlatforms(['tiktok', 'instagram']);
      }
    } else {
      setTargetDurationMinutes(15); // default 15 min long video
      if (!selectedPlatforms.includes('youtube')) {
        setSelectedPlatforms(['youtube', 'linkedin']);
      }
    }
  };

  const handleFrequencyChange = (newFreq: number) => {
    const clamped = Math.max(1, Math.min(8, newFreq));
    setDailyFrequency(clamped);

    // Auto-generate distributed time slots
    const baseHours = [8, 12, 16, 19, 21, 10, 14, 18];
    const newSlots = Array.from({ length: clamped }, (_, i) => {
      const h = baseHours[i % baseHours.length].toString().padStart(2, '0');
      const m = (i * 15 % 60).toString().padStart(2, '0');
      return `${h}:${m}`;
    }).sort();
    setTimeSlots(newSlots);
  };

  const currentDurationSec = targetDurationMinutes * 60;

  // AI Magic Autocomplete using server-side Gemini
  const handleGenerateAiIdeas = async () => {
    setAiGeneratingIdea(true);
    try {
      const response = await fetch('/api/ai/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: selectedPlatforms[0],
          niche: NICHE_INFO[niche].label,
          style: VIDEO_STYLES[videoStyle].label,
          videoFormatType,
          durationSec: currentDurationSec,
          targetDurationMinutes,
          language: LANGUAGES[language]?.name || 'English',
          customPrompt: customPrompt || `${videoFormatType === 'long_video' ? 'Deep-dive masterclass' : 'Viral high-retention reel'} for ${NICHE_INFO[niche].label}`,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (!projectName) {
          setProjectName(`${NICHE_INFO[niche].label.split(' ')[0]} ${videoFormatType === 'long_video' ? 'Masterclass' : 'Radar'}`);
        }
        if (data.hook) {
          setCustomPrompt(data.hook);
        }
        if (data.caption && !projectDesc) {
          setProjectDesc(data.caption.slice(0, 120));
        }
      }
    } catch (err) {
      console.error('Failed to generate AI ideas:', err);
    } finally {
      setAiGeneratingIdea(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        name: projectName || `${NICHE_INFO[niche].label} ${videoFormatType === 'long_video' ? 'Deep Dive' : 'Radar'}`,
        description: projectDesc || `Autonomous ${videoFormatType === 'long_video' ? 'long-form video' : 'reel'} generation for ${NICHE_INFO[niche].label}.`,
        platforms: selectedPlatforms,
        accountType,
        niche,
        videoStyle,
        videoFormatType,
        dailyFrequency,
        scheduleTimeSlots: timeSlots,
        timezone,
        language,
        targetDurationSec: currentDurationSec,
        targetDurationMinutes,
        autoApprove,
        customPrompt,
        connectedAccounts: selectedPlatforms.reduce((acc, p) => {
          acc[p] = {
            handle: platformHandles[p] || `@${p}_channel`,
            connected: true,
            followers: '15.4K',
          };
          return acc;
        }, {} as any),
      };

      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        onProjectCreated(data.project);
        onClose();
      } else {
        throw new Error('Failed to create project on server');
      }
    } catch (error) {
      console.error('Project creation failed:', error);
      // Fallback local creation
      const localProject: Project = {
        id: `proj-${Date.now().toString(36)}`,
        name: projectName || `${NICHE_INFO[niche].label} ${videoFormatType === 'long_video' ? 'Deep Dive' : 'Radar'}`,
        description: projectDesc || `Autonomous ${videoFormatType === 'long_video' ? 'long-form' : 'short-form'} video generation.`,
        platforms: selectedPlatforms,
        accountType,
        niche,
        videoStyle,
        videoFormatType,
        dailyFrequency,
        scheduleTimeSlots: timeSlots,
        timezone,
        language,
        targetDurationSec: currentDurationSec,
        targetDurationMinutes,
        autoApprove,
        status: 'active',
        createdAt: new Date().toISOString(),
        stats: {
          totalGenerated: 1,
          approvedCount: autoApprove ? 1 : 0,
          skippedCount: 0,
          avgEngagementRate: 9.4,
          lastGeneratedAt: 'Just now',
          nextScheduledAt: `Tomorrow, ${timeSlots[0] || '09:00'}`,
        },
        connectedAccounts: {
          tiktok: { handle: '@creator_hub', connected: true, followers: '12K' },
        },
      };
      onProjectCreated(localProject);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/75 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div 
        className="relative w-full max-w-4xl max-h-[calc(100vh-1rem)] sm:max-h-[calc(100vh-2rem)] md:max-h-[calc(100vh-3rem)] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-white my-auto transition-all"
        id="generate-project-modal-container"
      >
        
        {/* Modal Header */}
        <div className="shrink-0 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-850 px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3">
            {step > 1 ? (
              <button
                type="button"
                id="header-wizard-back-btn"
                onClick={() => setStep((step - 1) as any)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-750 transition-colors shadow-xs shrink-0"
                title={`Back to Step ${step - 1}`}
              >
                <ArrowLeft className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <span className="hidden sm:inline">Back</span>
              </button>
            ) : null}

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shrink-0">
              <Wand2 className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-['Space_Grotesk'] text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Generate Your Project
                </h2>
                {step > 1 && (
                  <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    Step {step} of 4
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Configure platforms, accounts, content styles, and daily automation frequency
              </p>
            </div>
          </div>

          <button
            id="close-wizard-modal-btn"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:text-slate-300 hover:text-slate-900 transition-colors"
            title="Close Wizard"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step Progression Bar */}
        <div className="shrink-0 grid grid-cols-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-850/50 text-xs font-semibold overflow-x-auto">
          {[
            { num: 1, title: 'Platforms & Accounts' },
            { num: 2, title: 'Niche & Identity' },
            { num: 3, title: 'AI Content Style' },
            { num: 4, title: 'Daily Automation' },
          ].map((s) => (
            <button
              key={s.num}
              id={`wizard-step-tab-${s.num}`}
              onClick={() => setStep(s.num as any)}
              className={`flex items-center justify-center gap-2 py-3 px-2 border-b-2 transition-all ${
                step === s.num
                  ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold'
                  : step > s.num
                  ? 'border-emerald-600/60 text-emerald-700 dark:text-emerald-400 font-semibold'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                step === s.num 
                  ? 'bg-indigo-600 text-white' 
                  : step > s.num 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}>
                {step > s.num ? <Check className="h-3 w-3 stroke-[3]" /> : s.num}
              </span>
              <span className="hidden sm:inline">{s.title}</span>
            </button>
          ))}
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0 overflow-hidden">
          
          {/* STEP 1: SOCIAL MEDIA PLATFORMS & CONNECTED ACCOUNTS */}
          {step === 1 && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Select Social Media Platforms</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Choose from 14 connected social channels. Content will be auto-formatted for each network.
                  </p>
                </div>

                {/* Quick actions */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSelectAllPlatforms}
                    className="rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
                  >
                    Select All (14)
                  </button>
                  <button
                    type="button"
                    onClick={handleSelectVideoPlatforms}
                    className="rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-750"
                  >
                    Video Presets (6)
                  </button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-100 dark:border-slate-800">
                {[
                  { id: 'all', label: 'All (14)' },
                  { id: 'video', label: '🎥 Video & Shorts' },
                  { id: 'feed', label: '📱 Feeds & Micro-Posts' },
                  { id: 'broadcast', label: '⚡ Broadcasts' },
                  { id: 'community', label: '💬 Communities' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPlatformFilter(tab.id as any)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      platformFilter === tab.id
                        ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-750'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Platform Selector Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {(Object.keys(PLATFORM_INFO) as SocialPlatform[])
                  .filter((pKey) => platformFilter === 'all' || PLATFORM_INFO[pKey].category === platformFilter)
                  .map((pKey) => {
                  const p = PLATFORM_INFO[pKey];
                  const isSelected = selectedPlatforms.includes(pKey);
                  return (
                    <div
                      key={pKey}
                      id={`platform-select-card-${pKey}`}
                      onClick={() => togglePlatform(pKey)}
                      className={`group relative cursor-pointer rounded-xl border p-3.5 transition-all shadow-xs ${
                        isSelected
                          ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <div 
                            className="flex h-8 w-8 items-center justify-center rounded-lg font-bold text-xs"
                            style={{ backgroundColor: `${p.color}20`, color: p.color }}
                          >
                            {p.name.slice(0, 2)}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{p.name}</h4>
                            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{p.aspectRatio} Ratio</span>
                          </div>
                        </div>
                        <div className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                        }`}>
                          {isSelected && <Check className="h-3 w-3" />}
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mb-1">
                        {p.description}
                      </p>

                      {/* Account Connection Simulation Field */}
                      {isSelected && (
                        <div className="mt-2.5 pt-2.5 border-t border-indigo-100 dark:border-indigo-900/60" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-between text-[11px] mb-1">
                            <span className="text-indigo-700 dark:text-indigo-300 font-semibold flex items-center gap-1">
                              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                              Account Handle / ID
                            </span>
                            <span className="text-emerald-700 dark:text-emerald-300 text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                              Connected
                            </span>
                          </div>
                          <input
                            type="text"
                            value={platformHandles[pKey] || ''}
                            onChange={(e) => setPlatformHandles({ ...platformHandles, [pKey]: e.target.value })}
                            placeholder="@yourhandle"
                            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none shadow-xs"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Account Type Connection */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Account Archetype & Goal
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { type: 'creator', label: 'Content Creator', desc: 'Max viral reach & follower growth' },
                    { type: 'brand', label: 'E-Commerce / Brand', desc: 'Product spotlights & conversions' },
                    { type: 'agency', label: 'Marketing Agency', desc: 'Multi-client high volume pipeline' },
                    { type: 'saas', label: 'SaaS / Tech Startup', desc: 'Feature demos & software authority' },
                    { type: 'educator', label: 'Educator / Coach', desc: 'Course teasers & value lessons' },
                    { type: 'personal', label: 'Personal Brand', desc: 'Thought leadership & stories' },
                  ].map((acc) => (
                    <button
                      key={acc.type}
                      type="button"
                      id={`account-type-${acc.type}`}
                      onClick={() => setAccountType(acc.type as AccountType)}
                      className={`flex flex-col text-left p-3 rounded-xl border transition-all ${
                        accountType === acc.type
                          ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/40 text-slate-900 dark:text-white shadow-xs'
                          : 'border-slate-200 dark:border-slate-750 bg-white dark:bg-slate-850 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="text-xs font-bold text-slate-900 dark:text-white">{acc.label}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{acc.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: NICHE & IDENTITY */}
          {step === 2 && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 animate-fade-in">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Define Project Niche & Name</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Choose the primary algorithmic content vertical for automated video topic discovery.
                  </p>
                </div>
                <button
                  type="button"
                  id="wizard-step2-back-link"
                  onClick={() => setStep(1)}
                  className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Step 1</span>
                </button>
              </div>

              {/* Project Name & Description */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Project / Campaign Name
                  </label>
                  <input
                    type="text"
                    id="wizard-project-name-input"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="e.g., Future AI Daily Radar"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-750 focus:border-indigo-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Target Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    id="wizard-language-select"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-750 focus:border-indigo-500 focus:outline-none"
                  >
                    {Object.values(LANGUAGES).map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.flag} {l.name} ({l.nativeName})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Niche Grid */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                  Select Viral Content Niche
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {(Object.keys(NICHE_INFO) as ContentNiche[]).map((nKey) => {
                    const n = NICHE_INFO[nKey];
                    const isSelected = niche === nKey;
                    return (
                      <button
                        key={nKey}
                        type="button"
                        id={`niche-card-${nKey}`}
                        onClick={() => setNiche(nKey)}
                        className={`flex flex-col text-left p-3.5 rounded-xl border transition-all ${
                          isSelected
                            ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-xs'
                            : 'border-slate-200 dark:border-slate-750 bg-white dark:bg-slate-850 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xl">{n.emoji}</span>
                          {isSelected && <Check className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />}
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{n.label}</h4>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">{n.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Suggested Hook Preview */}
              <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/30 p-3.5 flex items-start gap-3">
                <Zap className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">
                    Sample Automated Hook for {NICHE_INFO[niche].label}:
                  </span>
                  <p className="text-xs text-slate-800 dark:text-slate-200 font-medium italic mt-0.5">
                    "{NICHE_INFO[niche].suggestedHook}"
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: AI CONTENT STYLE & GENERATOR PROMPT */}
          {step === 3 && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 animate-fade-in">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">AI Content Style & Blueprint</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Configure visual templates, video pacing, and seed prompts with Gemini intelligence.
                  </p>
                </div>
                <button
                  type="button"
                  id="wizard-step3-back-link"
                  onClick={() => setStep(2)}
                  className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Step 2</span>
                </button>
              </div>

              {/* Video Styles Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2.5">
                  Visual Generation Theme
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(Object.keys(VIDEO_STYLES) as VideoStyle[]).map((vKey) => {
                    const s = VIDEO_STYLES[vKey];
                    const isSelected = videoStyle === vKey;
                    return (
                      <button
                        key={vKey}
                        type="button"
                        id={`style-card-${vKey}`}
                        onClick={() => setVideoStyle(vKey)}
                        className={`flex flex-col text-left p-3.5 rounded-xl border transition-all ${
                          isSelected
                            ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-xs'
                            : 'border-slate-200 dark:border-slate-750 bg-white dark:bg-slate-850 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">{s.label}</span>
                          <span className="text-[9px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-1.5 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                            {s.visualBadge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">{s.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Video Format & Target Duration Architecture */}
              <div className="space-y-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-850/60 p-4">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Video Format & Target Duration
                  </label>
                  <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2 py-0.5 rounded-full">
                    {videoFormatType === 'reel' ? '📱 01 to 03 Minute Reel' : '🎬 01 to 60 Minute Long Video'}
                  </span>
                </div>

                {/* Format Type Segmented Switcher */}
                <div className="grid grid-cols-2 gap-2 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-xl">
                  <button
                    type="button"
                    id="wizard-format-reel-btn"
                    onClick={() => handleFormatTypeChange('reel')}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                      videoFormatType === 'reel'
                        ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Smartphone className="h-4 w-4" />
                    <span>Reel / Short Video (01–03 min)</span>
                  </button>

                  <button
                    type="button"
                    id="wizard-format-long-btn"
                    onClick={() => handleFormatTypeChange('long_video')}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                      videoFormatType === 'long_video'
                        ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Layers className="h-4 w-4" />
                    <span>Long Video (01–60 min)</span>
                  </button>
                </div>

                {/* Duration Controls depending on Format */}
                {videoFormatType === 'reel' ? (
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                      <span>Select Target Reel Length (01 to 03 Minutes):</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 shadow-2xs">
                        {targetDurationMinutes.toString().padStart(2, '0')}:00 Min ({targetDurationMinutes * 60}s)
                      </span>
                    </div>

                    {/* Quick Presets for Reel */}
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { min: 1, sec: 60, label: '01 Minute', desc: 'Fast High-Impact Hook' },
                        { min: 2, sec: 120, label: '02 Minutes', desc: 'Balanced Storytelling' },
                        { min: 3, sec: 180, label: '03 Minutes', desc: 'Deep-Dive Short Breakdown' },
                      ].map((dur) => (
                        <button
                          key={dur.min}
                          type="button"
                          id={`reel-dur-preset-${dur.min}`}
                          onClick={() => setTargetDurationMinutes(dur.min)}
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            targetDurationMinutes === dur.min
                              ? 'border-indigo-600 bg-indigo-600 text-white font-bold shadow-xs'
                              : 'border-slate-200 dark:border-slate-750 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 hover:text-slate-900 dark:hover:text-white shadow-xs'
                          }`}
                        >
                          <div className="text-xs font-bold">{dur.label}</div>
                          <div className={`text-[10px] mt-0.5 ${targetDurationMinutes === dur.min ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                            {dur.desc}
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Fine-grained slider 1 to 3 min */}
                    <div className="flex items-center gap-3 pt-1">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">01m</span>
                      <input
                        type="range"
                        id="wizard-reel-duration-slider"
                        min={1}
                        max={3}
                        step={1}
                        value={targetDurationMinutes}
                        onChange={(e) => setTargetDurationMinutes(Number(e.target.value))}
                        className="w-full accent-indigo-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                      />
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">03m</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                      <span>Select Target Long Video Length (01 to 60 Minutes):</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 shadow-2xs">
                        {targetDurationMinutes.toString().padStart(2, '0')}:00 Min ({(targetDurationMinutes * 60).toLocaleString()}s)
                      </span>
                    </div>

                    {/* Quick Presets for Long Video */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {[
                        { min: 5, label: '05 Min' },
                        { min: 10, label: '10 Min' },
                        { min: 15, label: '15 Min' },
                        { min: 30, label: '30 Min' },
                        { min: 45, label: '45 Min' },
                        { min: 60, label: '60 Min' },
                      ].map((dur) => (
                        <button
                          key={dur.min}
                          type="button"
                          id={`long-dur-preset-${dur.min}`}
                          onClick={() => setTargetDurationMinutes(dur.min)}
                          className={`p-2 rounded-xl border text-center transition-all ${
                            targetDurationMinutes === dur.min
                              ? 'border-indigo-600 bg-indigo-600 text-white font-bold shadow-xs'
                              : 'border-slate-200 dark:border-slate-750 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 hover:text-slate-900 dark:hover:text-white shadow-xs'
                          }`}
                        >
                          <div className="text-xs font-bold">{dur.label}</div>
                        </button>
                      ))}
                    </div>

                    {/* Stepper & Slider 1 to 60 min */}
                    <div className="flex items-center gap-3 pt-1">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">01m</span>
                      <input
                        type="range"
                        id="wizard-long-duration-slider"
                        min={1}
                        max={60}
                        step={1}
                        value={targetDurationMinutes}
                        onChange={(e) => setTargetDurationMinutes(Number(e.target.value))}
                        className="w-full accent-indigo-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                      />
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">60m</span>
                    </div>

                    {/* Chapter Outline feature callout */}
                    <div className="rounded-xl border border-indigo-100 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/30 p-2.5 flex items-center justify-between text-xs text-indigo-900 dark:text-indigo-200">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                        <span>Includes automated multi-chapter timestamps and structured educational outline.</span>
                      </div>
                      <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                        {Math.max(3, Math.min(8, Math.round(targetDurationMinutes / 5)))} Chapters
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Custom Prompt with AI Assistant */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Custom Prompt or Specific Angle (Optional)
                  </label>
                  <button
                    type="button"
                    id="wizard-ai-autofill-btn"
                    onClick={handleGenerateAiIdeas}
                    disabled={aiGeneratingIdea}
                    className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors disabled:opacity-50"
                  >
                    <Sparkles className={`h-3.5 w-3.5 ${aiGeneratingIdea ? 'animate-spin' : ''}`} />
                    <span>{aiGeneratingIdea ? 'Thinking with Gemini...' : 'AI Auto-Suggest Hook'}</span>
                  </button>
                </div>
                <textarea
                  id="wizard-custom-prompt-input"
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  rows={3}
                  placeholder="e.g. Focus on high-retention contrarian advice, punchy numbers, and a direct comment-trigger call to action..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-750 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 4: DAILY AUTOMATION & FREQUENCY COUNTERS */}
          {step === 4 && (
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 animate-fade-in">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Daily Output Frequency & Schedule</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Set how many videos AutoContent Studio produces daily and configure 24-hour advance preview approvals.
                </p>
              </div>

              {/* Frequency Counter Box */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 p-5 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                      Daily Output Frequency
                    </span>
                    <h4 className="text-2xl font-['Space_Grotesk'] font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {dailyFrequency} Automated Posts / Day
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Generates ~{dailyFrequency * 30} viral short-form videos per month across all connected channels.
                    </p>
                  </div>

                  {/* Interactive Counter Stepper */}
                  <div className="flex items-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1.5 shadow-xs self-start sm:self-auto">
                    <button
                      type="button"
                      id="freq-decrement-btn"
                      onClick={() => handleFrequencyChange(dailyFrequency - 1)}
                      disabled={dailyFrequency <= 1}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-40 transition-colors font-bold text-base"
                    >
                      -
                    </button>

                    <div className="px-3 text-center">
                      <span className="font-mono text-xl font-bold text-indigo-600 dark:text-indigo-400">{dailyFrequency}</span>
                      <span className="block text-[9px] text-slate-500 dark:text-slate-400 uppercase font-semibold">per day</span>
                    </div>

                    <button
                      type="button"
                      id="freq-increment-btn"
                      onClick={() => handleFrequencyChange(dailyFrequency + 1)}
                      disabled={dailyFrequency >= 8}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition-colors font-bold text-base"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Range slider for frequency */}
                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <input
                    type="range"
                    min={1}
                    max={8}
                    step={1}
                    value={dailyFrequency}
                    onChange={(e) => handleFrequencyChange(parseInt(e.target.value))}
                    id="wizard-frequency-slider"
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-700 accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
                    <span>1 Post/day (Conservative)</span>
                    <span>3 Posts/day (Recommended)</span>
                    <span>8 Posts/day (Hyper-Growth)</span>
                  </div>
                </div>
              </div>

              {/* Time Slots & Timezone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Daily Scheduled Dispatch Windows
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((slot, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1.5 rounded-lg border border-indigo-200 dark:border-indigo-900 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                      >
                        <Clock className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">{slot}</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Slot {idx + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Target Audience Timezone
                  </label>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    id="wizard-timezone-select"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs text-slate-900 dark:text-white shadow-xs focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="America/New_York (EST)">America/New_York (EST)</option>
                    <option value="America/Los_Angeles (PST)">America/Los_Angeles (PST)</option>
                    <option value="America/Chicago (CST)">America/Chicago (CST)</option>
                    <option value="Europe/London (GMT)">Europe/London (GMT)</option>
                    <option value="Europe/Paris (CET)">Europe/Paris (CET)</option>
                    <option value="Asia/Tokyo (JST)">Asia/Tokyo (JST)</option>
                    <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST)</option>
                  </select>
                </div>
              </div>

              {/* Auto-Approval vs 24h Advance Preview Switch */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>24-Hour Advance Preview Requirement</span>
                      <span className="rounded bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                        Default Mode
                      </span>
                    </h5>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      Videos appear in your <strong>Daily Preview Queue 24 hours in advance</strong>. You can approve, skip, or regenerate them before they are posted.
                    </p>
                  </div>

                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input
                      type="checkbox"
                      checked={autoApprove}
                      onChange={(e) => setAutoApprove(e.target.checked)}
                      id="wizard-auto-approve-toggle"
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>
                <div className="mt-2 text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                  {autoApprove 
                    ? '⚡ Full Autopilot: Videos will auto-publish without requiring manual approval.' 
                    : '🛡️ Safe Mode: Videos will wait for your 1-click approval in the 24h Daily Preview queue.'}
                </div>
              </div>

            </div>
          )}

          {/* Fixed Sticky Modal Footer Controls */}
          <div className="shrink-0 border-t border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3.5 bg-slate-50/90 dark:bg-slate-850/90 flex items-center justify-between backdrop-blur-xs">
            {step > 1 ? (
              <button
                type="button"
                id="wizard-prev-step-btn"
                onClick={() => setStep((step - 1) as any)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors shadow-xs"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                id="wizard-next-step-btn"
                onClick={() => setStep((step + 1) as any)}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition-all active:scale-95"
              >
                <span>Continue to {step === 1 ? 'Niche' : step === 2 ? 'Content Style' : 'Automation'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                id="wizard-submit-deploy-btn"
                disabled={isSubmitting}
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition-all active:scale-95 disabled:opacity-50"
              >
                <Zap className="h-4 w-4" />
                <span>{isSubmitting ? 'Deploying Engine...' : 'Deploy Automation Project'}</span>
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
};
