import React, { useState } from 'react';
import { 
  X, 
  Check, 
  Plus, 
  Radio, 
  RefreshCw, 
  Trash2, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Globe, 
  Sparkles, 
  Sliders, 
  ExternalLink,
  ShieldCheck,
  Zap,
  Layers,
  ArrowRight,
  Search,
  Filter
} from 'lucide-react';
import { SocialPlatform, ConnectedAccountDetail } from '../types';
import { PLATFORM_INFO } from '../data/mockData';

interface SocialAccountsModalProps {
  isOpen: boolean;
  onClose: () => void;
  accounts: ConnectedAccountDetail[];
  onConnectAccount: (accountData: Partial<ConnectedAccountDetail> & { platform: SocialPlatform }) => Promise<void>;
  onDisconnectAccount: (platform: SocialPlatform) => Promise<void>;
  onTestBroadcast: (platform: SocialPlatform) => Promise<{ success: boolean; message: string; pingMs?: number }>;
  onShowToast: (type: 'success' | 'info' | 'error', title: string, desc?: string) => void;
}

export const SocialAccountsModal: React.FC<SocialAccountsModalProps> = ({
  isOpen,
  onClose,
  accounts,
  onConnectAccount,
  onDisconnectAccount,
  onTestBroadcast,
  onShowToast,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'video' | 'feed' | 'community' | 'broadcast'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingPlatform, setEditingPlatform] = useState<SocialPlatform | null>(null);
  
  // Connect modal form state
  const [handleInput, setHandleInput] = useState('');
  const [accountNameInput, setAccountNameInput] = useState('');
  const [channelIdInput, setChannelIdInput] = useState('');
  const [webhookUrlInput, setWebhookUrlInput] = useState('');
  const [targetCategoryInput, setTargetCategoryInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testingPlatform, setTestingPlatform] = useState<SocialPlatform | null>(null);

  if (!isOpen) return null;

  const allPlatforms = Object.keys(PLATFORM_INFO) as SocialPlatform[];

  const filteredPlatforms = allPlatforms.filter((pKey) => {
    const info = PLATFORM_INFO[pKey];
    const matchesCategory = activeCategory === 'all' || info.category === activeCategory;
    const matchesSearch = info.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          info.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          pKey.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const connectedCount = accounts.filter((a) => a.connected).length;

  const handleOpenConnect = (pKey: SocialPlatform) => {
    const existing = accounts.find((a) => a.platform === pKey);
    setEditingPlatform(pKey);
    setHandleInput(existing?.handle || `@${pKey}_creator`);
    setAccountNameInput(existing?.accountName || `${PLATFORM_INFO[pKey].name} Channel`);
    setChannelIdInput(existing?.channelId || '');
    setWebhookUrlInput(existing?.webhookUrl || '');
    setTargetCategoryInput(existing?.targetCategory || PLATFORM_INFO[pKey].description);
  };

  const handleSaveConnection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlatform) return;

    setIsSubmitting(true);
    try {
      await onConnectAccount({
        platform: editingPlatform,
        handle: handleInput.trim() || `@${editingPlatform}_hub`,
        accountName: accountNameInput.trim() || `${PLATFORM_INFO[editingPlatform].name} Official`,
        channelId: channelIdInput.trim() || undefined,
        webhookUrl: webhookUrlInput.trim() || undefined,
        targetCategory: targetCategoryInput.trim() || undefined,
        authMethod: PLATFORM_INFO[editingPlatform].authMethod,
      });

      onShowToast(
        'success',
        `${PLATFORM_INFO[editingPlatform].name} Connected!`,
        `Successfully linked ${handleInput} for autonomous 24h publishing.`
      );
      setEditingPlatform(null);
    } catch (err: any) {
      onShowToast('error', 'Connection Failed', err.message || 'Could not link social account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDisconnect = async (pKey: SocialPlatform) => {
    try {
      await onDisconnectAccount(pKey);
      onShowToast('info', `${PLATFORM_INFO[pKey].name} Disconnected`, 'Account unlinked from daily automation.');
    } catch (err: any) {
      onShowToast('error', 'Disconnection Failed', err.message);
    }
  };

  const handleTestPing = async (pKey: SocialPlatform) => {
    setTestingPlatform(pKey);
    try {
      const res = await onTestBroadcast(pKey);
      if (res.success) {
        onShowToast('success', `Handshake Verified (${res.pingMs}ms)`, res.message);
      } else {
        onShowToast('error', 'Broadcast Test Failed', res.message);
      }
    } catch (err: any) {
      onShowToast('error', 'Test Failed', err.message);
    } finally {
      setTestingPlatform(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/75 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div 
        id="social-accounts-modal-container"
        className="relative w-full max-w-5xl max-h-[calc(100vh-1rem)] sm:max-h-[calc(100vh-2rem)] md:max-h-[calc(100vh-3rem)] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden my-auto text-slate-900 dark:text-white flex flex-col transition-all"
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-850 px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 dark:bg-indigo-500 text-white shadow-xs shrink-0">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-['Space_Grotesk'] text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Connected Social Media Channels
                </h3>
                <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  {connectedCount} of {allPlatforms.length} Connected
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Connect YouTube, TikTok, Twitch, Instagram, Pinterest, Snapchat, Facebook, X/Twitter, Reddit, Threads, LinkedIn, Telegram, WhatsApp & Discord for auto-dispatch.
              </p>
            </div>
          </div>

          <button
            id="close-social-modal-btn"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-750 dark:hover:text-slate-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filter and Search Bar */}
        <div className="shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            {[
              { id: 'all', label: 'All Channels (14)' },
              { id: 'video', label: '🎥 Video & Shorts (6)' },
              { id: 'feed', label: '📱 Feeds & Micro-Posts (4)' },
              { id: 'broadcast', label: '⚡ Broadcast Channels (2)' },
              { id: 'community', label: '💬 Communities (2)' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-indigo-600 dark:bg-indigo-500 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-750 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative min-w-[200px] flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Search platform..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-850 focus:outline-none"
            />
          </div>
        </div>

        {/* Platforms List Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 bg-slate-50/50 dark:bg-slate-900/50">
          {filteredPlatforms.map((pKey) => {
            const info = PLATFORM_INFO[pKey];
            const account = accounts.find((a) => a.platform === pKey && a.connected);
            const isConnected = !!account;

            return (
              <div
                key={pKey}
                className={`relative rounded-xl border p-4 transition-all flex flex-col justify-between ${
                  isConnected
                    ? 'border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/30 dark:bg-indigo-950/20 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Top Bar: Icon + Name + Status */}
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl font-bold text-sm shadow-xs"
                        style={{ backgroundColor: `${info.color}15`, color: info.color }}
                      >
                        {info.name.slice(0, 2)}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-['Space_Grotesk'] text-sm font-bold text-slate-900 dark:text-white">
                            {info.name}
                          </h4>
                          <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                            {info.aspectRatio}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                          {info.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        isConnected
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {isConnected ? (
                        <>
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <span>Connected</span>
                        </>
                      ) : (
                        <span>Not Linked</span>
                      )}
                    </span>
                  </div>

                  {/* Connected Account Details Sub-box */}
                  {isConnected && account && (
                    <div className="my-3 rounded-lg border border-slate-200 dark:border-slate-750 bg-white dark:bg-slate-800 p-2.5 text-xs space-y-1 shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-indigo-950 dark:text-indigo-200 truncate">{account.handle}</span>
                        <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          {account.followers || 'Ready'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="truncate">{account.targetCategory || info.category}</span>
                        <span>Synced {account.lastSyncedAt || 'Recently'}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Action Buttons */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 mt-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400 font-mono">
                      Auth: <span className="uppercase text-slate-700 dark:text-slate-300 font-bold">{info.authMethod.replace('_', ' ')}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {isConnected ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleTestPing(pKey)}
                          disabled={testingPlatform === pKey}
                          className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors shadow-xs"
                          title="Send test broadcast ping"
                        >
                          <RefreshCw className={`h-3 w-3 ${testingPlatform === pKey ? 'animate-spin text-indigo-600 dark:text-indigo-400' : ''}`} />
                          <span>{testingPlatform === pKey ? 'Testing...' : 'Test Ping'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenConnect(pKey)}
                          className="rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
                          title="Edit settings"
                        >
                          <Sliders className="h-3 w-3" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDisconnect(pKey)}
                          className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 p-1.5 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/60 transition-colors"
                          title="Disconnect account"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOpenConnect(pKey)}
                        className="flex items-center gap-1.5 rounded-lg bg-indigo-600 dark:bg-indigo-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-all active:scale-95"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Connect {info.name}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span>Encrypted OAuth2 Tokens & Secure Webhook Dispatch Pipelines</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-900 dark:bg-slate-100 px-5 py-2 text-xs font-bold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white transition-colors"
          >
            Done & Save Settings
          </button>
        </div>
      </div>

      {/* Connect / Edit Sub-Modal */}
      {editingPlatform && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-lg max-h-[calc(100vh-2rem)] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-2xl text-slate-900 dark:text-white my-auto">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl font-bold text-sm"
                  style={{ 
                    backgroundColor: `${PLATFORM_INFO[editingPlatform].color}15`, 
                    color: PLATFORM_INFO[editingPlatform].color 
                  }}
                >
                  {PLATFORM_INFO[editingPlatform].name.slice(0, 2)}
                </span>
                <div>
                  <h4 className="font-['Space_Grotesk'] text-base font-bold text-slate-900 dark:text-white">
                    Connect {PLATFORM_INFO[editingPlatform].name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {PLATFORM_INFO[editingPlatform].description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setEditingPlatform(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveConnection} className="space-y-4">
              {/* Handle / Username */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Channel Handle / Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="@your_channel_or_handle"
                  value={handleInput}
                  onChange={(e) => setHandleInput(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none shadow-xs"
                />
              </div>

              {/* Display / Account Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Display Account Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Official Creator Channel"
                  value={accountNameInput}
                  onChange={(e) => setAccountNameInput(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none shadow-xs"
                />
              </div>

              {/* Platform Specific Inputs */}
              {(editingPlatform === 'discord' || editingPlatform === 'telegram' || editingPlatform === 'whatsapp' || editingPlatform === 'reddit') && (
                <div className="rounded-xl border border-indigo-100 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/30 p-3 space-y-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-300">
                    Platform Delivery Configuration
                  </div>

                  {editingPlatform === 'discord' && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Discord Webhook URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://discord.com/api/webhooks/..."
                        value={webhookUrlInput}
                        onChange={(e) => setWebhookUrlInput(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                  )}

                  {(editingPlatform === 'telegram' || editingPlatform === 'whatsapp') && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Channel ID / Chat ID
                      </label>
                      <input
                        type="text"
                        placeholder={editingPlatform === 'telegram' ? '@channel_id or -100123456789' : '+1234567890 or channel_jid'}
                        value={channelIdInput}
                        onChange={(e) => setChannelIdInput(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                  )}

                  {editingPlatform === 'reddit' && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Target Subreddits
                      </label>
                      <input
                        type="text"
                        placeholder="r/artificial, r/productivity, r/technology"
                        value={targetCategoryInput}
                        onChange={(e) => setTargetCategoryInput(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Notice */}
              <div className="rounded-lg bg-slate-50 dark:bg-slate-850 p-3 text-[11px] text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  AutoContent Studio will automatically format video aspect ratio, captions, and duration to match {PLATFORM_INFO[editingPlatform].name} standards.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingPlatform(null)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-1.5 rounded-lg bg-indigo-600 dark:bg-indigo-500 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-700 dark:hover:bg-indigo-600 shadow-xs"
                >
                  <Check className="h-4 w-4" />
                  <span>{isSubmitting ? 'Connecting...' : 'Authorize & Connect'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
