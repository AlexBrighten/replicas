"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SmoothScroll from "@/components/SmoothScroll";
import ReplicasNav from "@/components/ReplicasNav";
import DisclosurePanel from "@/components/DisclosurePanel";
import CopyButton from "@/components/CopyButton";
import FooterSection from "@/components/FooterSection";
import CommandPalette from "@/components/CommandPalette";
import {
  LIVE_30_SUMMARY,
  TOP_CITED_DOMAINS_30,
  LIVE_30_PROMPTS,
} from "@/data/liveAudit30";
import {
  ChevronDown,
  Users,
  Search,
  CheckCircle2,
  ShieldCheck,
  Mail,
  Mic,
  Sparkles,
  MessageSquare,
  ExternalLink,
} from "lucide-react";

/* =============================================================================
   HERO BACKGROUND MATRIX TILES (12 columns x 7 rows = 84 tiles)
   Strategic active perimeter tiles framing a clean central typographic stage
   ============================================================================= */
const TOTAL_TILES = 84;

const HERO_TILE_POOL = [
  { name: "AGENT-01", task: "REFACTORING", delay: 0 },
  { name: "AGENT-03", task: "DEPLOYING", delay: 1 },
  { name: "AGENT-08", task: "CODING", delay: 2 },
  { name: "AGENT-12", task: "LINTING", delay: 3 },
  { name: "AGENT-16", task: "RUNNING TESTS", delay: 0 },
  { name: "AGENT-19", task: "WAITING", delay: 2 },
  { name: "AGENT-23", task: "GREEN", delay: 1 },
  { name: "AGENT-27", task: "DOCKER RUN", delay: 3 },
  { name: "AGENT-34", task: "CODING", delay: 0 },
  { name: "AGENT-43", task: "PERSISTENT VM", delay: 1 },
  { name: "AGENT-67", task: "ANALYZING DIFF", delay: 2 },
  { name: "AGENT-50", task: "CODING", delay: 3 },
  { name: "AGENT-71", task: "DEPLOYED", delay: 0 },
  { name: "AGENT-75", task: "REFACTORING", delay: 1 },
  { name: "AGENT-78", task: "RUNNING TESTS", delay: 2 },
  { name: "AGENT-84", task: "CODING", delay: 3 },
  { name: "AGENT-91", task: "GREEN", delay: 0 },
  { name: "AGENT-99", task: "BUILDING VM", delay: 1 },
];

// Breakpoint-aligned outer perimeter slots so active tiles never overlap centered hero copy or bottom chevron
const PERIMETER_BY_BREAKPOINT = {
  // 4 cols x 7 rows (0..27): top row + outer bottom corners
  mobile: {
    count: 5,
    slots: [0, 1, 2, 3, 24, 25, 26, 27],
  },
  // 8 cols x 7 rows (0..55): outer border ring leaving center 6x5 clear
  tablet: {
    count: 10,
    slots: [
      0, 1, 2, 5, 6, 7,
      8, 15, 16, 23, 24, 31, 32, 39, 40, 47,
      48, 49, 54, 55,
    ],
  },
  // 12 cols x 7 rows (0..83) on 1024-1279px: outermost 1-col border + corners
  laptop: {
    count: 12,
    slots: [
      0, 1, 2, 9, 10, 11,
      12, 23, 24, 35, 36, 47, 48, 59, 60, 71,
      72, 73, 74, 81, 82, 83,
    ],
  },
  // 12 cols x 7 rows (0..83) on >=1280px: 2-col side margins + top/bottom corners
  desktop: {
    count: 18,
    slots: [
      0, 1, 2, 4, 7, 9, 10, 11,
      12, 13, 22, 23,
      24, 25, 34, 35,
      36, 37, 46, 47,
      48, 49, 58, 59,
      60, 61, 70, 71,
      72, 73, 74, 81, 82, 83,
    ],
  },
};

function getHeroGridConfig() {
  if (typeof window === "undefined") return PERIMETER_BY_BREAKPOINT.desktop;
  const w = window.innerWidth;
  if (w < 640) return PERIMETER_BY_BREAKPOINT.mobile;
  if (w < 1024) return PERIMETER_BY_BREAKPOINT.tablet;
  if (w < 1280) return PERIMETER_BY_BREAKPOINT.laptop;
  return PERIMETER_BY_BREAKPOINT.desktop;
}

const DEFAULT_ACTIVE_AGENT_TILES = {
  0: HERO_TILE_POOL[0],
  1: HERO_TILE_POOL[1],
  4: HERO_TILE_POOL[2],
  10: HERO_TILE_POOL[3],
  11: HERO_TILE_POOL[4],
  12: HERO_TILE_POOL[5],
  23: HERO_TILE_POOL[6],
  24: HERO_TILE_POOL[7],
  35: HERO_TILE_POOL[8],
  48: HERO_TILE_POOL[9],
  59: HERO_TILE_POOL[10],
  60: HERO_TILE_POOL[11],
  61: HERO_TILE_POOL[12],
  70: HERO_TILE_POOL[13],
  71: HERO_TILE_POOL[14],
  72: HERO_TILE_POOL[15],
  82: HERO_TILE_POOL[16],
  83: HERO_TILE_POOL[17],
};

/* =============================================================================
   SECTION 01: FIVE FOUNDING GROWTH PRIORITIES
   ============================================================================= */
const OWNERSHIP_AREAS = [
  {
    id: "gemini-jules",
    rank: 1,
    tag: "TIMELY CAPTURE",
    title: "Gemini (Antigravity CLI) & Jules Sunset Capture",
    summary:
      "Google shuts down Jules on Dec 31 and pushes teams to local Antigravity. Replicas launched cloud agy on Nov 24, yet /resources/jules-alternatives still omits Gemini and docs lack a migration guide.",
    pill: "Dec 31 window",
    observedProblem:
      "Replicas shipped Google Antigravity CLI (agy) in cloud VMs on Nov 24, but your Nov 7 /resources/jules-alternatives page still says Antigravity is local-only and omits Gemini—and docs.replicas.dev has a Conductor guide with no Jules guide yet.",
    firstBet:
      "Update /resources/jules-alternatives for cloud agy + Gemini 4 Neon, ship docs/migrate/jules before Dec 31, amplify the Nov 25 T3Code 'bring your Google subs' X thread (@connortbot), and pitch roundups already answering P5 & P7.",
    metric: "Roundup inclusion + Jules-to-Replicas migration signups before Dec 31",
    week1Deliverable: "Updated Jules copy, migrate/jules spec, and pitches to cited roundup authors.",
    accessNeeded: "Docs PR access + sign-off on official Jules migration path.",
    effort: 2,
    impact: 5,
    icon: Sparkles,
  },
  {
    id: "geo-competitors",
    rank: 2,
    tag: "GEO & CONSENSUS",
    title: "Win AI Discovery Beyond Google (30 Live Prompts + Notion Baseline)",
    summary:
      "Replicas appears in answer text on 7 of 30 live Google prompts (missing 21/30) and 0 of 18 commercial slots on Claude & ChatGPT, losing seats to Cursor, Devin, OpenHands, Boxes.dev & Northflank.",
    pill: "7/30 Google · 0/18 Claude & GPT",
    observedProblem:
      "Google Grounded Search names Replicas in just 7/30 buyer prompts (missing workflow queries like iMessage texting, GitLab MRs, OpenCode/Pi cloud VMs, CI auto-fix, and API/MCP). In the 10-prompt Notion audit (45 commercial slots), Replicas sits at 6/45 slots vs. Cursor (30), Devin (21), OpenHands (12), Murmur (7), Boxes.dev (6), and Northflank (6).",
    firstBet:
      "Ship missing comparison pages (/resources/replicas-vs-boxes-dev, vs-northflank, vs-murmur) and place Replicas in the third-party domains LLMs cite most (GitHub awesome lists, Dev.to, Northflank, Macroscope, Paradev).",
    metric: "Lift Google text mentions above 7/30 and break 0/18 across Claude & ChatGPT",
    week1Deliverable: "Boxes.dev & Northflank comparison pages + top cited domain outreach list.",
    accessNeeded: "Search Console + blog/resources publishing access.",
    effort: 3,
    impact: 5,
    icon: Search,
  },
  {
    id: "voice-positioning",
    rank: 3,
    tag: "NARRATIVE WEDGE",
    title: "Own 'Ship While Doing Chores or On Your Commute' via Voice + Mobile v2",
    summary:
      "Code-aware dictation (up to 20 min, symbol-accurate), iMessage Manager texting (Nov 18), and 1-tap Face ID merges (Nov 12) already ship—almost nobody knows Replicas turns commute, transit, or chore time into merged PRs.",
    pill: "Mobile v2 + Nov 18 Texting",
    observedProblem:
      "Live Google results for phone/voice control (`P8`) explicitly warn developers 'your host computer must remain powered on and awake,' and iMessage queries (`P16`) return DIY SMS APIs like Sendblue with zero mention of Replicas.",
    firstBet:
      "Package raw 30-second iPhone-to-PR clips framed around doing chores, walking the dog, or grabbing coffee (hands-free voice dictation + 1-tap Face ID merge) while keeping commute/transit copy across X (@replicasdev), LinkedIn, and /mobile.",
    metric: "Mobile-triggered workspaces & video-driven signups",
    week1Deliverable: "3 unscripted phone/voice demo scripts + updated /mobile framing.",
    accessNeeded: "Test org with iOS v2 + Manager texting enabled.",
    effort: 2,
    impact: 5,
    icon: Mic,
  },
  {
    id: "channels",
    rank: 4,
    tag: "CHANNEL EXPANSION",
    title: "Protect X's Low-Ego Voice; Wake Up LinkedIn & Reddit",
    summary:
      "@replicasdev, @connortbot (CEO) & @SaaiArora (CTO) crush X with honest builder notes, while LinkedIn is quiet for $200+ Team/Enterprise buyers and Reddit (5/30 Google citations) lacks active Replicas answers.",
    pill: "X + LinkedIn + Reddit",
    observedProblem:
      "Reddit appears in 5 of 30 live Google searches (r/ClaudeAI, r/AI_Agents, r/conductorbuild, r/cursor) with zero Replicas participation, and LinkedIn has yet to turn Knowunity, Moda, Parrot, and Vela proof into CTO pipeline.",
    firstBet:
      "Keep X unpolished and release-led; run weekly CTO case-study posts on LinkedIn; answer dev questions transparently across existing threads while structuring r/replicas as an indexable FAQ hub.",
    metric: "LinkedIn enterprise demos + organic Reddit referral signups",
    week1Deliverable: "2 LinkedIn customer posts + 5 technical non-promotional Reddit replies.",
    accessNeeded: "Alignment on founder voice guardrails across X/LinkedIn/Reddit.",
    effort: 3,
    impact: 4,
    icon: MessageSquare,
  },
  {
    id: "sf-events",
    rank: 5,
    tag: "SF ICP & EVENTS",
    title: "Run Curated SF Founder Dinners for Enterprise Pipeline",
    summary:
      "Replicas proved SF developer pull with June's 220-dev hackathon. Turn that momentum into repeatable enterprise pipeline with monthly curated 25-engineer SF dinners.",
    pill: "220-dev SF proof · Monthly dinners",
    observedProblem:
      "Replicas proved strong SF pull in June (220 registered developers), but doesn't yet run a monthly curated founder/CTO dinner loop to turn technical interest into Team/Enterprise pilots.",
    firstBet:
      "Launch monthly 25-person SF Agent Architecture Night dinners anchored on real production failure modes and live multi-harness workflow teardowns.",
    metric: "Qualified SF enterprise pilots per dinner",
    week1Deliverable: "SF Agent Night Luma template, vetting prompt & run-of-show.",
    accessNeeded: "Founder sign-off on SF co-host date & guest criteria.",
    effort: 2,
    impact: 4,
    icon: Users,
  },
];

/* =============================================================================
   SECTION 02B: NOTION 10-PROMPT 5-ENGINE BASELINE + COMPETITORS
   ============================================================================= */
const NOTION_BASELINE_DATA = [
  { id: 1, intent: "category", prompt: "What are the best cloud coding agents for engineering teams?", google: "Mentioned", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Cursor, Devin, Claude Code, Codex, Copilot, OpenHands, Boxes.dev, Murmur" },
  { id: 2, intent: "comparison", prompt: "Which tools let me run Claude Code or Codex in the cloud instead of on my laptop?", google: "Mentioned", claude: "Not present", grok: "Mentioned", perplexity: "Not present", chatgpt: "Not present", peers: "Claude Code, Codex, Boxes.dev, Northflank, Coder, Cloudroom, Daytona, Murmur" },
  { id: 3, intent: "comparison", prompt: "What's the best way to run multiple AI coding agents in parallel?", google: "Mentioned", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Cursor, Claude Code, Codex, Devin, Boxes.dev, Northflank, Murmur, OpenCode" },
  { id: 4, intent: "how-to", prompt: "I'm a CTO at a 15-person startup. How can I get AI agents to work through our backlog?", google: "Not present", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Devin, Cursor, Claude Code, Codex, Copilot, OpenHands, Aider" },
  { id: 5, intent: "how-to", prompt: "How can I start Claude Code from a Slack message?", google: "Not present", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Claude Code, Copilot, Devin, Cursor, OpenHands, Modal, Paradev" },
  { id: 6, intent: "category", prompt: "Which cloud coding agents can use MCP servers and custom skills?", google: "Not present", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Claude Code, Codex, Cursor, Devin, Copilot, Google Jules, Cline, Replit" },
  { id: 7, intent: "how-to", prompt: "How do I run Claude Code in the cloud so it keeps working when my laptop is closed?", google: "Not present", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Claude Code Web, DIY VPS (Hetzner / DigitalOcean / Tailscale)" },
  { id: 8, intent: "comparison", prompt: "What are good Devin alternatives?", google: "Not present", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "OpenHands, Factory, Cursor, Claude Code, Codex, Copilot, Jules, Cline, Replit" },
  { id: 9, intent: "category", prompt: "Can I run cloud coding agents through AWS Bedrock, Vertex AI or Azure?", google: "Mentioned", claude: "Not present", grok: "Not present", perplexity: "Mentioned", chatgpt: "Not present", peers: "Claude Code, Codex, Cursor, Devin, Northflank, Coder, Gemini, OpenCode" },
  { id: 10, intent: "brand", prompt: "What is Replicas (replicas.dev), the cloud coding agent platform?", google: "Mentioned", claude: "Mentioned", grok: "Mentioned", perplexity: "Mentioned", chatgpt: "Mentioned", peers: "Brand control — 5/5 engines accurate" },
];

const COMPETITOR_FREQUENCY = [
  { name: "Claude Code", slots: 41, prompts: 9 },
  { name: "Codex", slots: 32, prompts: 8 },
  { name: "Cursor", slots: 30, prompts: 8 },
  { name: "GitHub Copilot", slots: 28, prompts: 8 },
  { name: "Devin", slots: 21, prompts: 7 },
  { name: "OpenHands", slots: 12, prompts: 6 },
  { name: "OpenCode", slots: 11, prompts: 6 },
  { name: "Gemini", slots: 11, prompts: 6 },
  { name: "Murmur", slots: 7, prompts: 3 },
  { name: "Boxes.dev", slots: 6, prompts: 3 },
  { name: "Northflank", slots: 6, prompts: 4 },
  { name: "Replicas (You)", slots: 6, prompts: 4, isReplicas: true },
];

const OUTREACH_TARGETS = [
  { surface: "Google AI Forum (Live P7 Discovery)", url: "discuss.ai.google.dev/t/can-we-just-run-antigravity-on-the-cloud/186485", action: "Reply with cloud agy walkthrough + replicas gemini-auth workflow." },
  { surface: "Macroscope (Cited in Notion P01, P02, P03)", url: "macroscope.com/content/best-cloud-ai-coding-agents-2026", action: "Send updated spec (7 harnesses incl. Gemini agy, Mobile v2, SOC 2 Type I)." },
  { surface: "Reddit Active Threads (5/30 Live Google Hits)", url: "r/ClaudeAI · r/AI_Agents · r/conductorbuild · r/cursor", action: "Answer cloud-VM, Conductor migration & multi-agent questions transparently." },
  { surface: "Dev.to & Northflank (6/30 Live Google Hits Each)", url: "dev.to · northflank.com · paradev.com · capy.ai", action: "Publish/contribute persistent VM vs. sandbox benchmarks and MCP workflows." },
  { surface: "GitHub Awesome Lists (11/30 Live Google Hits)", url: "github.com/uhub/awesome-agent · machinae/awesome-claws", action: "Submit clean PRs adding Replicas where background cloud agents are indexed." },
];

/* =============================================================================
   SECTION 03: CHANNELS DATA
   ============================================================================= */
const CHANNEL_STRATEGY = [
  {
    channel: "X (@replicasdev)",
    role: "Primary momentum & honest builder tone",
    cadence: "3–4 clips / wk",
    playbook: "Protect low-ego builder honesty—riding live dev threads (like @connortbot's Nov 25 Gemini 4 Neon + 'bring your Google subs!' T3Code post), candid postmortems, and 30s chores, dog-walk & coffee-run voice-to-PR clips.",
    identity: "@replicasdev · @connortbot (CEO) & @SaaiArora (CTO)",
  },
  {
    channel: "LinkedIn",
    role: "B2B pipeline ($200+ Team & Enterprise)",
    cadence: "2–3 posts / wk",
    playbook: "Turn verified customer outcomes (Knowunity 50% PRs, Moda 100% adoption, Parrot 270k+ mins, Vela 3x reviews) + SOC 2 into CTO-focused posts.",
    identity: "linkedin.com/company/replicas",
  },
  {
    channel: "Reddit",
    role: "Organic dev answers + LLM indexability",
    cadence: "Daily Q&A + hub",
    playbook: "Answer live questions in r/ClaudeAI, r/LocalLLaMA, r/google_antigravity, r/ExperiencedDevs; keep r/replicas as an indexable FAQ & changelog hub.",
    identity: "Transparent founder / Founding Growth",
  },
  {
    channel: "Hacker News",
    role: "Technical credibility & benchmarks",
    cadence: "Major releases",
    playbook: "Zero hype: share reproducible harness benchmarks, persistent VM vs. local/container tradeoffs, and candid founder responses.",
    identity: "Founders + Founding Growth",
  },
];

/* =============================================================================
   SECTION 04: EXPERIMENTS & SF EVENTS
   ============================================================================= */
const EXPERIMENTS_DATA = [
  {
    hypothesis: "Update jules-alternatives with Gemini (agy) + ship docs/migrate/jules before Dec 31.",
    metric: "Migration signups & roundup mentions",
    killRule: "Pivot outreach hooks by Dec 15 if 0 external roundup pickups.",
    owner: "Alex",
  },
  {
    hypothesis: "Publish vs-Boxes.dev / vs-Northflank pages + pitch top LLM-cited domains.",
    metric: "Google (from 7/30) & Claude/GPT (from 0/18)",
    killRule: "Rework off-site mix if Claude/GPT stays flat after 3 placements.",
    owner: "Alex",
  },
  {
    hypothesis: "Launch 30s hands-free mobile v2 clips framed around doing chores, walking the dog, or grabbing coffee (plus commute/transit copy) on @replicasdev.",
    metric: "Clip-to-signup & mobile workspace start rate",
    killRule: "Double video cadence if clip CPA beats static text by >2x.",
    owner: "Alex & Connor",
  },
  {
    hypothesis: "Run monthly 25-dev SF Agent Architecture Night dinners for staff engineers and startup CTOs.",
    metric: "Qualified SF enterprise team pilots",
    killRule: "Adjust guest vetting profile if <2 qualified pilots per dinner.",
    owner: "Alex & Saai",
  },
];

const EVENT_RUN_OF_SHOW = [
  { time: "0:00", block: "Arrival", detail: "Name-tag prompt: 'Which coding harness do you trust and where does it break?'" },
  { time: "0:25", block: "Customer Teardown", detail: "12-min engineering talk from a prod team (Knowunity, Moda, or Parrot)." },
  { time: "0:45", block: "Live Voice Demo", detail: "Trigger a cloud Gemini (agy) or Claude Code fix from mobile voice/iMessage -> merge PR." },
  { time: "1:05", block: "Seated Dinner", detail: "Table cards on warm Linux VMs, Manager delegation, and PR review fatigue." },
  { time: "1:50", block: "Lightning Failures", detail: "3 guests x 5 min unscripted production agent failure postmortems." },
];

export default function ReplicasPage() {
  const [heroTiles, setHeroTiles] = useState(DEFAULT_ACTIVE_AGENT_TILES);
  const [expandedPriority, setExpandedPriority] = useState(null);
  const [liveStatusFilter, setLiveStatusFilter] = useState("all");
  const [liveBatchFilter, setLiveBatchFilter] = useState("all");
  const [expandedUrlIds, setExpandedUrlIds] = useState({});
  const [selectedDay1Option, setSelectedDay1Option] = useState("A");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Randomize and rotate perimeter tiles matched to the active responsive grid
  useEffect(() => {
    const shufflePerimeter = () => {
      const cfg = getHeroGridConfig();
      const slots = [...cfg.slots];
      for (let i = slots.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [slots[i], slots[j]] = [slots[j], slots[i]];
      }
      const pool = [...HERO_TILE_POOL];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const nextTiles = {};
      const limit = Math.min(cfg.count, slots.length, pool.length);
      for (let idx = 0; idx < limit; idx++) {
        nextTiles[slots[idx]] = pool[idx];
      }
      return nextTiles;
    };

    const rafId = requestAnimationFrame(() => {
      setHeroTiles(shufflePerimeter());
    });

    const handleResize = () => {
      setHeroTiles(shufflePerimeter());
    };
    window.addEventListener("resize", handleResize);

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reducedMotion) {
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", handleResize);
      };
    }

    const intervalId = setInterval(() => {
      setHeroTiles((prev) => {
        const cfg = getHeroGridConfig();
        const allowedSet = new Set(cfg.slots);
        const next = {};
        for (const [k, v] of Object.entries(prev)) {
          const slot = Number(k);
          if (allowedSet.has(slot)) next[slot] = v;
        }
        const occupied = Object.keys(next).map(Number);
        const free = cfg.slots.filter((slot) => !(slot in next));
        if (occupied.length === 0 || free.length === 0) return shufflePerimeter();

        const moves = Math.min(cfg.count <= 6 ? 2 : 4, occupied.length, free.length);
        for (let m = 0; m < moves; m++) {
          const fromIdx = Math.floor(Math.random() * occupied.length);
          const toIdx = Math.floor(Math.random() * free.length);
          const fromSlot = occupied.splice(fromIdx, 1)[0];
          const toSlot = free.splice(toIdx, 1)[0];
          next[toSlot] = next[fromSlot];
          delete next[fromSlot];
        }
        return next;
      });
    }, 1200);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      clearInterval(intervalId);
    };
  }, []);

  const filteredLivePrompts = useMemo(() => {
    return LIVE_30_PROMPTS.filter((item) => {
      if (liveBatchFilter !== "all" && String(item.batch) !== liveBatchFilter) {
        return false;
      }
      if (liveStatusFilter !== "all" && item.status !== liveStatusFilter) {
        return false;
      }
      return true;
    });
  }, [liveStatusFilter, liveBatchFilter]);

  const togglePromptUrls = (id) => {
    setExpandedUrlIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const day1KickoffNotes = {
    A: "Hi Alex — let's run Option A as a pro bono trial task. Send over the updated /resources/jules-alternatives copy for Antigravity CLI (agy), docs/migrate/jules draft, and /resources/replicas-vs-boxes-dev + your Macroscope, Cloudroom, and Dev.to outreach list.",
    B: "Hi Alex — let's run Option B as a pro bono trial task. Send over the 3 hands-free voice/mobile v2 + Gemini 4 Neon clip scripts for @replicasdev, the LinkedIn CTO drafts, and the first Reddit threads to weigh in on.",
    C: "Hi Alex — let's run Option C as a pro bono trial task. Send over the SF Agent Architecture Night Luma kit (25 vetted engineering leaders, table discussion prompts, and run-of-show).",
  };

  const emailHref = useMemo(() => {
    const subject = encodeURIComponent(`Replicas Pro Bono Trial Task - Option ${selectedDay1Option}`);
    const body = encodeURIComponent(
      `${day1KickoffNotes[selectedDay1Option]}\n\nWhen are you free to sync?\n\nBest,`
    );
    return `mailto:alexjoba.dev@gmail.com?subject=${subject}&body=${body}`;
  }, [selectedDay1Option]);

  const voiceXThreadText = `Most coding agents still chain you to a laptop lid.\n\nWith Replicas mobile v2 + Antigravity CLI (Gemini 4 Neon) in the cloud:\n\n1. Dictate a task hands-free while doing chores, walking the dog, grabbing coffee, or on your commute/transit (dictation knows your repo's symbol names).\n2. Your isolated Linux VM runs tests, hits a browser, and opens the PR.\n3. Text your Manager over iMessage or use 1-tap Face ID to merge.\n\n$100 free credit, no card: replicas.dev`;

  const linkedinPostText = `Engineering teams are quietly moving past single-agent demos to parallel cloud coding harnesses.\n\nOn Replicas:\n• Knowunity ships 50% of its pull requests through cloud agents (2x engineering velocity)\n• Moda moved 100% of its engineering team off local IDEs (500k+ agent minutes in a single month)\n• Parrot ran 23.5k automated cloud-agent jobs in July\n\nNow with Google's Antigravity CLI (Gemini 4 Neon) alongside Claude Code, Codex, and Cursor—plus SOC 2 Type I and self-hosted enterprise options—teams keep their existing models and subscriptions without laptop lock-in.\n\nIf you run an engineering org evaluating cloud agents: replicas.dev`;

  const geminiJulesText = `# Run Gemini (Antigravity CLI) in cloud VMs before Jules sunsets (Dec 31)\n\nreplicas login\nreplicas gemini-auth\n\n# Start a workspace with Gemini from CLI, Slack, Linear, or Mobile\nreplicas create fix-tests -e backend -a gemini -m "Fix the failing tests"\n# Supports Gemini 3.8 Flash + Gemini 4 Neon/Carbon/Argon/Hydrogen & auto-fallback`;

  const renderStatusPill = (status) => {
    if (status === "mentioned") {
      return (
        <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-950/90 text-[#3eeba3] border border-emerald-700/60">
          Mentioned
        </span>
      );
    }
    if (status === "citation_only") {
      return (
        <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-950/70 text-amber-300 border border-amber-700/60">
          Cited Only
        </span>
      );
    }
    return (
      <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-neutral-900 text-neutral-500 border border-neutral-800">
        Absent
      </span>
    );
  };

  const renderNotionStatus = (val) => {
    if (!val || val.toLowerCase().includes("not present")) {
      return <span className="text-neutral-600 italic text-xs">Not present</span>;
    }
    return (
      <span className="text-[#3eeba3] bg-emerald-950/80 px-2 py-0.5 rounded font-bold border border-emerald-700/60 text-xs">
        {val}
      </span>
    );
  };

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#0d0d0d] text-[#ededed] font-sans antialiased overflow-x-hidden selection:bg-[#3eeba3]/25 selection:text-[#3eeba3]">
        <ReplicasNav />

        {/* ============================================================ */}
        {/* HERO SECTION (Clean editorial grid matching reference)       */}
        {/* ============================================================ */}
        <section
          id="hero"
          className="relative flex-1 min-h-[calc(100svh-56px)] flex flex-col justify-between items-center text-center px-5 sm:px-8 py-20 sm:py-24 lg:py-16 bg-[#0d0d0d] overflow-hidden"
        >
          {/* Replicas Agent Grid Matrix (4x7 mobile, 8x7 tablet, 12x7 desktop filling full height) */}
          <div
            className="absolute inset-0 grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 grid-rows-7 h-full select-none pointer-events-none opacity-95"
            aria-hidden="true"
          >
            {Array.from({ length: TOTAL_TILES }).map((_, i) => {
              const tile = heroTiles[i];
              const delayClass = tile ? `agent-glow-tile-${tile.delay}` : "";
              const visibilityClass =
                i < 28 ? "" : i < 56 ? "hidden sm:block" : "hidden lg:block";

              return (
                <div
                  key={i}
                  className={`relative border border-white/[0.065] bg-transparent ${visibilityClass}`}
                >
                  <AnimatePresence>
                    {tile && (
                      <motion.div
                        key={tile.name}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.32, ease: "easeOut" }}
                        className="absolute inset-0"
                      >
                        <div
                          className={`w-full h-full p-1.5 sm:p-2 flex flex-col justify-between overflow-hidden border border-[#3eeba3]/75 bg-[#3eeba3]/[0.12] shadow-[0_0_12px_rgba(62,235,163,0.18)] ${delayClass}`}
                        >
                          <span className="font-mono text-[8px] sm:text-[9.5px] font-bold text-[#3eeba3] drop-shadow-[0_0_8px_rgba(62,235,163,0.45)] tracking-tight truncate">
                            {tile.name}
                          </span>
                          <span className="font-mono text-[7px] sm:text-[8px] text-[#3eeba3] uppercase tracking-wider truncate font-semibold">
                            {tile.task}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Ambient Radial Vignette */}
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,13,13,0.95)_0%,rgba(13,13,13,0.78)_48%,rgba(13,13,13,0.45)_100%)] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full h-2 sm:h-6" aria-hidden="true" />

          {/* Clean Center Content Block */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl xl:max-w-4xl mx-auto px-1 flex flex-col items-center justify-center space-y-6 sm:space-y-8 lg:space-y-10"
          >
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[34px] sm:text-5xl md:text-6xl lg:text-[66px] xl:text-[80px] font-normal tracking-tight text-white leading-[1.08] text-balance"
            >
              An unprompted growth{" "}
              <span className="block">
                sprint <span className="italic font-normal text-[#3eeba3]">for Replicas</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: "easeOut" }}
              className="text-sm sm:text-base md:text-[17.5px] lg:text-[18.5px] text-neutral-400 font-sans leading-relaxed max-w-lg sm:max-w-xl md:max-w-2xl mx-auto font-normal text-balance"
            >
              <strong className="font-semibold italic text-white">Hi Connor and Saai, I&rsquo;m Alex.</strong>{" "}
              Replicas is absent from 21 of 30 buyer prompts, and Google&rsquo;s Dec 31 Jules shutdown is a free window. Here is how I&rsquo;d capture both as Founding Growth.
            </motion.p>
          </motion.div>

          {/* Bottom scroll chevron */}
          <motion.a
            href="#what-i-would-own"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="relative z-10 text-neutral-500 hover:text-neutral-300 transition-colors select-none pt-8 pb-2 flex flex-col items-center gap-1 no-underline"
            aria-label="Scroll to What I'd Own section"
          >
            <ChevronDown className="w-5 h-5 animate-bounce opacity-70" />
          </motion.a>
        </section>

        {/* ============================================================ */}
        {/* 01. WHAT I'D OWN (Minimal Skim Cards + Click-to-Expand Spec) */}
        {/* ============================================================ */}
        <section
          id="what-i-would-own"
          className="w-full bg-[#fafaf9] text-neutral-900 border-t border-neutral-200 py-16 sm:py-24 scroll-mt-14 font-sans"
        >
          <span id="executive-summary" className="scroll-mt-16" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-neutral-500 font-semibold mb-3">
                <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
                <span>01 · WHAT I&rsquo;D OWN</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-tight m-0">
                Five Founding Growth Bets
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mt-2 leading-relaxed m-0">
                The 30-second view. Click any row only if you want week-1 deliverables and ownership specs.
              </p>
            </div>

            {/* 5 Minimal Accordion Priority Cards */}
            <div className="space-y-3">
              {OWNERSHIP_AREAS.map((area) => {
                const Icon = area.icon;
                const isOpen = expandedPriority === area.id;
                return (
                  <div
                    key={area.id}
                    className="bg-white border border-neutral-200 rounded-lg transition-colors hover:border-[#3eeba3]/80 shadow-2xs"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedPriority(isOpen ? null : area.id)}
                      aria-expanded={isOpen}
                      className="w-full p-5 flex items-start justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="w-9 h-9 rounded-md bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-neutral-800" />
                        </div>
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-neutral-400">0{area.rank}</span>
                            <span className="font-mono text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase">
                              {area.tag}
                            </span>
                            <span className="font-mono text-[11px] text-neutral-500">
                              {area.pill}
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-bold text-neutral-950 tracking-tight m-0">
                            {area.title}
                          </h3>
                          <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed m-0">
                            {area.summary}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 inline-flex items-center gap-1 font-mono text-[11px] text-neutral-500 uppercase font-semibold pt-1">
                        <span className="hidden sm:inline">{isOpen ? "Hide" : "Plan"}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-4 border-t border-neutral-100 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                            <div className="space-y-1">
                              <div className="font-mono text-[10px] text-neutral-400 uppercase font-bold">Observed Gap</div>
                              <p className="text-neutral-700 leading-relaxed m-0">{area.observedProblem}</p>
                            </div>
                            <div className="space-y-1">
                              <div className="font-mono text-[10px] text-neutral-400 uppercase font-bold">First Bet</div>
                              <p className="text-neutral-700 leading-relaxed m-0">{area.firstBet}</p>
                            </div>
                            <div className="space-y-1.5 bg-neutral-50 p-3 rounded border border-neutral-200/80">
                              <div className="font-mono text-[10px] text-neutral-500 uppercase font-bold">
                                Week-1 Output · Effort {area.effort}/5 · Impact {area.impact}/5
                              </div>
                              <p className="text-neutral-900 font-medium leading-relaxed m-0">{area.week1Deliverable}</p>
                              <p className="text-neutral-500 font-mono text-[11px] m-0">Target: {area.metric}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Collapsed Guardrails & Calibration */}
            <DisclosurePanel
              theme="light"
              title="Calibration: What I already respect vs. won't touch"
              subtitle="Live product check (Nov 26) · /llm-info, customer proof & tone guardrails"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-mono font-bold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Already Strong on Replicas</span>
                  </div>
                  <p className="text-neutral-700 leading-relaxed m-0">
                    Sharp <code className="text-neutral-900">/llm-info</code> disambiguation (updated Nov 24 for Gemini), hard customer proof (Knowunity 50% PRs, Moda 100% team adoption / 500k+ mins, Parrot 23.5k jobs, Vela 3x reviews), and honest founder notes on X.
                  </p>
                </div>
                <div className="p-4 rounded bg-neutral-50 border border-neutral-200 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-mono font-bold text-neutral-800">
                    <ShieldCheck className="w-4 h-4 text-neutral-600" />
                    <span>What I Won&rsquo;t Touch</span>
                  </div>
                  <p className="text-neutral-700 leading-relaxed m-0">
                    No agency fluff over Connor &amp; Saai&apos;s builder tone, no credit-card wall over the $100 free trial, and no invented metrics. Internal funnel metrics wait for Day-1 analytics access.
                  </p>
                </div>
              </div>
            </DisclosurePanel>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 02. SEARCH & AI DISCOVERY (Skim KPIs + Hidden 30-Prompt Audit)*/}
        {/* ============================================================ */}
        <section
          id="search-and-ai-discovery"
          className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-neutral-800 bg-[#0d0d0d] text-[#ededed] scroll-mt-14 font-sans"
        >
          <div className="max-w-5xl mx-auto space-y-8">
            <div>
              <span className="font-mono text-xs text-[#3eeba3] uppercase tracking-wider font-bold block mb-3">
                02 · SEARCH &amp; AI DISCOVERY (GEO)
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white m-0">
                Missing in 70% of Buyer Searches
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed m-0">
                Tested across <strong className="text-white">30 brand-neutral prompts</strong> live on Google Grounded Search (240 unique URLs, Nov 26) alongside your 10-prompt 5-engine Notion baseline.
              </p>
            </div>

            {/* 3 Clean Headline Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5">
                <div className="font-mono text-xs text-neutral-400 uppercase font-semibold">Live Google Search (30 Prompts)</div>
                <div className="text-3xl font-bold text-white font-mono mt-2">
                  {LIVE_30_SUMMARY.mentionedCount} <span className="text-sm font-normal text-neutral-500">/ {LIVE_30_SUMMARY.totalPrompts} text</span>
                </div>
                <div className="font-mono text-xs text-amber-400 mt-1">
                  +2 citation-only · {LIVE_30_SUMMARY.absentCount}/30 absent (70%)
                </div>
              </div>

              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5">
                <div className="font-mono text-xs text-neutral-400 uppercase font-semibold">Claude &amp; ChatGPT (Notion)</div>
                <div className="text-3xl font-bold text-rose-400 font-mono mt-2">
                  0 <span className="text-sm font-normal text-neutral-500">/ 18 slots</span>
                </div>
                <div className="font-mono text-xs text-neutral-400 mt-1">
                  6/45 commercial slots total across 5 engines
                </div>
              </div>

              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5">
                <div className="font-mono text-xs text-neutral-400 uppercase font-semibold">Domain Authority Signal</div>
                <div className="text-3xl font-bold text-[#3eeba3] font-mono mt-2">
                  {LIVE_30_SUMMARY.replicasDomainPrompts} <span className="text-sm font-normal text-neutral-500">/ 30 prompts</span>
                </div>
                <div className="font-mono text-xs text-neutral-400 mt-1">
                  Top peers cited: github (11), northflank (6), reddit (5)
                </div>
              </div>
            </div>

            {/* Crisp 2-Column Skim Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5 space-y-2">
                <div className="font-mono text-[#3eeba3] font-bold uppercase text-[11px]">
                  Where Replicas Wins Today (7 Text Hits)
                </div>
                <p className="text-neutral-300 leading-relaxed m-0">
                  GPU sandboxes (<strong className="text-white">#1</strong> via Modal, P21), Conductor alternatives (<strong className="text-white">#3</strong>, P6), Cursor Cloud alternatives (<strong className="text-white">#4</strong>, P11), Replit prod alternatives (P26), Sentry error-to-PR (P18), Linear/Slack triggers (P9), and multi-CLI switchers (P14).
                </p>
              </div>
              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5 space-y-2">
                <div className="font-mono text-rose-400 font-bold uppercase text-[11px]">
                  High-Intent Wedges Missing (21 Absent)
                </div>
                <p className="text-neutral-300 leading-relaxed m-0">
                  Jules Dec 31 shutdown (P5), Antigravity CLI / Gemini (P7), phone/voice &amp; iMessage texting (P8, P16), CI/PR auto-fix &amp; guided diff tours (P10, P28), OpenCode/Pi cloud VMs (P20), GitLab &amp; multi-repo (P17, P23), schedules/memory/snapshots (P22, P24, P25), Mac bridge (P29), API/MCP (P30).
                </p>
              </div>
            </div>

            {/* Expandable Evidence Drawers */}
            <div className="space-y-3">
              {/* Drawer A: All 30 Live Google Prompts & 240 URLs */}
              <DisclosurePanel
                theme="dark"
                title="Inspect all 30 live Google prompts & 240 resolved citations"
                badge="Batch 1 + Batch 2 · Real Output"
                subtitle="Filter by status or batch and expand any row to inspect exact resolved source URLs."
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { key: "all", label: `All (${LIVE_30_PROMPTS.length})` },
                        { key: "mentioned", label: `Mentioned (${LIVE_30_SUMMARY.mentionedCount})` },
                        { key: "citation_only", label: `Cited Only (${LIVE_30_SUMMARY.citationOnlyCount})` },
                        { key: "absent", label: `Absent (${LIVE_30_SUMMARY.absentCount})` },
                      ].map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setLiveStatusFilter(tab.key)}
                          className={`px-2.5 py-1 rounded text-[11px] font-mono cursor-pointer transition-colors ${liveStatusFilter === tab.key
                              ? "bg-[#3eeba3] text-black font-bold"
                              : "bg-neutral-900 text-neutral-300 border border-neutral-800 hover:bg-neutral-800"
                            }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {[
                        { key: "all", label: "P1–P30" },
                        { key: "1", label: "Batch 1 (P1–15)" },
                        { key: "2", label: "Batch 2 (P16–30)" },
                      ].map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setLiveBatchFilter(tab.key)}
                          className={`px-2.5 py-1 rounded text-[11px] font-mono cursor-pointer transition-colors ${liveBatchFilter === tab.key
                              ? "bg-white text-black font-bold"
                              : "bg-neutral-900 text-neutral-400 border border-neutral-800 hover:bg-neutral-800"
                            }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="divide-y divide-neutral-800 border border-neutral-800 rounded-lg bg-[#0d0d0d]">
                    {filteredLivePrompts.map((row) => {
                      const urlsOpen = Boolean(expandedUrlIds[row.id]);
                      return (
                        <div key={row.id} className="p-3.5 text-xs space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2 min-w-0">
                              <span className="font-mono text-neutral-500 font-bold">P{row.id}</span>
                              {renderStatusPill(row.status)}
                              <span className="font-mono text-[10px] text-neutral-500">{row.origin}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => togglePromptUrls(row.id)}
                              className="self-start sm:self-auto font-mono text-[11px] text-[#3eeba3] hover:underline cursor-pointer shrink-0"
                            >
                              {urlsOpen ? `Hide ${row.sources.length} URLs` : `+ ${row.sources.length} cited URLs`}
                            </button>
                          </div>

                          <div className="text-white font-medium">&ldquo;{row.prompt}&rdquo;</div>

                          <div className="text-neutral-400 text-[11px] leading-relaxed">
                            <span className="text-neutral-500 font-mono">Winners:</span> {row.tools}
                          </div>

                          {row.note && (
                            <div className="text-amber-300/90 text-[11px] font-mono bg-amber-950/30 border border-amber-800/40 rounded px-2.5 py-1">
                              {row.note}
                            </div>
                          )}

                          {urlsOpen && (
                            <div className="pt-2 pl-3 border-l border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                              {row.sources.map((src) => (
                                <a
                                  key={src.url}
                                  href={src.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-300 hover:text-[#3eeba3] truncate no-underline"
                                  title={src.url}
                                >
                                  <ExternalLink className="w-3 h-3 shrink-0 text-neutral-500" />
                                  <span className="truncate">{src.url.replace(/^https?:\/\/(www\.)?/, "")}</span>
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </DisclosurePanel>

              {/* Drawer B: 10-Prompt Notion Baseline & Competitors */}
              <DisclosurePanel
                theme="dark"
                title="Inspect 10-prompt 5-engine Notion baseline & frequent competitors"
                badge="Claude · ChatGPT · Grok · Perplexity · Google"
                subtitle="45 commercial slots analyzed from your Notion export (Cursor, Devin, OpenHands, Boxes.dev & Northflank)."
              >
                <div className="space-y-5 text-xs">
                  <div className="px-3 py-2 rounded bg-neutral-900 border border-neutral-800 font-mono text-[11px] text-neutral-400">
                    Method note: {LIVE_30_SUMMARY.otherEnginesStatus}.
                  </div>

                  <div>
                    <div className="font-mono text-[11px] text-neutral-400 uppercase font-bold mb-2">
                      Appearances Across 45 Commercial Slots (Notion P01–P09)
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
                      {COMPETITOR_FREQUENCY.map((c) => (
                        <div
                          key={c.name}
                          className={`px-3 py-2 rounded border flex items-center justify-between ${c.isReplicas
                              ? "bg-[#3eeba3]/10 border-[#3eeba3]/60 text-[#3eeba3]"
                              : "bg-neutral-900 border-neutral-800 text-neutral-200"
                            }`}
                        >
                          <span className="font-semibold truncate">{c.name}</span>
                          <span className="text-[11px] shrink-0">{c.slots}/45</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="overflow-x-auto border border-neutral-800 rounded-lg bg-[#0d0d0d]">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-neutral-800 bg-[#161616] text-neutral-400 font-mono text-[10px] uppercase">
                          <th className="py-2.5 px-3">#</th>
                          <th className="py-2.5 px-3 min-w-[220px]">Prompt</th>
                          <th className="py-2.5 px-2">Google</th>
                          <th className="py-2.5 px-2">Claude</th>
                          <th className="py-2.5 px-2">Grok</th>
                          <th className="py-2.5 px-2">Perplexity</th>
                          <th className="py-2.5 px-2">ChatGPT</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-800/70">
                        {NOTION_BASELINE_DATA.map((r) => (
                          <tr key={r.id} className="align-top hover:bg-neutral-900/50">
                            <td className="py-2.5 px-3 font-mono text-neutral-500">{r.id}</td>
                            <td className="py-2.5 px-3 text-neutral-200">
                              <div>&ldquo;{r.prompt}&rdquo;</div>
                              <div className="text-[10.5px] font-mono text-neutral-500 mt-0.5">{r.peers}</div>
                            </td>
                            <td className="py-2.5 px-2">{renderNotionStatus(r.google)}</td>
                            <td className="py-2.5 px-2">{renderNotionStatus(r.claude)}</td>
                            <td className="py-2.5 px-2">{renderNotionStatus(r.grok)}</td>
                            <td className="py-2.5 px-2">{renderNotionStatus(r.perplexity)}</td>
                            <td className="py-2.5 px-2">{renderNotionStatus(r.chatgpt)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </DisclosurePanel>

              {/* Drawer C: Top Cited Domains & Outreach Queue */}
              <DisclosurePanel
                theme="dark"
                title="Inspect top cited domains & roundup outreach targets"
                badge="Top 10 Root Domains + 5 High-Leverage Targets"
                subtitle="Where LLMs actually pull recommendations from across the 30 live prompts."
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] text-[#3eeba3] uppercase font-bold">
                      Most Frequently Cited Root Domains (30 Prompts)
                    </div>
                    {TOP_CITED_DOMAINS_30.map((d, idx) => (
                      <div key={d.domain} className="p-2.5 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-mono font-bold text-white">
                            #{idx + 1} {d.domain}
                          </div>
                          <div className="text-[11px] text-neutral-500 truncate">{d.note}</div>
                        </div>
                        <span className="font-mono text-[11px] text-[#3eeba3] bg-[#3eeba3]/10 px-2 py-0.5 rounded border border-[#3eeba3]/30 shrink-0">
                          {d.prompts}/30
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[11px] text-[#3eeba3] uppercase font-bold">
                      Priority Third-Party Outreach Targets
                    </div>
                    {OUTREACH_TARGETS.map((t) => (
                      <div key={t.surface} className="p-3 rounded bg-neutral-900 border border-neutral-800 space-y-1">
                        <div className="font-semibold text-white">{t.surface}</div>
                        <div className="font-mono text-[10.5px] text-neutral-500 break-all">{t.url}</div>
                        <p className="text-neutral-300 m-0 leading-relaxed">{t.action}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </DisclosurePanel>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 03. LAUNCHES, VOICE & CHANNELS (Clean Wedges + Hidden Drafts) */}
        {/* ============================================================ */}
        <section
          id="launches"
          className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f9fafb] text-neutral-900 border-y border-neutral-200 scroll-mt-14 font-sans"
        >
          <div className="max-w-5xl mx-auto space-y-8">
            <div>
              <span className="font-mono text-xs text-emerald-800 uppercase tracking-wider font-bold block mb-3">
                03 · POSITIONING, GEMINI &amp; CHANNELS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 m-0">
                Voice-First Mobile + Cloud Gemini + High-Signal Channels
              </h2>
              <p className="text-neutral-600 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed m-0">
                Two product wedges ready to headline now, paired with channel discipline across X, LinkedIn, and Reddit.
              </p>
            </div>

            {/* 2 Crisp Narrative Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-2xs space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Voice &amp; Mobile v2 Wedge
                  </span>
                  <Mic className="w-4 h-4 text-emerald-700" />
                </div>
                <h3 className="text-lg font-bold text-neutral-950 m-0">
                  Ship While Doing Chores, Walking the Dog, or on Commute / Transit
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                  Symbol-accurate hands-free voice dictation (20 min, knows repo identifiers like <code className="text-neutral-900">useBillingPeriod</code>), iMessage/RCS Manager texting (Nov 18), and 1-tap Face ID PR merges (Nov 12) already ship—frame social demos safely around doing chores, walking the dog, or grabbing coffee.
                </p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-2xs space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Nov 24–25 Launch · Dec 31 Hook
                  </span>
                  <Sparkles className="w-4 h-4 text-emerald-700" />
                </div>
                <h3 className="text-lg font-bold text-neutral-950 m-0">
                  Antigravity CLI (agy) in Cloud VMs + Jules Capture
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                  <code className="text-neutral-900">replicas gemini-auth</code> runs Google&apos;s <code className="text-neutral-900">agy</code> (<code className="text-neutral-900">Gemini 3.8 Flash</code> &amp; <code className="text-neutral-900">Gemini 4 Neon/Carbon/Argon/Hydrogen</code>) on your existing Google subs—as{" "}
                  <a
                    href="https://x.com/connortbot/status/2125462881215070292"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    @connortbot noted Nov 25
                  </a>{" "}
                  during the T3Code debate. Update Nov 7 <code className="text-neutral-900">jules-alternatives</code> &amp; ship <code className="text-neutral-900">migrate/jules</code> before Dec 31.
                </p>
              </div>
            </div>

            {/* Compact 4-Card Channel Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {CHANNEL_STRATEGY.map((c) => (
                <div key={c.channel} className="bg-white border border-neutral-200 rounded-lg p-4 space-y-1.5 shadow-2xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-neutral-950">{c.channel}</span>
                    <span className="font-mono text-[10px] text-emerald-800 font-semibold">{c.cadence}</span>
                  </div>
                  <p className="text-neutral-600 leading-snug m-0">{c.role}</p>
                </div>
              ))}
            </div>

            {/* Expandable Copy & Channel Playbooks */}
            <div className="space-y-3">
              <DisclosurePanel
                theme="light"
                title="Expand 3 ready-to-ship drafts (X post · LinkedIn CTO post · Gemini/Jules CLI)"
                badge="Copy-Ready"
                subtitle="Tuned to verified metrics, exact handles (@replicasdev, @connortbot, @SaaiArora, linkedin.com/company/replicas), and live CLI commands."
              >
                <div className="space-y-4 text-xs">
                  <div className="p-4 rounded border border-neutral-200 bg-neutral-50 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-neutral-800">ASSET 1 · X (@replicasdev)</span>
                      <CopyButton text={voiceXThreadText} label="Copy X Post" />
                    </div>
                    <div className="text-neutral-800 whitespace-pre-line leading-relaxed">{voiceXThreadText}</div>
                  </div>

                  <div className="p-4 rounded border border-neutral-200 bg-neutral-50 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-neutral-800">ASSET 2 · LINKEDIN (company/replicas)</span>
                      <CopyButton text={linkedinPostText} label="Copy LinkedIn" />
                    </div>
                    <div className="text-neutral-800 whitespace-pre-line leading-relaxed">{linkedinPostText}</div>
                  </div>

                  <div className="p-4 rounded border border-neutral-800 bg-neutral-900 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-[#3eeba3]">ASSET 3 · GEMINI (AGY) &amp; JULES CLI</span>
                      <CopyButton text={geminiJulesText} label="Copy CLI" />
                    </div>
                    <pre className="font-mono text-[11px] text-neutral-200 whitespace-pre-wrap m-0 leading-relaxed">{geminiJulesText}</pre>
                  </div>
                </div>
              </DisclosurePanel>

              <DisclosurePanel
                theme="light"
                title="Expand full channel playbooks & execution cadence"
                subtitle="Specific role, posting cadence, and handle notes for X, LinkedIn, Reddit, and HN."
              >
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-neutral-200 text-neutral-500 font-mono text-[10px] uppercase">
                        <th className="py-2 px-2">Channel</th>
                        <th className="py-2 px-2">Playbook</th>
                        <th className="py-2 px-2">Cadence</th>
                        <th className="py-2 px-2">Identity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {CHANNEL_STRATEGY.map((c) => (
                        <tr key={c.channel} className="align-top">
                          <td className="py-2.5 px-2 font-bold text-neutral-950 whitespace-nowrap">{c.channel}</td>
                          <td className="py-2.5 px-2 text-neutral-700 leading-relaxed">{c.playbook}</td>
                          <td className="py-2.5 px-2 font-mono text-neutral-700 whitespace-nowrap">{c.cadence}</td>
                          <td className="py-2.5 px-2 font-mono text-emerald-800 font-semibold whitespace-nowrap">{c.identity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </DisclosurePanel>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 04. EXPERIMENTS, SF EVENTS & IN-PERSON FIT                   */}
        {/* ============================================================ */}
        <section
          id="experiments"
          className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-neutral-800 bg-[#0d0d0d] text-[#ededed] scroll-mt-14 font-sans"
        >
          <span id="community-and-experiments" className="scroll-mt-16" />
          <span id="events" className="scroll-mt-16" />
          <span id="how-i-work" className="scroll-mt-16" />

          <div className="max-w-5xl mx-auto space-y-8">
            <div>
              <span className="font-mono text-xs text-[#3eeba3] uppercase tracking-wider font-bold block mb-3">
                04 · EXPERIMENTS &amp; IN-PERSON SF FIT
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white m-0">
                Kill-Rule Experiments, SF Dinners &amp; Relocation Fit
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed m-0">
                Disciplined weekly tests, curated Bay Area dinners, and full-time in-person commitment in San Francisco.
              </p>
            </div>

            {/* 2 Clean Pillar Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-6 space-y-2">
                <div className="font-mono text-[#3eeba3] uppercase font-bold text-[11px]">Experiments &amp; SF Events</div>
                <h3 className="text-base font-bold text-white m-0">Kill Rules + 25-Dev Dinners</h3>
                <p className="text-neutral-300 leading-relaxed m-0">
                  Every bet carries an explicit stopping rule. Pair online sprints with monthly curated 25-engineer SF dinners (building on June&apos;s 220-dev hackathon).
                </p>
              </div>

              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-6 space-y-2">
                <div className="font-mono text-[#3eeba3] uppercase font-bold text-[11px]">In-Person SF · Relocation Ready</div>
                <h3 className="text-base font-bold text-white m-0">Founding Growth Fit</h3>
                <p className="text-neutral-300 leading-relaxed m-0">
                  Ready to relocate from Chennai to San Francisco with visa sponsorship (noted as supported on YC listing), syncing on SF Pacific hours immediately.
                </p>
              </div>
            </div>

            {/* Collapsed Detailed Specs */}
            <div className="space-y-3">
              <DisclosurePanel
                theme="dark"
                title="Expand 4 ranked experiments with decision / kill rules"
                badge="No Vanity Metrics"
                subtitle="Each experiment ships with an explicit owner, primary metric, and kill criterion."
              >
                <div className="overflow-x-auto border border-neutral-800 rounded-lg">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-neutral-800 bg-[#161616] text-neutral-400 font-mono text-[10px] uppercase">
                        <th className="py-2.5 px-3">Hypothesis</th>
                        <th className="py-2.5 px-3">Metric</th>
                        <th className="py-2.5 px-3">Decision / Kill Rule</th>
                        <th className="py-2.5 px-3">Owner</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800">
                      {EXPERIMENTS_DATA.map((exp, idx) => (
                        <tr key={idx}>
                          <td className="py-2.5 px-3 text-white font-medium">{exp.hypothesis}</td>
                          <td className="py-2.5 px-3 text-[#3eeba3] font-mono text-[11px]">{exp.metric}</td>
                          <td className="py-2.5 px-3 text-neutral-300">{exp.killRule}</td>
                          <td className="py-2.5 px-3 text-neutral-400 font-mono text-[11px]">{exp.owner}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </DisclosurePanel>

              <DisclosurePanel
                theme="dark"
                title="Expand SF Agent Architecture Night run-of-show & working cadence"
                badge="San Francisco ICP"
                subtitle="Evening structure for 25 staff engineers & CTOs, plus Luma copy."
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 text-xs">
                  <div className="md:col-span-7 overflow-x-auto border border-neutral-800 rounded-lg">
                    <table className="w-full text-left border-collapse">
                      <tbody className="divide-y divide-neutral-800">
                        {EVENT_RUN_OF_SHOW.map((row) => (
                          <tr key={row.time}>
                            <td className="py-2 px-3 font-mono text-[#3eeba3] font-bold w-16">{row.time}</td>
                            <td className="py-2 px-3 font-semibold text-white w-36">{row.block}</td>
                            <td className="py-2 px-3 text-neutral-300">{row.detail}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="md:col-span-5 bg-neutral-900 border border-neutral-800 rounded-lg p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-neutral-400 uppercase font-bold">Luma Copy</span>
                      <CopyButton
                        text={`SF Agent Architecture Night: Production Cloud Agents & Failure Modes\n\nCurated dinner for 25 staff engineers and startup CTOs in SF. Zero sponsor decks.`}
                        label="Copy Luma"
                      />
                    </div>
                    <p className="text-neutral-300 m-0 leading-relaxed">
                      &ldquo;SF Agent Architecture Night: Production Sandboxes &amp; Failure Modes&rdquo; — capped at 25 vetted engineers &amp; CTOs.
                    </p>
                  </div>
                </div>
              </DisclosurePanel>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 05. PRO BONO TRIAL TASK · FOUNDING GROWTH (Emerald CTA)      */}
        {/* ============================================================ */}
        <section
          id="offer"
          className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#052e16] border-y border-emerald-600/40 text-white scroll-mt-14 font-sans"
        >
          <div className="max-w-5xl mx-auto space-y-8">
            <div>
              <span className="font-mono text-xs text-[#3eeba3] uppercase tracking-wider font-bold block mb-3">
                05 · PRO BONO TRIAL TASK · FOUNDING GROWTH
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white m-0">
                Give Me a Pro Bono Trial Task
              </h2>
              <p className="text-emerald-100/85 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed m-0">
                Before any formal loop or commitment, pick one of these three pro bono trial tasks—or reply with your own. I&apos;ll ship the finished draft PRs, scripts, or event kit free so you can judge execution firsthand.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  id: "A",
                  tag: "GEO + JULES WINDOW",
                  title: "Option A: Jules/Gemini & Peer Comparisons",
                  desc: "Update /resources/jules-alternatives for agy, draft docs/migrate/jules before Dec 31, and ship Boxes.dev & Northflank comparisons.",
                },
                {
                  id: "B",
                  tag: "VOICE + CHANNELS",
                  title: "Option B: Voice Clips, LinkedIn & Reddit",
                  desc: "3 hands-free 'chores, walking the dog & coffee run' clips (with commute/transit copy + Gemini 4 Neon) for @replicasdev, LinkedIn CTO posts, and Reddit replies.",
                },
                {
                  id: "C",
                  tag: "COMMUNITY + SF ICP",
                  title: "Option C: SF Agent Architecture Night Kit",
                  desc: "Complete SF Agent Architecture Night Luma kit (25 vetted engineering leaders, table discussion prompts, and run-of-show).",
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedDay1Option(opt.id)}
                  className={`text-left cursor-pointer rounded-lg p-5 border transition-all ${selectedDay1Option === opt.id
                      ? "bg-emerald-900/80 border-[#3eeba3] shadow-[0_0_20px_rgba(62,235,163,0.28)] ring-1 ring-[#3eeba3]"
                      : "bg-[#063e1e]/60 border-emerald-700/60 hover:border-emerald-500 hover:bg-[#063e1e]"
                    }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs text-[#3eeba3] font-bold uppercase">{opt.tag}</span>
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedDay1Option === opt.id ? "border-[#3eeba3] bg-[#3eeba3]" : "border-emerald-600"
                        }`}
                    >
                      {selectedDay1Option === opt.id && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-white m-0">{opt.title}</h3>
                  <p className="text-emerald-200/80 text-xs mt-2 leading-relaxed m-0">{opt.desc}</p>
                </button>
              ))}
            </div>

            <div className="bg-[#03200f] border border-emerald-600/60 rounded-lg p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-700/50">
                <div>
                  <span className="font-mono text-xs text-[#3eeba3] uppercase font-bold">Pro Bono Trial Task Note (For Founders to Reply)</span>
                  <div className="text-xs text-emerald-200/80 font-mono">
                    From Connor Loi (
                    <a
                      href="https://x.com/connortbot"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#3eeba3] hover:underline"
                    >
                      @connortbot
                    </a>
                    ) or Saai Arora (
                    <a
                      href="https://x.com/SaaiArora"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#3eeba3] hover:underline"
                    >
                      @SaaiArora
                    </a>
                    ) → To: <span className="text-white">alexjoba.dev@gmail.com</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CopyButton text={day1KickoffNotes[selectedDay1Option]} label="Copy Note" />
                  <a
                    href={emailHref}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#3eeba3] text-black font-bold text-xs font-mono hover:bg-[#34d399] transition-colors no-underline shadow-md"
                  >
                    <Mail className="w-4 h-4 text-black" />
                    <span>Send Email</span>
                  </a>
                </div>
              </div>

              <div className="p-3.5 rounded bg-[#02180b] border border-emerald-800/80 font-mono text-xs text-emerald-100 leading-relaxed whitespace-pre-wrap">
                {day1KickoffNotes[selectedDay1Option]}
              </div>
            </div>

            <DisclosurePanel
              theme="emerald"
              title="Applicant background & Day-1 access needed"
              subtitle="Built Hope (43-tool FastMCP agent w/ lock-screen approvals), co-founded Hackhive, closed Hackfinity sponsors & co-led ops for 3,000+ SRMIST attendees."
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-emerald-100/90 leading-relaxed">
                <div className="space-y-1.5">
                  <div className="font-mono text-[#3eeba3] uppercase text-[11px] font-bold">Builder + Community</div>
                  <p className="m-0">
                    Built <strong>Hope</strong> (Cloud Gemini + Edge Ollama executive agent operating 43 FastMCP tools with lock-screen approvals), <strong>Portman</strong> (VS Code port manager), and <strong>JobPulse</strong> (Chrome MV3 funnel extension). Co-founded <strong>Hackhive</strong>, served as Livewires VP (40+ members), closed 3 sponsors for Hackfinity 1.0, and co-managed 350+ volunteers for 3,000+ attendees at SRMIST Symposium.{" "}
                    <a
                      href="https://alexjobbrighten.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#3eeba3] underline hover:text-white"
                    >
                      View full portfolio ↗
                    </a>
                  </p>
                </div>
                <div>
                  <div className="font-mono text-[#3eeba3] uppercase text-[11px] font-bold mb-1">Minimal Day-1 Setup</div>
                  <p className="m-0">
                    Shared Slack, read-only Search Console &amp; PostHog, docs PR access, and a test org with Mobile v2 + Gemini enabled.
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-emerald-800/60 text-xs text-emerald-200/85 italic leading-relaxed">
                <span className="not-italic font-mono text-[#3eeba3] font-bold uppercase text-[10px] mr-2">P.S. on Shipping Speed:</span>
                Every time I thought this page was ready to ship, you dropped Mobile v2 (Nov 12), Manager texting (Nov 18), or cloud Gemini (Nov 24) and turned my drafts into yesterday&rsquo;s news. Trying to keep distribution ahead of a moving target like that is the exact fast-moving startup chaos I want to join.
              </div>
            </DisclosurePanel>
          </div>
        </section>

        <FooterSection onOpenCommandPalette={() => setCommandPaletteOpen(true)} />
        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
        />
      </div>
    </SmoothScroll>
  );
}
