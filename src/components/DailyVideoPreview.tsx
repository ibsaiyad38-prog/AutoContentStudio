import React, { useState } from 'react';
import { 
  Clock, 
  CheckCircle2, 
  XCircle, 
  RotateCw, 
  Play, 
  Sparkles, 
  Filter, 
  Calendar, 
  Flame, 
  Eye, 
  Share2, 
  Volume2, 
  Smartphone, 
  Layers, 
  Check, 
  AlertCircle,
  HelpCircle,
  TrendingUp,
  MessageSquarePlus,
  Radio,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QueuedVideo, SocialPlatform, VideoStatus, VideoFormatType } from '../types';
import { PLATFORM_INFO, formatDurationDisplay, formatDurationBadge } from '../data/mockData';

interface DailyVideoPreviewProps {
  queue: QueuedVideo[];
  onApprove: (id: string) => void;
  onSkip: (id: string) => void;
  onRegenerate: (id: string, feedback?: string) => Promise<void>;
  onInspectVideo: (video: QueuedVideo) => void;
  onApproveAll: () => void;
}

export const DailyVideoPreview: React.FC<DailyVideoPreviewProps> = ({
  queue,
  onApprove,
  onSkip,
  onRegenerate,
  onInspectVideo,
  onApproveAll,
}) => {
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [formatFilter, setFormatFilter] = useState<'all' | 'reel' | 'long_video'>('all');
  const [regeneratingId, setRegeneratingId] = useState<string | null>(null);
  const [regenModalVideo, setRegenModalVideo] = useState<QueuedVideo | null>(null);
  const [regenFeedback, setRegenFeedback] = useState<string>('');

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#6366f1', '#a855f7', '#06b6d4', '#10b981'],
      });
    } catch (e) {
      // safe fallback
    }
  };

  const handleApproveWithEffect = (id: string) => {
    onApprove(id);
    triggerConfetti();
  };

  const handleOpenRegenModal = (video: QueuedVideo) => {
    setRegenModalVideo(video);
    setRegenFeedback('');
  };

  const handleConfirmRegenerate = async () => {
    if (!regenModalVideo) return;
    const id = regenModalVideo.id;
    setRegenModalVideo(null);
    setRegeneratingId(id);
    try {
      await onRegenerate(id, regenFeedback);
    } finally {
      setRegeneratingId(null);
    }
  };

  const filteredQueue = queue.filter((v) => {
    if (platformFilter !== 'all' && v.platform !== platformFilter) return false;
    if (statusFilter !== 'all' && v.status !== statusFilter) return false;
    if (formatFilter !== 'all') {
      const vFormat = v.videoFormatType || (v.durationSec > 180 ? 'long_video' : 'reel');
      if (vFormat !== formatFilter) return false;
    }
    return true;
  });

  const pendingCount = queue.filter((v) => v.status === 'pending_approval').length;
  const approvedCount = queue.filter((v) => v.status === 'approved').length;
  const reelCount = queue.filter((v) => (v.videoFormatType || (v.durationSec > 180 ? 'long_video' : 'reel')) === 'reel').length;
  const longCount = queue.filter((v) => (v.videoFormatType || (v.durationSec > 180 ? 'long_video' : 'reel')) === 'long_video').length;

  return (
    <section id="daily-preview-section" className="py-12 border-b border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B0F19] transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with 24h Advance Notice Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-ping" />
              <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                24-Hour Advance Preview Engine
              </span>
            </div>
            <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Daily Video Preview Pipeline
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
              Inspect tomorrow's automatically scheduled reels (01–03m) and long videos (01–60m) 24 hours ahead of broadcast. Approve, skip, or regenerate scripts with Gemini AI.
            </p>
          </div>

          {/* Quick Actions & Counter */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs shadow-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Queue Status:</span>
              <span className="font-bold text-indigo-700 dark:text-indigo-300">{pendingCount} Pending</span>
              <span className="text-slate-300 dark:text-slate-600">/</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">{approvedCount} Approved</span>
            </div>

            {pendingCount > 0 && (
              <button
                id="approve-all-queue-btn"
                onClick={() => {
                  onApproveAll();
                  triggerConfetti();
                }}
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 dark:hover:bg-emerald-500 transition-all active:scale-95"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Approve All ({pendingCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
          
          {/* Status Tabs & Format Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              {[
                { key: 'all', label: `All (${queue.length})` },
                { key: 'pending_approval', label: `Pending (${pendingCount})` },
                { key: 'approved', label: `Approved (${approvedCount})` },
              ].map((st) => (
                <button
                  key={st.key}
                  id={`filter-status-${st.key}`}
                  onClick={() => setStatusFilter(st.key)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                    statusFilter === st.key
                      ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {/* Video Format Filter Pills */}
            <div className="flex items-center gap-1 bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 p-1 rounded-xl">
              <button
                id="filter-format-all"
                onClick={() => setFormatFilter('all')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                  formatFilter === 'all'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-white'
                }`}
              >
                All Durations
              </button>
              <button
                id="filter-format-reels"
                onClick={() => setFormatFilter('reel')}
                className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                  formatFilter === 'reel'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-white'
                }`}
              >
                <Smartphone className="h-3 w-3" />
                <span>Reels (01–03m) ({reelCount})</span>
              </button>
              <button
                id="filter-format-long"
                onClick={() => setFormatFilter('long_video')}
                className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                  formatFilter === 'long_video'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-white'
                }`}
              >
                <Layers className="h-3 w-3" />
                <span>Long Video (01–60m) ({longCount})</span>
              </button>
            </div>
          </div>

          {/* Platform Filter Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline flex items-center gap-1 font-medium">
              <Filter className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              Platform:
            </span>
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              id="filter-platform-select"
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-xs hover:border-slate-300 dark:hover:border-slate-600 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">All Social Networks</option>
              {Object.keys(PLATFORM_INFO).map((k) => (
                <option key={k} value={k}>
                  {PLATFORM_INFO[k as SocialPlatform].name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Queued Videos Grid */}
        {filteredQueue.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center shadow-xs">
            <Clock className="mx-auto h-10 w-10 text-slate-400 dark:text-slate-500 mb-3" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">No Videos Found in Selected Filter</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Switch filters above or trigger new project automations to populate the 24-hour advance queue.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQueue.map((video) => {
              const platform = PLATFORM_INFO[video.platform] || PLATFORM_INFO.tiktok;
              const isRegenerating = regeneratingId === video.id;

              return (
                <div
                  key={video.id}
                  id={`video-card-${video.id}`}
                  className="group relative flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md overflow-hidden"
                >
                  
                  {/* Top Bar: Platform & Scheduled Time Badge */}
                  <div className="flex items-center justify-between p-4 pb-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-850">
                    <div className="flex items-center gap-2">
                      <span
                        className="flex h-6 w-6 items-center justify-center rounded-md font-bold text-[10px]"
                        style={{ backgroundColor: `${platform.color}20`, color: platform.color }}
                      >
                        {platform.name.slice(0, 2)}
                      </span>
                      <div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{platform.name}</span>
                        <span className="block text-[10px] text-slate-500 dark:text-slate-400">{video.projectName}</span>
                      </div>
                    </div>

                    {/* Status Pill */}
                    <div>
                      {video.status === 'pending_approval' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
                          Needs Approval
                        </span>
                      )}
                      {video.status === 'approved' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                          <Check className="h-3 w-3" />
                          Approved for Post
                        </span>
                      )}
                      {video.status === 'skipped' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[10px] font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          Skipped
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Scheduled Release Countdown Time Banner */}
                  <div className="flex items-center justify-between px-4 py-2 bg-indigo-50/50 dark:bg-indigo-950/40 border-b border-indigo-100/60 dark:border-indigo-900/40 text-[11px]">
                    <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1 font-medium">
                      <Clock className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                      {video.scheduledFor}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {video.chapters && video.chapters.length > 0 && (
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                          {video.chapters.length} Ch
                        </span>
                      )}
                      <span className="font-mono text-indigo-700 dark:text-indigo-300 font-bold bg-white dark:bg-slate-800 px-2 py-0.5 rounded-md border border-indigo-200 dark:border-indigo-800 shadow-2xs">
                        {formatDurationBadge(video.videoFormatType, video.durationSec)}
                      </span>
                    </div>
                  </div>

                  {/* Video Thumbnail Stage Preview (Clickable to Inspect) */}
                  <div 
                    onClick={() => onInspectVideo(video)}
                    className="relative cursor-pointer aspect-video sm:aspect-[16/10] bg-slate-950 overflow-hidden flex flex-col justify-between p-4 group-hover:opacity-95 transition-opacity"
                  >
                    {/* Background Pattern */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${video.thumbnailGradient || 'from-slate-900 to-indigo-950'} opacity-80`} />
                    <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />

                    {/* Top HUD */}
                    <div className="relative z-10 flex justify-between items-center text-[10px]">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded bg-black/60 px-2 py-0.5 font-mono text-cyan-300 backdrop-blur-md border border-white/10">
                          {video.videoStyle.replace('_', ' ').toUpperCase()}
                        </span>
                        <span className="rounded bg-indigo-900/80 px-2 py-0.5 font-mono text-indigo-200 backdrop-blur-md border border-indigo-400/30">
                          {formatDurationDisplay(video.durationSec)}
                        </span>
                      </div>
                      <span className="rounded bg-black/60 px-2 py-0.5 font-mono text-white backdrop-blur-md border border-white/10">
                        {video.language.toUpperCase()}
                      </span>
                    </div>

                    {/* Center Play Button Overlay */}
                    <div className="relative z-10 my-auto text-center">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/40 backdrop-blur-md transition-transform group-hover:scale-110">
                        <Play className="h-5 w-5 fill-white translate-x-0.5" />
                      </div>
                      <p className="mt-2 text-[11px] font-bold text-white line-clamp-1 drop-shadow-md px-2">
                        "{video.hook}"
                      </p>
                    </div>

                    {/* Bottom Voiceover Info */}
                    <div className="relative z-10 flex items-center justify-between text-[10px] text-slate-300 bg-black/50 p-1.5 rounded-lg backdrop-blur-md">
                      <span className="flex items-center gap-1 font-medium">
                        <Volume2 className="h-3 w-3 text-cyan-400" />
                        {video.audioTrack?.voice || 'AI Neural Voice'}
                      </span>
                      <span className="font-mono text-amber-300 font-bold">
                        Score: {video.metricsPrediction?.viralScore || 92}%
                      </span>
                    </div>

                    {/* Loading Overlay during regeneration */}
                    {isRegenerating && (
                      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm">
                        <RotateCw className="h-8 w-8 text-indigo-400 animate-spin mb-2" />
                        <span className="text-xs font-bold text-white">Gemini Re-Rolling Concept...</span>
                        <span className="text-[10px] text-slate-400">Crafting punchier hooks & script</span>
                      </div>
                    )}
                  </div>

                  {/* Card Content & Script Excerpt */}
                  <div className="flex-1 p-4 space-y-3">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1 leading-snug">
                        {video.headline}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                        {video.script}
                      </p>
                    </div>

                    {/* Estimated Viral Performance Predictions */}
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-800 p-2.5 border border-slate-100 dark:border-slate-700/80 text-[11px]">
                      <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <Eye className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>Est: <strong className="text-slate-800 dark:text-slate-200">{video.metricsPrediction?.estViews || '150K+'}</strong></span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Viral Score: <strong className="text-emerald-700 dark:text-emerald-400 font-bold">{video.metricsPrediction?.viralScore || 92}/100</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons Footer */}
                  <div className="grid grid-cols-3 gap-2 p-4 pt-0">
                    
                    {/* 1. Approve Action */}
                    <button
                      id={`approve-video-btn-${video.id}`}
                      onClick={() => handleApproveWithEffect(video.id)}
                      disabled={video.status === 'approved'}
                      className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-xs font-bold transition-all ${
                        video.status === 'approved'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 cursor-default'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700 dark:hover:bg-emerald-500 shadow-xs active:scale-95'
                      }`}
                      title="Approve for scheduled 24h dispatch"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{video.status === 'approved' ? 'Approved' : 'Approve'}</span>
                    </button>

                    {/* 2. Skip Action */}
                    <button
                      id={`skip-video-btn-${video.id}`}
                      onClick={() => onSkip(video.id)}
                      disabled={video.status === 'skipped'}
                      className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-xs font-semibold transition-all ${
                        video.status === 'skipped'
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default border border-slate-200 dark:border-slate-700'
                          : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white shadow-xs'
                      }`}
                      title="Skip this automated video"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>Skip</span>
                    </button>

                    {/* 3. AI Regenerate Action */}
                    <button
                      id={`regenerate-video-btn-${video.id}`}
                      onClick={() => handleOpenRegenModal(video)}
                      disabled={isRegenerating}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 py-2 px-2 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-all active:scale-95"
                      title="Regenerate hook, script, and theme with Gemini"
                    >
                      <RotateCw className={`h-3.5 w-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />
                      <span>Regen</span>
                    </button>

                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* AI Regeneration Popover / Modal */}
        {regenModalVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto animate-fade-in">
            <div className="relative w-full max-w-md max-h-[calc(100vh-2rem)] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-2xl text-slate-900 dark:text-white my-auto">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">AI Regenerate Video</h3>
                </div>
                <button
                  onClick={() => setRegenModalVideo(null)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <XCircle className="h-5 w-5" />
                </button>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 mb-3">
                Re-roll the hook, script, and visual cadence for <strong className="text-slate-900 dark:text-white">"{regenModalVideo.headline}"</strong>.
              </p>

              {/* Quick Feedback Presets */}
              <div className="space-y-1.5 mb-4">
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase">
                  Quick Directives:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Make hook punchier & urgent',
                    'Contrarian angle',
                    'Higher retention pacing',
                    'Focus on actionable step-by-step',
                    'Add viral curiosity cliffhanger',
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setRegenFeedback(preset)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        regenFeedback === preset
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Feedback Textarea */}
              <div className="mb-5">
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Custom AI Instruction (Optional)
                </label>
                <textarea
                  value={regenFeedback}
                  onChange={(e) => setRegenFeedback(e.target.value)}
                  placeholder="e.g., Focus more on beginner mistakes and include a question at the end to trigger comments..."
                  rows={3}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-850 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRegenModalVideo(null)}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmRegenerate}
                  className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 active:scale-95"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Run AI Regeneration</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
