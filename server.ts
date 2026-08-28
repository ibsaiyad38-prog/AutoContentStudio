import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { SEED_PROJECTS, SEED_QUEUED_VIDEOS, SEED_CONNECTED_ACCOUNTS } from './src/data/mockData';
import { Project, QueuedVideo, ConnectedAccountDetail, SocialPlatform } from './src/types';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store with seeds
let projects: Project[] = [...SEED_PROJECTS];
let queuedVideos: QueuedVideo[] = [...SEED_QUEUED_VIDEOS];
let connectedAccounts: ConnectedAccountDetail[] = [...SEED_CONNECTED_ACCOUNTS];

// Server-side Gemini AI Client with User-Agent header
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// -------------------------------------------------------------
// API Endpoints
// -------------------------------------------------------------

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), aiReady: !!aiClient });
});

// 2. Overview Stats
app.get('/api/stats', (req, res) => {
  const activeProjects = projects.filter((p) => p.status === 'active').length;
  const totalGenerated = projects.reduce((acc, p) => acc + (p.stats?.totalGenerated || 0), 0);
  const totalApproved = projects.reduce((acc, p) => acc + (p.stats?.approvedCount || 0), 0);
  const pendingQueue = queuedVideos.filter((v) => v.status === 'pending_approval').length;
  const totalPostsDaily = projects
    .filter((p) => p.status === 'active')
    .reduce((acc, p) => acc + (p.dailyFrequency || 1), 0);

  const approvalRate = totalGenerated > 0 ? Math.round((totalApproved / totalGenerated) * 100) : 94;

  const connectedPlatformsCount = connectedAccounts.filter((a) => a.connected).length;

  res.json({
    activeProjects,
    totalGenerated,
    totalApproved,
    pendingQueue,
    totalPostsDaily,
    approvalRate,
    connectedPlatformsCount,
    totalPlatformsAvailable: connectedAccounts.length,
    estDailyReach: totalPostsDaily * 35000,
  });
});

// 2.1 Social Accounts Management Endpoints
app.get('/api/accounts', (req, res) => {
  res.json({ accounts: connectedAccounts });
});

app.post('/api/accounts/connect', (req, res) => {
  try {
    const { platform, handle, accountName, authMethod, webhookUrl, channelId, targetCategory } = req.body;
    if (!platform) {
      return res.status(400).json({ error: 'Platform is required' });
    }

    const idx = connectedAccounts.findIndex((a) => a.platform === platform);
    const updatedAccount: ConnectedAccountDetail = {
      platform,
      handle: handle || `@${platform}_creator`,
      accountName: accountName || `${platform.toUpperCase()} Channel`,
      connected: true,
      followers: `${(Math.floor(Math.random() * 80) + 10).toFixed(1)}K`,
      authMethod: authMethod || 'oauth2',
      lastSyncedAt: 'Just now',
      status: 'active',
      webhookUrl: webhookUrl || undefined,
      channelId: channelId || undefined,
      targetCategory: targetCategory || 'Main Broadcast Channel'
    };

    if (idx !== -1) {
      connectedAccounts[idx] = updatedAccount;
    } else {
      connectedAccounts.push(updatedAccount);
    }

    res.json({ success: true, account: updatedAccount });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Connection failed' });
  }
});

app.post('/api/accounts/disconnect', (req, res) => {
  try {
    const { platform } = req.body;
    const idx = connectedAccounts.findIndex((a) => a.platform === platform);
    if (idx !== -1) {
      connectedAccounts[idx] = {
        ...connectedAccounts[idx],
        connected: false,
        status: 'disconnected',
        lastSyncedAt: undefined
      };
      return res.json({ success: true, account: connectedAccounts[idx] });
    }
    res.status(404).json({ error: 'Platform account not found' });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Disconnection failed' });
  }
});

app.post('/api/accounts/test-broadcast', (req, res) => {
  try {
    const { platform } = req.body;
    const acc = connectedAccounts.find((a) => a.platform === platform);
    if (!acc) {
      return res.status(404).json({ error: 'Account not found' });
    }
    
    // Simulate test ping/webhook handshake
    res.json({
      success: true,
      platform,
      handle: acc.handle,
      status: 'verified',
      pingMs: Math.floor(Math.random() * 45) + 25,
      message: `Successfully sent test broadcast handshake to ${platform.toUpperCase()} (${acc.handle})`,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Test broadcast failed' });
  }
});

// 3. Projects CRUD
app.get('/api/projects', (req, res) => {
  res.json({ projects });
});

app.post('/api/projects', async (req, res) => {
  try {
    const data = req.body;
    const newId = `proj-${Date.now().toString(36)}`;
    
    const videoFormatType = data.videoFormatType || (data.targetDurationSec > 180 ? 'long_video' : 'reel');
    const targetDurationSec = Number(data.targetDurationSec) || (videoFormatType === 'long_video' ? 900 : 120);
    const targetDurationMinutes = data.targetDurationMinutes || Math.round(targetDurationSec / 60);

    const newProject: Project = {
      id: newId,
      name: data.name || 'Untitled Automation',
      description: data.description || 'AI-driven social video automation pipeline.',
      platforms: data.platforms || ['tiktok', 'instagram'],
      accountType: data.accountType || 'creator',
      niche: data.niche || 'tech_ai',
      videoStyle: data.videoStyle || 'kinetic_typography',
      videoFormatType,
      dailyFrequency: Number(data.dailyFrequency) || 2,
      scheduleTimeSlots: data.scheduleTimeSlots || ['09:00', '18:00'],
      timezone: data.timezone || 'America/New_York (EST)',
      language: data.language || 'en',
      targetDurationSec,
      targetDurationMinutes,
      autoApprove: Boolean(data.autoApprove),
      status: 'active',
      createdAt: new Date().toISOString(),
      stats: {
        totalGenerated: 1,
        approvedCount: data.autoApprove ? 1 : 0,
        skippedCount: 0,
        avgEngagementRate: 9.8,
        lastGeneratedAt: 'Just now',
        nextScheduledAt: `Tomorrow, ${data.scheduleTimeSlots?.[0] || '09:00'}`,
      },
      connectedAccounts: data.connectedAccounts || {
        tiktok: { handle: `@${(data.name || 'creator').toLowerCase().replace(/\s+/g, '')}`, connected: true, followers: '10.5K' },
      },
    };

    projects.unshift(newProject);

    // Auto-generate a 24h advance preview item for this newly generated project
    const advanceVideoId = `vid-${Date.now().toString(36)}-1`;
    const primaryPlatform = newProject.platforms[0] || 'tiktok';

    let initialHook = data.customPrompt || `The secret ${newProject.niche.replace('_', ' ')} breakdown that changes everything...`;
    let initialScript = videoFormatType === 'long_video'
      ? `Welcome to this deep-dive masterclass on ${newProject.name}. In this comprehensive session, we explore foundational concepts, detailed architectural mechanics, real-world case studies, and complete implementation protocols.`
      : `Here is how you automate your entire growth pipeline in 2026. Step 1: define your key metrics. Step 2: let intelligent algorithms handle production.`;
    let initialHeadline = `${newProject.name}: 24h Advance ${videoFormatType === 'long_video' ? 'Deep-Dive' : 'Reel'}`;

    let generatedChapters: any[] | undefined = undefined;
    if (videoFormatType === 'long_video') {
      const stepSec = Math.floor(targetDurationSec / 4);
      generatedChapters = [
        { timestamp: '00:00', startSec: 0, title: 'Introduction & Core Premise', summary: 'Setting up the blueprint and expectations.' },
        { timestamp: `${Math.floor(stepSec / 60).toString().padStart(2, '0')}:${(stepSec % 60).toString().padStart(2, '0')}`, startSec: stepSec, title: 'Core Mechanics & Strategy', summary: 'Deep dive into the underlying architecture.' },
        { timestamp: `${Math.floor((stepSec * 2) / 60).toString().padStart(2, '0')}:${((stepSec * 2) % 60).toString().padStart(2, '0')}`, startSec: stepSec * 2, title: 'Step-by-Step Implementation', summary: 'Live code review and practical workflows.' },
        { timestamp: `${Math.floor((stepSec * 3) / 60).toString().padStart(2, '0')}:${((stepSec * 3) % 60).toString().padStart(2, '0')}`, startSec: stepSec * 3, title: 'Key Takeaways & Action Plan', summary: 'Summary and downloadable resources.' }
      ];
    }

    // If Gemini is available, attempt real AI generation
    if (aiClient) {
      try {
        const prompt = `You are a professional video creator specializing in ${videoFormatType === 'long_video' ? 'long-form comprehensive YouTube tutorials (1 to 60 minutes)' : 'high-retention viral reels (1 to 3 minutes)'}.
        Generate a video concept for a ${newProject.niche} project called "${newProject.name}".
        Target Duration: ${targetDurationMinutes} minutes (${targetDurationSec} seconds). Format type: ${videoFormatType}.
        Format as JSON with keys: hook (punchy opening line), headline (catchy title), script (full spoken script outline for ${targetDurationMinutes} min), caption (social caption), hashtags (array of 4-5 tags).`;
        
        const response = await aiClient.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                hook: { type: Type.STRING },
                headline: { type: Type.STRING },
                script: { type: Type.STRING },
                caption: { type: Type.STRING },
                hashtags: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              },
              required: ['hook', 'headline', 'script', 'caption', 'hashtags']
            }
          }
        });

        if (response.text) {
          const parsed = JSON.parse(response.text);
          initialHook = parsed.hook || initialHook;
          initialHeadline = parsed.headline || initialHeadline;
          initialScript = parsed.script || initialScript;
        }
      } catch (err) {
        console.error('Server AI generation fallback:', err);
      }
    }

    const newQueuedVideo: QueuedVideo = {
      id: advanceVideoId,
      projectId: newProject.id,
      projectName: newProject.name,
      platform: primaryPlatform,
      scheduledFor: `Tomorrow at ${newProject.scheduleTimeSlots[0] || '09:00 AM'} (in 24h 00m)`,
      status: newProject.autoApprove ? 'approved' : 'pending_approval',
      videoFormatType,
      hook: initialHook,
      headline: initialHeadline,
      script: initialScript,
      captionText: `${initialHook} 🔥 Check out the full breakdown and comment below! #${newProject.niche}`,
      hashtags: [`#${newProject.niche}`, '#viral', '#trending', '#autocontent', videoFormatType === 'long_video' ? '#deepdive' : '#reels'],
      durationSec: newProject.targetDurationSec,
      language: newProject.language,
      videoStyle: newProject.videoStyle,
      thumbnailGradient: videoFormatType === 'long_video' ? 'from-blue-950 via-slate-900 to-indigo-950' : 'from-indigo-950 via-slate-900 to-purple-950',
      backgroundTheme: 'cyber_grid',
      audioTrack: {
        voice: 'AI Neural Voice Pro',
        mood: videoFormatType === 'long_video' ? 'Authoritative & Technical' : 'Fast-Paced & Engaging',
        musicTrack: videoFormatType === 'long_video' ? 'Deep Focus Flow Ambient' : 'Cyber Momentum Beat (126 BPM)',
      },
      chapters: generatedChapters,
      captionSegments: [
        { startSec: 0, endSec: 3.5, text: initialHook },
        { startSec: 3.5, endSec: 8.0, text: initialScript.slice(0, 90) },
        { startSec: 8.0, endSec: 15.0, text: initialScript.slice(90, 180) || "Double tap and follow for daily automated breakdowns!" },
      ],
      metricsPrediction: {
        viralScore: 94,
        estViews: videoFormatType === 'long_video' ? '300K - 850K' : '120K - 300K',
        estShares: '4.8K',
      },
    };

    queuedVideos.unshift(newQueuedVideo);

    res.status(201).json({ project: newProject, queuedVideo: newQueuedVideo });
  } catch (error: any) {
    console.error('Error creating project:', error);
    res.status(500).json({ error: error.message || 'Failed to create project' });
  }
});

app.put('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Project not found' });
  }

  projects[index] = {
    ...projects[index],
    ...req.body,
    id, // protect id
  };

  res.json({ project: projects[index] });
});

app.delete('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  projects = projects.filter((p) => p.id !== id);
  queuedVideos = queuedVideos.filter((v) => v.projectId !== id);
  res.json({ success: true });
});

// 4. Queued Videos (24h Advance Preview Queue)
app.get('/api/queue', (req, res) => {
  res.json({ queue: queuedVideos });
});

app.post('/api/queue/:id/action', async (req, res) => {
  try {
    const { id } = req.params;
    const { action, feedback } = req.body; // action: 'approve' | 'skip' | 'regenerate'

    const videoIndex = queuedVideos.findIndex((v) => v.id === id);
    if (videoIndex === -1) {
      return res.status(404).json({ error: 'Video not found' });
    }

    const currentVideo = queuedVideos[videoIndex];

    if (action === 'approve') {
      currentVideo.status = 'approved';
      currentVideo.reviewedAt = new Date().toISOString();
      // update project stats
      const proj = projects.find((p) => p.id === currentVideo.projectId);
      if (proj && proj.stats) {
        proj.stats.approvedCount += 1;
      }
      return res.json({ video: currentVideo, action: 'approved' });
    }

    if (action === 'skip') {
      currentVideo.status = 'skipped';
      currentVideo.reviewedAt = new Date().toISOString();
      // update project stats
      const proj = projects.find((p) => p.id === currentVideo.projectId);
      if (proj && proj.stats) {
        proj.stats.skippedCount += 1;
      }
      return res.json({ video: currentVideo, action: 'skipped' });
    }

    if (action === 'regenerate') {
      currentVideo.status = 'pending_approval';

      // Perform AI regeneration if key is present, otherwise smart variations
      if (aiClient) {
        try {
          const prompt = `Regenerate a viral short-form video concept. 
          Current Hook: "${currentVideo.hook}". 
          Topic / Platform: ${currentVideo.platform}, Style: ${currentVideo.videoStyle}.
          User Feedback / Twist: "${feedback || 'Make it more urgent, intriguing, and punchier with higher retention'}".
          Return JSON with keys: hook, headline, script (30-40 words), caption, hashtags (array of 4).`;

          const response = await aiClient.models.generateContent({
            model: 'gemini-3.7-flash',
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  hook: { type: Type.STRING },
                  headline: { type: Type.STRING },
                  script: { type: Type.STRING },
                  caption: { type: Type.STRING },
                  hashtags: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ['hook', 'headline', 'script', 'caption', 'hashtags']
              }
            }
          });

          if (response.text) {
            const parsed = JSON.parse(response.text);
            currentVideo.hook = parsed.hook || currentVideo.hook;
            currentVideo.headline = parsed.headline || currentVideo.headline;
            currentVideo.script = parsed.script || currentVideo.script;
            currentVideo.captionText = parsed.caption || currentVideo.captionText;
            currentVideo.hashtags = parsed.hashtags || currentVideo.hashtags;
            currentVideo.captionSegments = [
              { startSec: 0, endSec: 3.2, text: currentVideo.hook },
              { startSec: 3.2, endSec: 7.5, text: currentVideo.script.slice(0, 80) },
              { startSec: 7.5, endSec: 12.0, text: currentVideo.script.slice(80, 160) || "Follow for tomorrow's automated drop!" },
            ];
          }
        } catch (genErr) {
          console.error('Gemini video regeneration fallback:', genErr);
          currentVideo.hook = `[Regenerated] Why 99% of people fail at this (and the 1 fix)...`;
          currentVideo.headline = `Next-Level Strategic Shift [Updated]`;
        }
      } else {
        currentVideo.hook = `[AI Re-Roll] The unexpected truth everyone ignores...`;
        currentVideo.headline = `Upgraded Viral Script [Iteration 2]`;
      }

      currentVideo.metricsPrediction = {
        viralScore: Math.floor(Math.random() * 8) + 91,
        estViews: '250K - 600K',
        estShares: '6.4K',
      };

      return res.json({ video: currentVideo, action: 'regenerated' });
    }

    res.status(400).json({ error: 'Unknown action' });
  } catch (error: any) {
    console.error('Queue action error:', error);
    res.status(500).json({ error: error.message || 'Action failed' });
  }
});

// 5. AI Script & Video Generation Helper
app.post('/api/ai/generate-script', async (req, res) => {
  try {
    const { platform, niche, style, durationSec, videoFormatType, customPrompt, tone, language } = req.body;
    const isLong = videoFormatType === 'long_video' || (durationSec && durationSec > 180);
    const durationMinutes = Math.max(1, Math.round((durationSec || (isLong ? 900 : 120)) / 60));

    if (!aiClient) {
      // Fallback pre-calculated high-quality script if API key is not yet set
      if (isLong) {
        return res.json({
          hook: `The definitive masterclass guide to modern ${niche || 'systems architecture'}.`,
          headline: `Complete 2026 ${niche || 'Engineering'} Deep-Dive`,
          script: `In this ${durationMinutes}-minute comprehensive deep dive, we walk through the end-to-end architecture, underlying design patterns, real production metrics, and common pitfalls to avoid.`,
          caption: `Level up your mastery with our in-depth ${durationMinutes}-min breakdown. Timestamps in chapters! 💡 #deepdive #tutorial #mastery #education`,
          hashtags: ['#deepdive', '#tutorial', '#masterclass', '#youtube', '#engineering'],
          estimatedViralScore: 96,
          voiceSuggestion: 'Professor Eric (Authoritative & Pedagogical)',
        });
      }

      return res.json({
        hook: `Stop making this huge mistake in ${niche || 'content creation'}!`,
        headline: `The Ultimate 2026 ${niche || 'Growth'} Reel`,
        script: `Here is the single biggest secret that 10x creators use every single day. First, hook attention in 1.5 seconds. Second, provide one actionable breakthrough without fluff. Third, trigger comments with a polar question.`,
        caption: `Stop overcomplicating your process. Follow this 3-step framework today! 🚀 #automation #creator #viral #reels`,
        hashtags: ['#automation', '#creator', '#viral', '#reels', '#trending'],
        estimatedViralScore: 93,
        voiceSuggestion: 'Marcus (Neural Studio)',
      });
    }

    const systemPrompt = isLong
      ? `You are an expert long-form video producer and educator specializing in high-engagement YouTube deep dives and masterclasses (1 to 60 minutes).
    Write a comprehensive script structure in ${language || 'English'} for a ${durationMinutes}-minute long video.
    Platform: ${platform || 'YouTube'}
    Niche: ${niche || 'Tech & AI'}
    Video Visual Style: ${style || 'Faceless Explainer'}
    Tone: ${tone || 'Authoritative, Pedagogical, In-Depth'}
    User Focus: ${customPrompt || 'Comprehensive multi-chapter breakdown'}

    Return JSON with:
    - hook: High-converting opening teaser (under 16 words)
    - headline: Display title for the long video
    - script: Rich script outline / spoken text for the ${durationMinutes}-minute video breakdown
    - caption: Complete YouTube description with call to action
    - hashtags: 4 to 6 relevant hashtags
    - captionSegments: Array of { startSec, endSec, text } with synchronized subtitle segments
    - estimatedViralScore: Number from 80 to 99
    - voiceSuggestion: Recommended voice tone`
      : `You are a world-class viral video scriptwriter specializing in short-form videos (TikTok, Instagram Reels, YouTube Shorts, 1 to 3 minutes).
    Write a high-retention script in ${language || 'English'} for a ${durationMinutes}-minute reel (${durationSec || 120} seconds).
    Platform: ${platform || 'TikTok'}
    Niche: ${niche || 'Tech & AI'}
    Video Visual Style: ${style || 'Kinetic Typography'}
    Tone: ${tone || 'Urgent, Authoritative, Highly Engaging'}
    User Idea: ${customPrompt || 'Create a top trending hook and actionable breakdown'}

    Return JSON with:
    - hook: High-converting opening line (under 12 words)
    - headline: Display title for video card
    - script: Full spoken voiceover text timed for ${durationMinutes} minutes
    - caption: Instagram/TikTok ready caption with CTA
    - hashtags: 4 to 6 relevant trending hashtags
    - captionSegments: Array of { startSec, endSec, text } breaking down the script into 3-4 synchronized subtitle chunks.
    - estimatedViralScore: Number from 80 to 99
    - voiceSuggestion: Recommended voice tone`;

    const response = await aiClient.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: systemPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hook: { type: Type.STRING },
            headline: { type: Type.STRING },
            script: { type: Type.STRING },
            caption: { type: Type.STRING },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            captionSegments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  startSec: { type: Type.NUMBER },
                  endSec: { type: Type.NUMBER },
                  text: { type: Type.STRING }
                },
                required: ['startSec', 'endSec', 'text']
              }
            },
            estimatedViralScore: { type: Type.NUMBER },
            voiceSuggestion: { type: Type.STRING }
          },
          required: ['hook', 'headline', 'script', 'caption', 'hashtags', 'captionSegments', 'estimatedViralScore']
        }
      }
    });

    if (!response.text) {
      throw new Error('Empty AI response');
    }

    const result = JSON.parse(response.text);
    res.json(result);
  } catch (error: any) {
    console.error('AI script generation error:', error);
    res.status(500).json({
      error: error.message || 'Failed to generate script with AI',
      fallback: {
        hook: 'This 1 automation trick saves 20 hours every week...',
        headline: 'Automated Social Media Pipeline 2026',
        script: 'Automate your daily posting in 3 simple steps without ever touching video editing software.',
        caption: 'Work smarter, not harder. #automation #productivity',
        hashtags: ['#automation', '#productivity', '#growth'],
      }
    });
  }
});

// 6. AI Translation Endpoint
app.post('/api/ai/translate', async (req, res) => {
  try {
    const { text, targetLanguage } = req.body;
    if (!aiClient) {
      return res.json({ translatedText: text, targetLanguage });
    }

    const prompt = `Translate the following text accurately into ${targetLanguage}. Maintain the punchy, high-retention tone appropriate for social media video scripts. Text: "${text}"`;

    const response = await aiClient.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
    });

    res.json({
      translatedText: response.text?.trim() || text,
      targetLanguage,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------------------------------------------------
// Vite Server Integration
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AutoContent Studio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
