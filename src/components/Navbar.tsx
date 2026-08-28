import React from 'react';
import { 
  Sparkles, 
  PlusCircle, 
  Layers, 
  Clock, 
  Globe, 
  CheckCircle2, 
  Flame,
  ChevronDown,
  Sun,
  Moon
} from 'lucide-react';
import { LANGUAGES } from '../data/languages';
import { LanguageConfig } from '../types';

interface NavbarProps {
  currentLanguage: LanguageConfig;
  onLanguageChange: (lang: LanguageConfig) => void;
  onOpenCreateProject: () => void;
  onOpenSocialChannels?: () => void;
  connectedPlatformsCount?: number;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  activeSection: 'all' | 'hero' | 'projects' | 'queue';
  onNavigate: (section: 'all' | 'hero' | 'projects' | 'queue') => void;
  stats: {
    activeProjects: number;
    pendingQueue: number;
    totalPostsDaily: number;
    approvalRate: number;
  };
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLanguage,
  onLanguageChange,
  onOpenCreateProject,
  onOpenSocialChannels,
  connectedPlatformsCount = 9,
  theme = 'light',
  onToggleTheme,
  activeSection,
  onNavigate,
  stats,
}) => {
  const [langMenuOpen, setLangMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/90 dark:border-slate-800 dark:bg-slate-900/90 backdrop-blur-xl transition-colors shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div 
            onClick={() => onNavigate('all')} 
            className="group flex cursor-pointer items-center gap-3"
            id="brand-logo-btn"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-indigo-500 p-0.5 shadow-sm transition-transform group-hover:scale-105">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400">
                <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400 transition-transform group-hover:rotate-12" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-['Space_Grotesk'] text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  AutoContent<span className="text-indigo-600 dark:text-indigo-400">.Studio</span>
                </span>
                <span className="hidden rounded-md bg-indigo-50 dark:bg-indigo-950/60 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 sm:inline-block">
                  v2.4 AI
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                24h Advance Social Video Automation
              </p>
            </div>
          </div>
        </div>

        {/* Center Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 p-1 border border-slate-200 dark:border-slate-700/80">
          <button
            id="nav-tab-overview"
            onClick={() => onNavigate('projects')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeSection === 'projects'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm border border-slate-200/80 dark:border-slate-600'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/50'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{currentLanguage.translations.nav_projects || 'Projects'}</span>
            <span className="ml-1 rounded-full bg-slate-200 dark:bg-slate-600 px-1.5 py-0.2 text-[10px] font-bold text-slate-700 dark:text-slate-200">
              {stats.activeProjects}
            </span>
          </button>

          <button
            id="nav-tab-queue"
            onClick={() => onNavigate('queue')}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activeSection === 'queue'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm border border-slate-200/80 dark:border-slate-600'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/50'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>{currentLanguage.translations.nav_queue || '24h Daily Preview'}</span>
            {stats.pendingQueue > 0 && (
              <span className="ml-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-1.5 py-0.2 text-[10px] font-bold border border-amber-300 dark:border-amber-700 animate-pulse">
                {stats.pendingQueue} Pending
              </span>
            )}
          </button>

          {onOpenSocialChannels && (
            <button
              id="nav-tab-social-channels"
              onClick={onOpenSocialChannels}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/50 transition-all"
            >
              <Globe className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Channels</span>
              <span className="ml-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-1.5 py-0.2 text-[10px] font-bold">
                {connectedPlatformsCount}/14
              </span>
            </button>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          
          {/* Live Channels Quick Button for Mobile/Tablet */}
          {onOpenSocialChannels && (
            <button
              onClick={onOpenSocialChannels}
              id="mobile-open-social-channels-btn"
              className="flex md:hidden items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs"
            >
              <Globe className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Channels ({connectedPlatformsCount})</span>
            </button>
          )}

          {/* Theme Switcher Button */}
          {onToggleTheme && (
            <button
              id="theme-toggle-btn"
              type="button"
              onClick={onToggleTheme}
              className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-amber-300 shadow-xs hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-750 transition-all active:scale-95"
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400 transition-transform duration-300 rotate-0 hover:rotate-45" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700 transition-transform duration-300 rotate-0 hover:-rotate-12" />
              )}
            </button>
          )}

          {/* Live Engine Status Indicator */}
          <div className="hidden lg:flex items-center gap-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 px-2.5 py-1 text-xs text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600"></span>
            </span>
            <span className="font-mono text-[11px] font-semibold">{stats.totalPostsDaily} Posts / Day</span>
          </div>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              id="language-selector-dropdown-btn"
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-xs"
              title="Change studio language and video captions"
            >
              <span className="text-base leading-none">{currentLanguage.flag}</span>
              <span className="hidden sm:inline font-semibold">{currentLanguage.code.toUpperCase()}</span>
              <ChevronDown className={`h-3.5 w-3.5 text-slate-500 dark:text-slate-400 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {langMenuOpen && (
              <div 
                id="language-dropdown-menu"
                className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-1.5 shadow-xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95 duration-100"
              >
                <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-700">
                  Select Studio & Video Language
                </div>
                <div className="max-h-72 overflow-y-auto py-1 space-y-0.5">
                  {Object.values(LANGUAGES).map((lang) => (
                    <button
                      key={lang.code}
                      id={`lang-option-${lang.code}`}
                      onClick={() => {
                        onLanguageChange(lang);
                        setLangMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors ${
                        currentLanguage.code === lang.code
                          ? 'bg-indigo-600 text-white font-medium'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg leading-none">{lang.flag}</span>
                        <div className="text-left">
                          <div className="leading-tight font-medium">{lang.name}</div>
                          <div className="text-[10px] opacity-75">{lang.nativeName}</div>
                        </div>
                      </div>
                      {currentLanguage.code === lang.code && (
                        <CheckCircle2 className="h-4 w-4 text-white" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Primary "Generate Project" CTA */}
          <button
            id="navbar-generate-project-btn"
            onClick={onOpenCreateProject}
            className="group relative flex items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 dark:hover:bg-indigo-500 transition-all active:scale-95"
          >
            <PlusCircle className="h-4 w-4 transition-transform group-hover:rotate-90 duration-200" />
            <span>{currentLanguage.translations.btn_new_project || 'New Project'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
