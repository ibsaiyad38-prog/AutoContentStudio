import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Check, 
  XCircle, 
  RotateCw, 
  Sparkles, 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  Music, 
  Smartphone, 
  Edit3, 
  Save, 
  Copy, 
  CheckCheck,
  TrendingUp,
  Eye,
  Clock,
  Radio,
  Layers,
  ListOrdered
} from 'lucide-react';
import { QueuedVideo, SocialPlatform } from '../types';
import { PLATFORM_INFO, formatDurationDisplay, formatDurationBadge } from '../data/mockData';

interface VideoDetailModalProps {
  video: QueuedVideo | null;
  onClose: () => void;
  onApprove: (id: string) => void;
  onSkip: (id: string) => void;
  onRegenerate: (id: string) => Promise<void>;
  onUpdateVideo: (updated: QueuedVideo) => void;
}

export const VideoDetailModal: React.FC<VideoDetailModalProps> = ({
  video,
  onClose,
  onApprove,
  onSkip,
  onRegenerate,
  onUpdateVideo,
}) => {
  if (!video) return null;

  const isLongVideo = video.videoFormatType === 'long_video' || (video.durationSec && video.durationSec > 180);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [platformView, setPlatformView] = useState<SocialPlatform>(video.platform || (isLongVideo ? 'youtube' : 'tiktok'));
  const [isEditing, setIsEditing] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  // Editable fields
  const [hook, setHook] = useState(video.hook);
  const [headline, setHeadline] = useState(video.headline);
  const [script, setScript] = useState(video.script);
  const [captionText, setCaptionText] = useState(video.captionText);

  const duration = video.durationSec || (isLongVideo ? 900 : 120);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(Date.now());

  // Find active chapter if long video
  const activeChapter = isLongVideo && video.chapters 
    ? video.chapters.find((ch) => currentTime >= ch.startSec && currentTime <= ch.endSec) || video.chapters[0]
    : null;

  // Find active caption segment
  const activeCaption = video.captionSegments?.find(
    (s) => currentTime >= s.startSec && currentTime <= s.endSec
  ) || { text: activeChapter ? activeChapter.title : video.hook };

  // Speech synthesis voice narration
  const speakText = (text: string) => {
    if (isMuted || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn(e);
    }
  };

  const stopVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = Date.now();
      const tick = () => {
        const now = Date.now();
        const delta = (now - lastTimeRef.current) / 1000;
        lastTimeRef.current = now;

        setCurrentTime((prev) => {
          const next = prev + delta;
          if (next >= duration) {
            return 0; // Loop
          }
          return next;
        });

        animationFrameRef.current = requestAnimationFrame(tick);
      };
      animationFrameRef.current = requestAnimationFrame(tick);
    } else {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      stopVoice();
    }

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      stopVoice();
    };
  }, [isPlaying, duration]);

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopVoice();
    } else {
      setIsPlaying(true);
      if (!isMuted) speakText(activeCaption.text || video.hook);
    }
  };

  const handleSeekChapter = (startSec: number) => {
    setCurrentTime(startSec);
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  const handleSaveEdits = () => {
    const updated: QueuedVideo = {
      ...video,
      hook,
      headline,
      script,
      captionText,
      captionSegments: [
        { startSec: 0, endSec: 3.5, text: hook },
        { startSec: 3.5, endSec: Math.min(10, duration * 0.4), text: script.slice(0, 80) },
        { startSec: Math.min(10, duration * 0.4), endSec: duration, text: script.slice(80, 160) || "Follow for tomorrow's update!" },
      ],
    };
    onUpdateVideo(updated);
    setIsEditing(false);
  };

  const handleCopyCaption = () => {
    const textToCopy = `${captionText}\n\n${video.hashtags?.join(' ') || ''}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).catch(() => {
          // fallback
          const textarea = document.createElement('textarea');
          textarea.value = textToCopy;
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        });
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2000);
    } catch (e) {
      console.warn('Copy error:', e);
    }
  };

  const handleRegenAction = async () => {
    setIsRegenerating(true);
    try {
      await onRegenerate(video.id);
      setIsEditing(false);
    } finally {
      setIsRegenerating(false);
    }
  };

  const formatSecs = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = Math.floor(sec % 60);
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const platform = PLATFORM_INFO[platformView] || PLATFORM_INFO.tiktok;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/75 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div 
        id="video-detail-modal-container"
        className="relative w-full max-w-5xl max-h-[calc(100vh-1rem)] sm:max-h-[calc(100vh-2rem)] md:max-h-[calc(100vh-3rem)] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-white my-auto transition-all"
      >
        
        {/* Modal Top Bar - Fixed Header */}
        <div className="shrink-0 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-850 px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg font-bold text-xs shadow-xs shrink-0"
              style={{ backgroundColor: `${platform.color}20`, color: platform.color }}
            >
              {platform.name.slice(0, 2)}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2 py-0.5 rounded-full">
                  {formatDurationBadge(video.videoFormatType, video.durationSec)}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Scheduled for {video.scheduledFor}</span>
              </div>
              <h3 className="font-['Space_Grotesk'] text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5 truncate max-w-md sm:max-w-lg">
                {headline}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsMuted(!isMuted)}
              id="detail-modal-mute-btn"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-750 transition-colors"
              title={isMuted ? "Unmute Voiceover" : "Mute Voiceover"}
            >
              {isMuted ? <VolumeX className="h-4 w-4 text-red-500" /> : <Volume2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />}
            </button>

            <button
              id="close-detail-modal-btn"
              onClick={() => {
                stopVoice();
                onClose();
              }}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:text-slate-300 hover:text-slate-900 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modal Body - Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column: Simulated Display with Platform UI Overlay */}
            <div className="lg:col-span-5 flex flex-col items-center">
              
              {/* Platform Mockup Switcher */}
              <div className="flex items-center gap-1 mb-3 rounded-xl border border-slate-200 dark:border-slate-750 bg-slate-100 dark:bg-slate-800 p-1 shadow-xs overflow-x-auto max-w-full">
                {(['tiktok', 'instagram', 'youtube', 'linkedin'] as SocialPlatform[]).map((pKey) => {
                  const p = PLATFORM_INFO[pKey];
                  return (
                    <button
                      key={pKey}
                      onClick={() => setPlatformView(pKey)}
                      className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors whitespace-nowrap ${
                        platformView === pKey ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <span>{p.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Video Frame Container (Adaptive aspect ratio) */}
              <div className={`relative w-full ${isLongVideo ? 'max-w-[360px] aspect-[16/10]' : 'max-w-[260px] sm:max-w-[290px] aspect-[9/16]'} rounded-3xl border-4 border-slate-800 bg-slate-950 shadow-2xl overflow-hidden flex flex-col justify-between p-3 select-none transition-all`}>
                
                {/* Animated Background Canvas */}
                <div className={`absolute inset-0 bg-gradient-to-br ${video.thumbnailGradient || 'from-indigo-950 to-slate-950'} opacity-90`} />
                <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:12px_12px] opacity-25" />

                {/* Status Header Overlay */}
                <div className="relative z-10 flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 backdrop-blur-md text-white">
                    <Radio className="h-2.5 w-2.5 text-red-500 animate-ping" />
                    <span>{isLongVideo ? 'Long-Form Video' : '24h Reel Preview'}</span>
                  </div>
                  <span className="rounded-full bg-black/60 px-2 py-0.5 font-mono text-cyan-300 backdrop-blur-md">
                    {formatSecs(currentTime)} / {formatDurationDisplay(duration)}
                  </span>
                </div>

                {/* Center Playback Trigger */}
                <div className="relative z-10 my-auto text-center">
                  {!isPlaying && (
                    <button
                      onClick={togglePlay}
                      id="detail-modal-play-btn"
                      className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600/90 text-white shadow-xl backdrop-blur-md transition-transform hover:scale-110"
                    >
                      <Play className="h-6 w-6 fill-white translate-x-0.5" />
                    </button>
                  )}

                  {/* Animated Voice Waveform Bars */}
                  <div className="mt-3 flex items-center justify-center gap-1 h-6">
                    {[30, 80, 100, 50, 90, 40, 70, 95].map((h, i) => (
                      <span
                        key={i}
                        className={`w-1 rounded-full bg-cyan-400 transition-all ${isPlaying ? 'animate-pulse' : 'opacity-30'}`}
                        style={{ height: isPlaying ? `${h}%` : '25%' }}
                      />
                    ))}
                  </div>
                </div>

                {/* Synchronized Word / Chapter Caption Overlay */}
                <div className="relative z-10 mb-2">
                  <div className="rounded-xl bg-black/85 p-2.5 text-center backdrop-blur-md border border-white/15">
                    {activeChapter && (
                      <div className="text-[10px] uppercase font-mono text-cyan-400 mb-0.5">
                        Chapter: {activeChapter.title}
                      </div>
                    )}
                    <p className="font-['Space_Grotesk'] text-xs font-bold text-amber-300 leading-snug">
                      "{activeCaption.text}"
                    </p>
                  </div>
                </div>

                {/* Bottom Post Info & Audio Track Badge */}
                <div className="relative z-10 bg-black/70 p-2.5 rounded-xl backdrop-blur-md border border-white/10 text-[10px] text-white">
                  <div className="font-bold text-indigo-300">@{video.projectName.toLowerCase().replace(/\s+/g, '')}</div>
                  <div className="line-clamp-1 opacity-90 mt-0.5">{video.captionText}</div>
                  <div className="flex items-center gap-1 text-cyan-300 mt-1 font-mono text-[9px]">
                    <Music className="h-2.5 w-2.5" />
                    <span className="truncate">{video.audioTrack?.musicTrack || 'Original AI Audio Engine'}</span>
                  </div>
                </div>

              </div>

              {/* Bottom Playback Scrubber */}
              <div className="w-full max-w-[360px] mt-3 space-y-1">
                <input
                  type="range"
                  min={0}
                  max={duration}
                  step={0.5}
                  value={currentTime}
                  onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-700 accent-indigo-600"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  <span>{formatSecs(currentTime)}</span>
                  <span>{formatDurationDisplay(duration)}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Script Editor, Chapters & Settings */}
            <div className="lg:col-span-7 flex flex-col space-y-4">
              
              {/* Viral Metrics Header Box */}
              <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 p-3.5 text-center shadow-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Predicted Retention</span>
                  <div className="font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                    {video.metricsPrediction?.viralScore || 94}%
                  </div>
                </div>
                <div className="border-x border-slate-200 dark:border-slate-750">
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Est. Views</span>
                  <div className="font-mono text-xl font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {video.metricsPrediction?.estViews || '180K+'}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Est. Engagement</span>
                  <div className="font-mono text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                    {video.metricsPrediction?.estShares || '4.2K'}
                  </div>
                </div>
              </div>

              {/* Chapter Breakdown for Long Videos */}
              {isLongVideo && video.chapters && video.chapters.length > 0 && (
                <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/30 p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-300 flex items-center gap-1.5">
                      <ListOrdered className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                      <span>Video Chapters ({video.chapters.length} Sections)</span>
                    </span>
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-300 bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                      Click chapter to jump
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {video.chapters.map((ch, idx) => {
                      const isChapterActive = currentTime >= ch.startSec && currentTime <= ch.endSec;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSeekChapter(ch.startSec)}
                          className={`flex items-start text-left p-2 rounded-lg border transition-all text-xs ${
                            isChapterActive
                              ? 'border-indigo-600 bg-indigo-600 text-white font-bold shadow-xs'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750'
                          }`}
                        >
                          <span className={`font-mono text-[10px] mr-2 px-1.5 py-0.5 rounded ${isChapterActive ? 'bg-indigo-700 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                            {formatSecs(ch.startSec)}
                          </span>
                          <div className="flex-1 truncate">
                            <span className="truncate block font-semibold">{ch.title}</span>
                            {ch.summary && (
                              <span className={`text-[10px] line-clamp-1 ${isChapterActive ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                                {ch.summary}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Script & Hook Inspector / Editor */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-850/60 p-4 space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>AI Script & Voiceover Prompt ({formatDurationDisplay(duration)})</span>
                  </h4>

                  <button
                    type="button"
                    id="toggle-script-edit-btn"
                    onClick={() => {
                      if (isEditing) handleSaveEdits();
                      else setIsEditing(true);
                    }}
                    className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                  >
                    {isEditing ? (
                      <>
                        <Save className="h-3.5 w-3.5" />
                        <span>Save Changes</span>
                      </>
                    ) : (
                      <>
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Edit Script</span>
                      </>
                    )}
                  </button>
                </div>

                {/* 1. Opening Hook */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Opening Hook / Headline
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={hook}
                      onChange={(e) => setHook(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none shadow-xs"
                    />
                  ) : (
                    <div className="rounded-lg bg-indigo-50/70 dark:bg-indigo-950/50 p-2.5 text-xs font-bold text-indigo-900 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800">
                      "{hook}"
                    </div>
                  )}
                </div>

                {/* 2. Full Voiceover Script */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Full Script & Narration ({formatDurationDisplay(duration)})
                  </label>
                  {isEditing ? (
                    <textarea
                      rows={4}
                      value={script}
                      onChange={(e) => setScript(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none leading-relaxed shadow-xs"
                    />
                  ) : (
                    <div className="rounded-lg bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 leading-relaxed max-h-32 overflow-y-auto shadow-xs">
                      {script}
                    </div>
                  )}
                </div>

                {/* 3. Social Media Caption & Hashtags */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Generated Social Caption & Hashtags
                    </label>
                    <button
                      type="button"
                      onClick={handleCopyCaption}
                      className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                    >
                      {copiedCaption ? <CheckCheck className="h-3 w-3 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedCaption ? 'Copied' : 'Copy Caption'}</span>
                    </button>
                  </div>
                  {isEditing ? (
                    <textarea
                      rows={2}
                      value={captionText}
                      onChange={(e) => setCaptionText(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none shadow-xs"
                    />
                  ) : (
                    <div className="rounded-lg bg-white dark:bg-slate-800 p-2 text-xs text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-xs">
                      {captionText}
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Fixed Sticky Action Buttons Footer */}
        <div className="shrink-0 border-t border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3.5 bg-slate-50/90 dark:bg-slate-850/90 flex flex-wrap items-center justify-between gap-3 backdrop-blur-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              id="modal-skip-btn"
              onClick={() => {
                onSkip(video.id);
                onClose();
              }}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors shadow-xs"
            >
              <XCircle className="h-4 w-4" />
              <span>Skip Video</span>
            </button>

            <button
              type="button"
              id="modal-regen-btn"
              onClick={handleRegenAction}
              disabled={isRegenerating}
              className="flex items-center gap-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 px-4 py-2 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors shadow-xs"
            >
              <RotateCw className={`h-4 w-4 ${isRegenerating ? 'animate-spin' : ''}`} />
              <span>{isRegenerating ? 'Regenerating...' : 'AI Regenerate'}</span>
            </button>
          </div>

          <button
            type="button"
            id="modal-approve-btn"
            onClick={() => {
              onApprove(video.id);
              onClose();
            }}
            disabled={video.status === 'approved'}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 dark:bg-emerald-500 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 dark:hover:bg-emerald-600 active:scale-95 transition-all disabled:opacity-50"
          >
            <Check className="h-4 w-4" />
            <span>{video.status === 'approved' ? 'Approved' : 'Approve for 24h Dispatch'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
