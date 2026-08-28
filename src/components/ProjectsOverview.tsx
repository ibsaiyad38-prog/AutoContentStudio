import React, { useState } from 'react';
import { 
  Layers, 
  PlusCircle, 
  Play, 
  Pause, 
  Sparkles, 
  Clock, 
  TrendingUp, 
  CheckCircle2, 
  MoreVertical, 
  Trash2, 
  Edit3, 
  Radio, 
  Sliders, 
  Smartphone, 
  ExternalLink,
  Search,
  LayoutGrid,
  List,
  AlertTriangle,
  Zap,
  Globe
} from 'lucide-react';
import { Project, SocialPlatform } from '../types';
import { PLATFORM_INFO, NICHE_INFO, VIDEO_STYLES, formatDurationBadge } from '../data/mockData';

interface ProjectsOverviewProps {
  projects: Project[];
  onOpenCreateProject: () => void;
  onOpenSocialChannels?: () => void;
  connectedAccountsCount?: number;
  onToggleStatus: (id: string, currentStatus: 'active' | 'paused' | 'syncing') => void;
  onTriggerInstantRun: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onViewProjectQueue: (projectId: string) => void;
}

export const ProjectsOverview: React.FC<ProjectsOverviewProps> = ({
  projects,
  onOpenCreateProject,
  onOpenSocialChannels,
  connectedAccountsCount = 9,
  onToggleStatus,
  onTriggerInstantRun,
  onDeleteProject,
  onViewProjectQueue,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'paused'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.niche.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    return matchesSearch;
  });

  const activeCount = projects.filter((p) => p.status === 'active').length;
  const pausedCount = projects.filter((p) => p.status === 'paused').length;
  const totalDailyPosts = projects
    .filter((p) => p.status === 'active')
    .reduce((acc, p) => acc + (p.dailyFrequency || 1), 0);

  return (
    <section id="projects-overview-section" className="py-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title & Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                Connected Automation Hub
              </span>
            </div>
            <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Active Projects & Automations
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
              Monitor, tune, and manage your connected social pipelines across TikTok, Instagram, YouTube, and LinkedIn.
            </p>
          </div>

          {/* Primary Create and Connect Actions */}
          <div className="flex items-center gap-2.5 self-start md:self-auto flex-wrap">
            {onOpenSocialChannels && (
              <button
                id="projects-manage-channels-btn"
                onClick={onOpenSocialChannels}
                className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-50 dark:hover:bg-slate-750 transition-all active:scale-95"
              >
                <Globe className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <span>Connected Channels ({connectedAccountsCount}/14)</span>
              </button>
            )}

            <button
              id="projects-add-new-btn"
              onClick={onOpenCreateProject}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 dark:bg-indigo-500 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-all active:scale-95"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Generate New Project</span>
            </button>
          </div>
        </div>

        {/* Global Summary Metrics Cards */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 p-4 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Active Pipelines
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-['Space_Grotesk'] text-2xl font-bold text-slate-900 dark:text-white">{activeCount}</span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Running</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 p-4 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Daily Output Rate
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-['Space_Grotesk'] text-2xl font-bold text-indigo-600 dark:text-indigo-400">{totalDailyPosts}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Posts / Day</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 p-4 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Total Produced
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-['Space_Grotesk'] text-2xl font-bold text-slate-900 dark:text-white">
                {projects.reduce((acc, p) => acc + (p.stats?.totalGenerated || 0), 0)}
              </span>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">Shorts/Reels</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 p-4 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Avg Approval Rate
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-['Space_Grotesk'] text-2xl font-bold text-emerald-600 dark:text-emerald-400">96.4%</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">High Quality</span>
            </div>
          </div>
        </div>

        {/* Filter & View Controls Bar */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 dark:bg-slate-850 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              id="projects-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name, niche, or platform..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none shadow-xs"
            />
          </div>

          {/* Status Chips & Layout Switcher */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-white dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 text-xs shadow-xs">
              <button
                id="filter-proj-all"
                onClick={() => setStatusFilter('all')}
                className={`rounded-md px-2.5 py-1 font-bold transition-colors ${
                  statusFilter === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                All ({projects.length})
              </button>
              <button
                id="filter-proj-active"
                onClick={() => setStatusFilter('active')}
                className={`rounded-md px-2.5 py-1 font-bold transition-colors ${
                  statusFilter === 'active' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Active ({activeCount})
              </button>
              <button
                id="filter-proj-paused"
                onClick={() => setStatusFilter('paused')}
                className={`rounded-md px-2.5 py-1 font-bold transition-colors ${
                  statusFilter === 'paused' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Paused ({pausedCount})
              </button>
            </div>

            {/* View Mode Toggle */}
            <div className="hidden sm:flex items-center rounded-lg bg-white dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 shadow-xs">
              <button
                id="view-mode-grid-btn"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                id="view-mode-table-btn"
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'table' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Table View"
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RESPONSIVE PROJECTS DISPLAY: GRID OR TABLE */}
        {/* ========================================================================= */}
        {filteredProjects.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center bg-white dark:bg-slate-900 shadow-xs">
            <Layers className="mx-auto h-10 w-10 text-slate-400 dark:text-slate-500 mb-3" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">No Projects Found</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Create your first automation project to start scheduling reels 24 hours in advance.
            </p>
            <button
              onClick={onOpenCreateProject}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 shadow-xs"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Create Project</span>
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          
          /* RESPONSIVE GRID (Mobile: 1 col, Tablet: 2 cols, Desktop: 3 cols) */
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((proj) => {
              const niche = NICHE_INFO[proj.niche] || NICHE_INFO.tech_ai;
              const style = VIDEO_STYLES[proj.videoStyle] || VIDEO_STYLES.kinetic_typography;
              const isActive = proj.status === 'active';

              return (
                <div
                  key={proj.id}
                  id={`project-card-${proj.id}`}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs transition-all hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md"
                >
                  
                  {/* Card Top: Status & Niche */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                          <span>{niche.emoji}</span>
                          <span>{niche.label}</span>
                        </span>
                        <span className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          {formatDurationBadge(proj.videoFormatType, proj.targetDurationSec)}
                        </span>
                      </div>

                      {/* Status Toggle Button */}
                      <button
                        id={`toggle-status-btn-${proj.id}`}
                        onClick={() => onToggleStatus(proj.id, proj.status)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold border transition-colors ${
                          isActive
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                            : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/60'
                        }`}
                        title={isActive ? 'Click to Pause Automation' : 'Click to Resume Automation'}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-emerald-600 animate-pulse' : 'bg-amber-500'}`} />
                        <span>{isActive ? 'Active' : 'Paused'}</span>
                      </button>
                    </div>

                    {/* Project Title & Description */}
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {proj.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {proj.description}
                    </p>

                    {/* Connected Platforms Bar */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      {proj.platforms.map((pKey) => {
                        const p = PLATFORM_INFO[pKey];
                        if (!p) return null;
                        return (
                          <div
                            key={pKey}
                            className="flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold border"
                            style={{ 
                              backgroundColor: `${p.color}15`, 
                              borderColor: `${p.color}30`, 
                              color: p.color 
                            }}
                          >
                            <span>{p.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Middle Metrics Box */}
                  <div className="my-5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 p-3">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Daily Posts</span>
                        <div className="font-mono text-base font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                          {proj.dailyFrequency}x
                        </div>
                      </div>

                      <div className="border-x border-slate-200 dark:border-slate-750">
                        <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Generated</span>
                        <div className="font-mono text-base font-bold text-slate-900 dark:text-white mt-0.5">
                          {proj.stats?.totalGenerated || 0}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Next Drop</span>
                        <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300 mt-1 truncate">
                          Tomorrow
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                      <span>Schedule: <strong className="text-slate-700 dark:text-slate-300">{proj.scheduleTimeSlots.join(', ')}</strong></span>
                      <span>{proj.timezone.split(' ')[0]}</span>
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    
                    {/* View 24h Queue */}
                    <button
                      id={`proj-view-queue-btn-${proj.id}`}
                      onClick={() => onViewProjectQueue(proj.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-750 hover:text-slate-900 dark:hover:text-white transition-all shadow-xs active:scale-95"
                    >
                      <Clock className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                      <span>24h Queue</span>
                    </button>

                    {/* Instant Run / Trigger */}
                    <button
                      id={`proj-run-now-btn-${proj.id}`}
                      onClick={() => onTriggerInstantRun(proj)}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-3 py-2 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-all active:scale-95"
                      title="Trigger Instant Reel Generation for Tomorrow"
                    >
                      <Zap className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                      <span className="hidden sm:inline">Run Now</span>
                    </button>

                    {/* Delete Project */}
                    <button
                      id={`proj-delete-btn-${proj.id}`}
                      onClick={() => setDeleteConfirmId(proj.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 dark:text-slate-500 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-600 dark:hover:text-red-400 border border-transparent transition-all"
                      title="Delete Project"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

        ) : (

          /* DETAILED TABLE VIEW (Optimized for desktop and wider screens) */
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs transition-colors">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 font-bold text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3.5">Project Name</th>
                  <th className="px-4 py-3.5">Niche & Style</th>
                  <th className="px-4 py-3.5">Format & Duration</th>
                  <th className="px-4 py-3.5">Platforms</th>
                  <th className="px-4 py-3.5">Daily Freq</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Total Videos</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredProjects.map((proj) => {
                  const niche = NICHE_INFO[proj.niche] || NICHE_INFO.tech_ai;
                  const isActive = proj.status === 'active';

                  return (
                    <tr key={proj.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/60 transition-colors">
                      <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-white">
                        <div className="flex flex-col">
                          <span>{proj.name}</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal line-clamp-1">{proj.description}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center gap-1 rounded bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                          {niche.emoji} {niche.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          {formatDurationBadge(proj.videoFormatType, proj.targetDurationSec)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1">
                          {proj.platforms.map((pKey) => {
                            const p = PLATFORM_INFO[pKey];
                            return (
                              <span
                                key={pKey}
                                className="rounded px-1.5 py-0.5 text-[10px] font-bold"
                                style={{ backgroundColor: `${p.color}15`, color: p.color }}
                              >
                                {p.name.slice(0, 2)}
                              </span>
                            );
                          })}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {proj.dailyFrequency} posts/day
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => onToggleStatus(proj.id, proj.status)}
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                            isActive
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                              : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                          }`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-emerald-600 animate-pulse' : 'bg-amber-500'}`} />
                          <span>{isActive ? 'Active' : 'Paused'}</span>
                        </button>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-slate-700 dark:text-slate-300 font-bold">
                        {proj.stats?.totalGenerated || 0}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => onViewProjectQueue(proj.id)}
                            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-750 shadow-xs"
                          >
                            24h Queue
                          </button>
                          <button
                            onClick={() => onTriggerInstantRun(proj)}
                            className="rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 px-2.5 py-1 text-[11px] font-bold hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
                          >
                            Run
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(proj.id)}
                            className="rounded-lg p-1 text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirmId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl text-slate-900 dark:text-white">
              <div className="flex items-center gap-3 text-red-600 dark:text-red-400 mb-3">
                <AlertTriangle className="h-6 w-6" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Delete Automation Project?</h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mb-5 leading-relaxed">
                This will permanently delete this project and remove any queued 24-hour video previews.
              </p>
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDeleteConfirmId(null)}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteProject(deleteConfirmId);
                    setDeleteConfirmId(null);
                  }}
                  className="rounded-xl bg-red-600 px-5 py-2 text-xs font-bold text-white hover:bg-red-700"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
