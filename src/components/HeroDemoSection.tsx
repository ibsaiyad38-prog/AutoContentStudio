import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Globe, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Sliders, 
  Subtitles, 
  Maximize2, 
  Smartphone, 
  Monitor,
  Flame,
  Radio,
  Zap,
  ChevronDown,
  Layers,
  Clock
} from 'lucide-react';
import { LanguageConfig, VideoCaptionSegment } from '../types';
import { LANGUAGES } from '../data/languages';

interface HeroDemoSectionProps {
  currentLanguage: LanguageConfig;
  onLanguageChange: (lang: LanguageConfig) => void;
  onOpenCreateProject: () => void;
  onExploreQueue: () => void;
}

export const HeroDemoSection: React.FC<HeroDemoSectionProps> = ({
  currentLanguage,
  onLanguageChange,
  onOpenCreateProject,
  onExploreQueue,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(12); // 12-second interactive demo loop
  const [isMuted, setIsMuted] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9'>('9:16');
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'preview' | 'transcript' | 'audio'>('preview');
  const [audioVoiceActive, setAudioVoiceActive] = useState(false);

  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(Date.now());
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Speech synthesis audio narration
  const speakCurrentSegment = (text: string) => {
    if (isMuted || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = currentLanguage.voiceName || 'en-US';
      utterance.rate = (currentLanguage.voiceRate || 1.0) * playbackSpeed;
      utterance.pitch = currentLanguage.voicePitch || 1.0;
      utterance.onstart = () => setAudioVoiceActive(true);
      utterance.onend = () => setAudioVoiceActive(false);
      utterance.onerror = () => setAudioVoiceActive(false);
      speechUtteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
    }
  };

  const stopAudioNarration = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setAudioVoiceActive(false);
  };

  // Find active caption segment based on currentTime
  const currentSegmentIndex = currentLanguage.demoCaptions.findIndex(
    (cap) => currentTime >= cap.startSec && currentTime <= cap.endSec
  );
  const activeCaption = currentSegmentIndex !== -1 ? currentLanguage.demoCaptions[currentSegmentIndex] : null;

  // Trigger speech when segment changes
  const prevSegmentRef = useRef<number>(-1);
  useEffect(() => {
    if (isPlaying && !isMuted && currentSegmentIndex !== -1 && currentSegmentIndex !== prevSegmentRef.current) {
      prevSegmentRef.current = currentSegmentIndex;
      if (activeCaption) {
        speakCurrentSegment(activeCaption.text);
      }
    }
  }, [currentSegmentIndex, isPlaying, isMuted, currentLanguage]);

  // Playback timer tick
  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = Date.now();
      const tick = () => {
        const now = Date.now();
        const delta = (now - lastTimeRef.current) / 1000;
        lastTimeRef.current = now;

        setCurrentTime((prev) => {
          const next = prev + delta * playbackSpeed;
          if (next >= duration) {
            return 0; // Loop seamlessly
          }
          return next;
        });

        animationFrameRef.current = requestAnimationFrame(tick);
      };
      animationFrameRef.current = requestAnimationFrame(tick);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      stopAudioNarration();
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      stopAudioNarration();
    };
  }, [isPlaying, duration, playbackSpeed]);

  // Restart video playback when language changes to sync fresh voiceover
  const handleLanguageSelect = (lang: LanguageConfig) => {
    stopAudioNarration();
    onLanguageChange(lang);
    if (isPlaying) {
      setCurrentTime(0);
      prevSegmentRef.current = -1;
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopAudioNarration();
    } else {
      setIsPlaying(true);
      if (activeCaption && !isMuted) {
        speakCurrentSegment(activeCaption.text);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    stopAudioNarration();
    prevSegmentRef.current = -1;
  };

  const handleRestart = () => {
    setCurrentTime(0);
    prevSegmentRef.current = -1;
    stopAudioNarration();
    if (isPlaying && activeCaption && !isMuted) {
      speakCurrentSegment(currentLanguage.demoCaptions[0].text);
    }
  };

  return (
    <section className="relative overflow-hidden pt-6 pb-16 lg:pt-10 lg:pb-24 border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      {/* Background Ambient Geometric Elements */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-100/50 via-slate-100/60 to-cyan-100/40 dark:from-indigo-950/40 dark:via-slate-900/40 dark:to-cyan-950/30 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/3 -right-40 -z-10 h-[400px] w-[400px] rounded-full bg-indigo-50 dark:bg-indigo-950/30 blur-[110px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Announcement Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50/80 dark:bg-indigo-950/60 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 backdrop-blur-md shadow-xs animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse" />
            <span>{currentLanguage.translations.hero_badge || 'Next-Gen Multi-Platform Video Automation'}</span>
            <span className="text-indigo-300 dark:text-indigo-700">|</span>
            <span className="flex items-center gap-1 font-bold text-indigo-800 dark:text-indigo-200">
              <Radio className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
              Live 24h Advance Queue
            </span>
          </div>
        </div>

        {/* Hero Headlines */}
        <div className="mt-6 text-center max-w-4xl mx-auto">
          <h1 className="font-['Space_Grotesk'] text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl sm:leading-[1.15]">
            {currentLanguage.heroHeadline}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {currentLanguage.heroSubheadline}
          </p>

          {/* Quick Hero CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              id="hero-primary-create-btn"
              onClick={onOpenCreateProject}
              className="group flex items-center gap-2 rounded-xl bg-indigo-600 dark:bg-indigo-500 px-6 py-3 text-sm font-bold text-white shadow-md shadow-indigo-200 dark:shadow-indigo-950/50 transition-all hover:bg-indigo-700 dark:hover:bg-indigo-600 hover:scale-[1.02] active:scale-95"
            >
              <Sparkles className="h-4 w-4 text-indigo-200 transition-transform group-hover:rotate-12" />
              <span>{currentLanguage.translations.hero_cta_primary || 'Launch Automation Project'}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              id="hero-secondary-preview-btn"
              onClick={onExploreQueue}
              className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-750 transition-all shadow-xs active:scale-95"
            >
              <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span>{currentLanguage.translations.hero_cta_secondary || 'Explore 24h Daily Preview'}</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MULTI-LANGUAGE DEMONSTRATION VIDEO PLAYER CONTAINER */}
        {/* ========================================================================= */}
        <div className="mt-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xl ring-1 ring-slate-900/5 dark:ring-white/10 transition-colors">
          
          {/* Player Header Bar: Language Switcher, Title, & Presets */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                <Radio className="h-4 w-4 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>Interactive Multi-Language Demonstration</span>
                  <span className="rounded bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 text-[10px] font-mono font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    Live Demo
                  </span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Switch languages below to immediately hear synthesized voiceover and see synchronized kinetic captions.
                </p>
              </div>
            </div>

            {/* Prominent Language Dropdown Control */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:inline flex items-center gap-1">
                <Globe className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                Language Engine:
              </span>
              
              <div className="relative">
                <select
                  id="hero-language-dropdown-select"
                  aria-label="Select demo language"
                  value={currentLanguage.code}
                  onChange={(e) => {
                    const selected = LANGUAGES[e.target.value];
                    if (selected) handleLanguageSelect(selected);
                  }}
                  className="appearance-none cursor-pointer rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-1.5 pr-8 text-xs font-bold text-slate-800 dark:text-slate-100 shadow-xs hover:border-slate-300 dark:hover:border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {Object.values(LANGUAGES).map((lang) => (
                    <option key={lang.code} value={lang.code} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white py-1">
                      {lang.flag} {lang.name} ({lang.nativeName})
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
              </div>

              {/* Aspect Ratio Selector */}
              <div className="hidden sm:flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-0.5">
                <button
                  id="aspect-ratio-9-16-btn"
                  onClick={() => setAspectRatio('9:16')}
                  className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-bold transition-colors ${
                    aspectRatio === '9:16' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title="Vertical Reel (9:16)"
                >
                  <Smartphone className="h-3 w-3" />
                  <span>9:16</span>
                </button>
                <button
                  id="aspect-ratio-16-9-btn"
                  onClick={() => setAspectRatio('16:9')}
                  className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-bold transition-colors ${
                    aspectRatio === '16:9' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title="Widescreen (16:9)"
                >
                  <Monitor className="h-3 w-3" />
                  <span>16:9</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Interactive Stage Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left: Video Player Screen */}
            <div className="lg:col-span-7 flex justify-center">
              <div 
                className={`relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl transition-all duration-300 ${
                  aspectRatio === '9:16' ? 'w-full max-w-[320px] sm:max-w-[340px] aspect-[9/16]' : 'w-full aspect-[16/9]'
                }`}
              >
                {/* Dynamic Visual Stage with animated background layers */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 flex flex-col justify-between p-4 select-none">
                  
                  {/* Decorative Video Top HUD */}
                  <div className="flex items-center justify-between z-10">
                    <div className="flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white">
                      <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
                      <span>{currentLanguage.code.toUpperCase()} LIVE AUTO</span>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 backdrop-blur-md border border-white/10 text-[11px] font-mono text-cyan-300">
                      <span>00:{Math.floor(currentTime).toString().padStart(2, '0')}</span>
                      <span>/</span>
                      <span>00:{duration.toString().padStart(2, '0')}</span>
                    </div>
                  </div>

                  {/* Center Content / Graphic Visualizer */}
                  <div className="my-auto flex flex-col items-center justify-center text-center px-2 z-10">
                    
                    {/* Animated Viral Hook Display Badge */}
                    <div className="mb-3 inline-flex items-center gap-1.5 rounded-lg bg-indigo-500/20 px-3 py-1 text-xs font-bold text-indigo-300 border border-indigo-500/30">
                      <Zap className="h-3.5 w-3.5 text-amber-400" />
                      <span>{currentLanguage.heroVideoTitle}</span>
                    </div>

                    {/* Big Center Play/Pause Trigger if Paused */}
                    {!isPlaying && (
                      <button
                        onClick={togglePlay}
                        id="video-center-play-overlay-btn"
                        className="group flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white shadow-2xl shadow-indigo-600/50 backdrop-blur-md transition-all hover:scale-110 hover:bg-indigo-500"
                        title="Play Demonstration"
                      >
                        <Play className="h-7 w-7 fill-white translate-x-0.5" />
                      </button>
                    )}

                    {/* Animated Audio Waveform (Simulating Neural Voiceover) */}
                    <div className="mt-4 flex items-center justify-center gap-1 h-8">
                      {[40, 75, 100, 60, 90, 45, 80, 100, 70, 50, 85, 30].map((h, i) => (
                        <span
                          key={i}
                          className={`w-1 rounded-full bg-gradient-to-t from-cyan-400 to-indigo-400 transition-all duration-150 ${
                            isPlaying && audioVoiceActive ? 'animate-pulse' : 'opacity-40'
                          }`}
                          style={{
                            height: isPlaying ? `${Math.max(15, (h * (audioVoiceActive ? 1 : 0.4)))}%` : '20%',
                            animationDelay: `${i * 0.08}s`
                          }}
                        />
                      ))}
                    </div>

                    <p className="mt-2 text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                      {audioVoiceActive ? `Speaking (${currentLanguage.nativeName})` : 'AI Multi-Voice Engine'}
                    </p>
                  </div>

                  {/* Synchronized Kinetic Captions Box */}
                  {showSubtitles && (
                    <div className="z-20 mb-2">
                      <div className="rounded-xl bg-black/85 p-3 text-center backdrop-blur-md border border-white/15 shadow-2xl">
                        <div className="text-[10px] font-mono text-cyan-400 font-semibold tracking-wider uppercase mb-1">
                          {currentLanguage.name} Synchronized Captions
                        </div>
                        <p className="font-['Space_Grotesk'] text-sm sm:text-base font-bold text-white leading-tight drop-shadow-md">
                          {activeCaption ? (
                            <span className="text-amber-300">"{activeCaption.text}"</span>
                          ) : (
                            <span className="text-slate-400 italic">...AutoContent Studio Automated Pipeline...</span>
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Bottom Progress Bar Overlay */}
                  <div className="z-10 w-full">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 transition-all duration-75"
                        style={{ width: `${(currentTime / duration) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Player Controls & Multi-Language Settings */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              
              {/* Active Language Status Banner */}
              <div className="rounded-xl border border-indigo-100 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/40 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{currentLanguage.flag}</span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {currentLanguage.name} ({currentLanguage.nativeName})
                      </h4>
                      <p className="text-xs text-indigo-700 dark:text-indigo-300 font-medium">
                        Synthesizer: <span className="font-mono text-indigo-900 dark:text-indigo-200">{currentLanguage.voiceName}</span>
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-indigo-100 dark:bg-indigo-900/80 px-2.5 py-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                    Live Synced
                  </span>
                </div>
              </div>

              {/* Player Timeline Scrubber Bar */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 p-4">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2 font-mono">
                  <span>Playback Time</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                    00:{Math.floor(currentTime).toString().padStart(2, '0')} / 00:{duration.toString().padStart(2, '0')}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  id="hero-video-scrubber"
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 dark:bg-slate-700 accent-indigo-600"
                />

                {/* Primary Transport Controls */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      id="hero-play-pause-btn"
                      onClick={togglePlay}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 dark:bg-indigo-500 text-white hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-all shadow-xs active:scale-95"
                      title={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-white translate-x-0.5" />}
                    </button>

                    <button
                      id="hero-restart-btn"
                      onClick={handleRestart}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition-all shadow-xs"
                      title="Restart Video"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>

                    <button
                      id="hero-audio-mute-btn"
                      onClick={() => {
                        const next = !isMuted;
                        setIsMuted(next);
                        if (next) stopAudioNarration();
                      }}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-all ${
                        isMuted 
                          ? 'border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400' 
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 shadow-xs'
                      }`}
                      title={isMuted ? 'Unmute Audio Voiceover' : 'Mute Audio'}
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>

                    <button
                      id="hero-captions-toggle-btn"
                      onClick={() => setShowSubtitles(!showSubtitles)}
                      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                        showSubtitles 
                          ? 'border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300' 
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      <Subtitles className="h-3.5 w-3.5" />
                      <span>CC {showSubtitles ? 'ON' : 'OFF'}</span>
                    </button>
                  </div>

                  {/* Playback Speed Selector */}
                  <div className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-0.5">
                    {[1, 1.25, 1.5].map((spd) => (
                      <button
                        key={spd}
                        id={`speed-btn-${spd}`}
                        onClick={() => setPlaybackSpeed(spd)}
                        className={`rounded px-1.5 py-0.5 text-[10px] font-mono font-bold transition-colors ${
                          playbackSpeed === spd ? 'bg-indigo-600 dark:bg-indigo-500 text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Segment Transcript Accordion */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 p-4">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 mb-2.5">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Synchronized Script Timeline</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 font-semibold">{currentLanguage.name}</span>
                </div>

                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {currentLanguage.demoCaptions.map((seg, idx) => {
                    const isCurrent = currentTime >= seg.startSec && currentTime <= seg.endSec;
                    return (
                      <div
                        key={idx}
                        id={`transcript-segment-${idx}`}
                        onClick={() => {
                          setCurrentTime(seg.startSec);
                          prevSegmentRef.current = -1;
                        }}
                        className={`group flex cursor-pointer items-start gap-2.5 rounded-lg p-2 text-xs transition-all ${
                          isCurrent
                            ? 'bg-white dark:bg-slate-800 border border-indigo-300 dark:border-indigo-700 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white border border-transparent'
                        }`}
                      >
                        <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded font-bold ${
                          isCurrent ? 'bg-indigo-600 dark:bg-indigo-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                        }`}>
                          00:0{Math.floor(seg.startSec)}
                        </span>
                        <p className={`flex-1 leading-snug ${isCurrent ? 'font-semibold text-slate-900 dark:text-white' : ''}`}>
                          {seg.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Feature Highlights Grid Below Hero */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs transition-colors">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800/80 mb-3">
              <Globe className="h-5 w-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">8+ Native Languages</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Auto-generate native voiceovers, translated captions, and localized hooks in one unified pipeline.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs transition-colors">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800/80 mb-3">
              <Clock className="h-5 w-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">24h Advance Daily Previews</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Inspect tomorrow's automatically drafted reels with single-click approve, skip, or regenerate actions.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs transition-colors">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800/80 mb-3">
              <Sliders className="h-5 w-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Custom Frequency Counters</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Schedule 1 to 8 high-impact posts per day with timezone-synchronized optimal posting windows.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs transition-colors">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800/80 mb-3">
              <Flame className="h-5 w-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Gemini Viral Retention AI</h4>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Server-side intelligence formats 1.5-second hooks, pacing, B-roll timing, and call-to-action engagement.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
