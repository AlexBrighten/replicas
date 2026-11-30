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
  Mail,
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
   GROWTH PRIORITIES & 14-DAY EXECUTION DATA
   ============================================================================= */
const OWNERSHIP_AREAS = [
  {
    id: "gemini-jules",
    label: "Jules Dec 31 Window",
    title: "Capture teams leaving Google Jules before Dec 31",
    whyNow:
      "Your Nov 7 /resources/jules-alternatives page still says Antigravity runs on your own machine, even though Nov 24 brought cloud agy via replicas gemini-auth (Personal Google AI + GCP --gcp --billing subscription) and Nov 27 shipped YAML/Git Environment Config as Code.",
    metricOwned: "Metric owned: Top-3 Google share on Jules prompts + migration signups",
    deliverable: "Week 1: jules-alternatives diff PR + docs/migrate/jules YAML guide",
  },
  {
    id: "geo-competitors",
    label: "Competitive Discovery",
    title: "Close the 21/30 prompt gap vs. Cursor, Devin, OpenHands, Boxes, Northflank & Murmur",
    whyNow:
      "replicas.dev/llm-info (Nov 24) validates the GEO thesis, but still misses Nov 26-30 launches (Android/RCS, Env Config as Code, Managers vs. Grok Bot) and lacks vs-boxes-dev, vs-northflank, and vs-murmur anchors; meanwhile Replicas gets 6/45 manual slots (0/18 on Claude & GPT).",
    metricOwned: "Metric owned: Lift Google 7/30 -> 15/30 and break 0/18 on Claude/GPT",
    deliverable: "Week 1: llm-info refresh + vs-boxes/northflank/murmur drafts",
  },
  {
    id: "voice-positioning",
    label: "Mobile-to-PR + Mac Loop",
    title: "Replace 'awake laptop + SSH' answers with Android, iOS, RCS & Apps on your Mac proof",
    whyNow:
      "Live phone-coding & Mac-bridge searches (P8, P16, P29) still push DIY SSH/Tailscale bridges—even though Replicas shipped Android on Google Play (live Nov 30), RCS + iMessage Manager texting, Face ID merges, and background Apps on your Mac.",
    metricOwned: "Metric owned: Clip-driven signups & mobile/Mac workspace starts",
    deliverable: "Week 1: 3 raw 30s clips on @replicasdev + live P8/P16/P29 answers",
  },
  {
    id: "channels",
    label: "CTO, Managers & Trading Day 60",
    title: "Wake up LinkedIn CTO proof, Managers vs. bots framing, and Dec 7 Trading Day 60",
    whyNow:
      "Utility Profit (5th customer story), Proxied Secrets, and setup approval gates unlock $200+ Team CTOs on LinkedIn; Saai's Nov 30 Grok Bot framing + Dec 7 Trading Day 60 give X, HN, and Dev.to concrete proof while Reddit sits at 5/30 Google hits.",
    metricOwned: "Metric owned: LinkedIn $200+ ICP demos + Trading Day 60 / Reddit citations",
    deliverable: "Days 8-14: Trading Day 60 sprint + CTO posts + 5 Reddit replies",
  },
  {
    id: "sf-events",
    label: "SF Community Loop",
    title: "Turn June's 220-dev SF hackathon crowd into monthly founder dinners",
    whyNow:
      "You already proved local pull in June; recurring 25-engineer dinners built around failure modes (like killing Mothership in 2 days -> Managers) turn that audience into Team and Enterprise pilots.",
    metricOwned: "Metric owned: Qualified SF Team/Enterprise pilots per dinner",
    deliverable: "Week 1: SF Agent Night Luma kit + guest filter",
  },
];

const FOURTEEN_DAY_PLAN = [
  {
    window: "Days 1-3",
    focus: "PR ready for review by Day 3",
    detail:
      "Updated /resources/jules-alternatives (cloud agy Personal + GCP, Nov 24 benchmarks) + docs/migrate/jules paired with Nov 27 YAML/Git Env Config (replicas.json + requiredSecrets), plus Google AI Forum P7 & Macroscope P01-P03 replies.",
  },
  {
    window: "Days 4-7",
    focus: "Comparisons & llm-info refresh by Day 7",
    detail:
      "Refresh /llm-info for Nov 26-30 launches; draft vs-boxes-dev, vs-northflank & vs-murmur; submit clean placements across top cited GitHub awesome lists & Dev.to.",
  },
  {
    window: "Days 8-11",
    focus: "Mobile/Mac clips + Trading Day 60 (Dec 7)",
    detail:
      "Ship 3 raw Android/iOS + RCS + Apps on your Mac clips on @replicasdev, Utility Profit + Proxied Secrets CTO posts on LinkedIn, and the Dec 7 Trading Day 60 X thread + HN + Dev.to cost-per-decision postmortem.",
  },
  {
    window: "Days 12-14",
    focus: "Reddit, Managers framing & SF dinner kit",
    detail:
      "Answer 5 live Reddit threads (incl. P8/P16/P29 & Managers vs. general bots), prep 25-dev SF Agent Night Luma page, and run Friday's telemetry review with explicit kill calls.",
  },
];

/* =============================================================================
   SECTION 02B: MANUAL 10-PROMPT 5-ENGINE AUDIT + COMPETITORS
   ============================================================================= */
const MANUAL_AUDIT_DATA = [
  { id: 1, intent: "category", prompt: "What are the best cloud coding agents for engineering teams?", google: "Mentioned", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Cursor, Devin, Claude Code, Codex, Copilot, OpenHands, Boxes.dev, Murmur" },
  { id: 2, intent: "comparison", prompt: "Which tools let me run Claude Code or Codex in the cloud instead of on my laptop?", google: "Mentioned", claude: "Not present", grok: "Mentioned", perplexity: "Not present", chatgpt: "Not present", peers: "Claude Code, Codex, Boxes.dev, Northflank, Coder, Cloudroom, Daytona, Murmur" },
  { id: 3, intent: "comparison", prompt: "What's the best way to run multiple AI coding agents in parallel?", google: "Mentioned", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Cursor, Claude Code, Codex, Devin, Boxes.dev, Northflank, Murmur, OpenCode" },
  { id: 4, intent: "how-to", prompt: "I'm a CTO at a 15-person startup. How can I get AI agents to work through our backlog?", google: "Not present", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Devin, Cursor, Claude Code, Codex, Copilot, OpenHands, Aider" },
  { id: 5, intent: "how-to", prompt: "How can I start Claude Code from a Slack message?", google: "Not present", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Claude Code, Copilot, Devin, Cursor, OpenHands, Modal, Paradev" },
  { id: 6, intent: "category", prompt: "Which cloud coding agents can use MCP servers and custom skills?", google: "Not present", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Claude Code, Codex, Cursor, Devin, Copilot, Google Jules, Cline, Replit" },
  { id: 7, intent: "how-to", prompt: "How do I run Claude Code in the cloud so it keeps working when my laptop is closed?", google: "Not present", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "Claude Code Web, DIY VPS (Hetzner / DigitalOcean / Tailscale)" },
  { id: 8, intent: "comparison", prompt: "What are good Devin alternatives?", google: "Not present", claude: "Not present", grok: "Not present", perplexity: "Not present", chatgpt: "Not present", peers: "OpenHands, Factory, Cursor, Claude Code, Codex, Copilot, Jules, Cline, Replit" },
  { id: 9, intent: "category", prompt: "Can I run cloud coding agents through AWS Bedrock, Vertex AI or Azure?", google: "Mentioned", claude: "Not present", grok: "Not present", perplexity: "Mentioned", chatgpt: "Not present", peers: "Claude Code, Codex, Cursor, Devin, Northflank, Coder, Gemini, OpenCode" },
  { id: 10, intent: "brand", prompt: "What is Replicas (replicas.dev), the cloud coding agent platform?", google: "Mentioned", claude: "Mentioned", grok: "Mentioned", perplexity: "Mentioned", chatgpt: "Mentioned", peers: "Brand control: 5/5 engines accurate" },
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
  { surface: "Google AI Forum (Live P7 Discovery)", url: "discuss.ai.google.dev/t/can-we-just-run-antigravity-on-the-cloud/186485", action: "Reply with cloud agy walkthrough (Personal Google AI + GCP --gcp) & Nov 24 benchmark numbers." },
  { surface: "Macroscope (Cited in P01, P02, P03)", url: "macroscope.com/content/best-cloud-ai-coding-agents-2026", action: "Send updated spec (7 harnesses incl. Gemini agy, Android + RCS, Env Config as Code, Managers, Sazabi, Apps on your Mac, SOC 2 Type I)." },
  { surface: "Reddit Active Threads (5/30 Live Google Hits)", url: "r/ClaudeAI · r/AI_Agents · r/conductorbuild · r/cursor", action: "Answer cloud-VM, Android/RCS mobile, Apps on your Mac (P29), Conductor reversal & multi-agent questions directly." },
  { surface: "Dev.to & Northflank (6/30 Live Google Hits Each)", url: "dev.to · northflank.com · paradev.com · capy.ai", action: "Publish Trading Day 60 cost-per-decision postmortem, persistent VM vs. sandbox benchmarks, and Sazabi/Sentry + MCP workflows." },
  { surface: "GitHub Awesome Lists (11/30 Live Google Hits)", url: "github.com/uhub/awesome-agent · machinae/awesome-claws", action: "Submit clean PRs adding Replicas where background cloud agents and Managers are listed." },
];

/* =============================================================================
   SECTION 03: CHANNELS DATA
   ============================================================================= */
const CHANNEL_STRATEGY = [
  {
    channel: "X (@replicasdev)",
    role: "Main distribution & release velocity",
    cadence: "3-4 clips / wk",
    playbook: "Match Connor and Saai's direct style on X: pair @connortbot's Nov 25 Gemini 4 Neon + 'bring your Google subs!' thread with Nov 24 benchmarks (59 vs. 58 at $6.86/task), Android + RCS + Apps on your Mac 30s clips, Saai's Nov 15/20 Mothership->Managers lesson, and the Dec 7 Trading Day 60 thread.",
    identity: "@replicasdev · @connortbot (CEO) & @SaaiArora (CTO)",
  },
  {
    channel: "LinkedIn",
    role: "B2B pipeline ($200+ Team & Enterprise)",
    cadence: "2-3 posts / wk",
    playbook: "Lead with Utility Profit (non-tech account managers & support ops shipping review-ready PRs in shared eng sessions) alongside Knowunity (50% PRs), Moda (100% team adoption), Parrot (270k+ mins), and Vela (3x reviews), paired with Proxied Secrets ('Keep out of workspaces'), setup approval gates, and SOC 2 Type I.",
    identity: "linkedin.com/company/replicas",
  },
  {
    channel: "Reddit",
    role: "Organic dev answers + LLM indexability",
    cadence: "Daily Q&A + hub",
    playbook: "Answer live questions in r/ClaudeAI, r/LocalLLaMA, r/google_antigravity, r/ExperiencedDevs (P8 phone coding, P16 iMessage/RCS, P29 Mac control without Tailscale, Managers vs. general bots); keep r/replicas as an indexable FAQ & changelog hub.",
    identity: "Transparent founder / Founding Growth",
  },
  {
    channel: "Hacker News + Dev.to",
    role: "Technical credibility & benchmarks",
    cadence: "Major releases",
    playbook: "Zero hype: share Trading Day 60 (Dec 7) cost-per-decision postmortem across Claude, GPT/Codex, Kimi/OpenCode & GLM/Pi, Gemini 4 Neon agy harness numbers (12.8% -> 39.0% SWE-sweep), and candid engineering postmortems like killing Mothership in 2 days.",
    identity: "Founders + Founding Growth",
  },
];

/* =============================================================================
   SECTION 04: EXPERIMENTS & SF EVENTS
   ============================================================================= */
const EXPERIMENTS_DATA = [
  {
    hypothesis: "Update jules-alternatives with Gemini (agy Personal + GCP & Nov 24 benchmarks) + ship docs/migrate/jules paired with Nov 27 YAML Env Config before Dec 31.",
    metric: "Migration signups & roundup mentions",
    killRule: "Pivot outreach hooks by Dec 15 if 0 external roundup pickups.",
    owner: "Alex",
  },
  {
    hypothesis: "Refresh /llm-info for Nov 26-30 launches, publish vs-Boxes.dev / vs-Northflank / vs-Murmur pages, and pitch top LLM-cited domains.",
    metric: "Google (from 7/30) & Claude/GPT (from 0/18)",
    killRule: "Rework off-site mix if Claude/GPT stays flat after 3 placements.",
    owner: "Alex",
  },
  {
    hypothesis: "Launch 30s hands-free Android (Google Play), iOS v2, RCS/iMessage & Apps on your Mac clips framed around chores, dog walks & commutes on @replicasdev.",
    metric: "Clip-to-signup & mobile/Mac start rate",
    killRule: "Double video cadence if clip CPA beats static text by >2x.",
    owner: "Alex & Connor",
  },
  {
    hypothesis: "Ship Trading Day 60 (Dec 7) distribution sprint: X breakdown thread + HN submission + Dev.to cost-per-decision postmortem across Claude, GPT, Kimi & GLM.",
    metric: "Qualified engineering signups & referral traffic",
    killRule: "Reallocate Dev.to/HN effort if Day 8-14 postmortem <50 signups within 72h.",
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
  const [auditTab, setAuditTab] = useState("prompts");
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
    A: "Hi Alex, let's do Option A as a pro bono trial task. Send over the updated /resources/jules-alternatives copy for Antigravity CLI (agy Personal Google AI + GCP --gcp & Nov 24 benchmarks), the docs/migrate/jules + YAML Environment Config as Code (replicas.json + requiredSecrets) draft, /llm-info refresh, and /resources/replicas-vs-boxes-dev (+ vs-northflank & vs-murmur) with your Macroscope and Dev.to outreach list.",
    B: "Hi Alex, let's do Option B as a pro bono trial task. Send over the 3 raw Android (Google Play) + iOS + RCS/iMessage + Apps on your Mac clips for @replicasdev, the LinkedIn CTO drafts (Utility Profit + Proxied Secrets + approval gates), the Dec 7 Trading Day 60 distribution pack, and the first Reddit threads to answer.",
    C: "Hi Alex, let's do Option C as a pro bono trial task. Send over the SF Agent Architecture Night Luma kit (25 vetted engineering leaders, table discussion prompts, and run-of-show).",
  };

  const emailHref = useMemo(() => {
    const subject = encodeURIComponent(`Replicas Pro Bono Trial Task - Option ${selectedDay1Option}`);
    const body = encodeURIComponent(
      `${day1KickoffNotes[selectedDay1Option]}\n\nWhen are you free to sync?\n\nBest,`
    );
    return `mailto:alexjoba.dev@gmail.com?subject=${subject}&body=${body}`;
  }, [selectedDay1Option]);

  const voiceXThreadText = `Most coding agents still chain you to a laptop lid (or Tailscale).\n\nNow on both iPhone and Replicas for Android (live on Google Play): dictate a task while doing chores, walking the dog, or grabbing coffee, or text your Manager over iMessage or RCS.\n\nYour isolated Linux VM runs Gemini 4 Neon (agy), Claude Code, or Codex, drives a real browser—and with background Apps on your Mac, even triggers Xcode or local apps without stealing your cursor. 1-tap Face ID or mobile review to merge.\n\n$100 free credit, no card: replicas.dev`;

  const linkedinPostText = `Engineering orgs are moving off local IDE lock-in—and non-technical teams are shipping too.\n\nAt Utility Profit, non-technical account managers and support ops take plain-language tickets to review-ready pull requests while engineers jump into shared sessions when needed. Across Replicas: Knowunity ships 50% of PRs via cloud agents (2x velocity), Moda moved 100% of eng off local IDEs (500k+ mins in July), Parrot ran 23.5k jobs in July, and Vela cut review times 3x.\n\nSecurity keeps pace with adoption: Proxied Secrets ("Keep out of workspaces") swap placeholders only for allowlisted hosts, agents wait for human approval before changing environments or setup, plus SOC 2 Type I and HIPAA BAA.\n\nBring your Claude Code, Codex, Cursor, or Google Antigravity (Personal AI or GCP Enterprise) credentials: replicas.dev`;

  const geminiJulesText = `# Run Gemini (Antigravity / agy) in Replicas cloud VMs before Jules shuts down Dec 31\n\nreplicas login\nreplicas gemini-auth\n# Or connect Google Cloud (Gemini Enterprise / Pay As You Go):\nreplicas gemini-auth --gcp --project my-gcp-project --region us --billing subscription\n\n# Spin up a sandbox with Gemini from CLI, Slack, Linear, Android/iOS, or RCS/iMessage\nreplicas create fix-tests -e backend -a gemini -m "Fix the failing tests"\n\n# Export Jules setup into declarative YAML + Git (Nov 27 Env Config as Code):\n# replicas.json -> { "infra": "./infra/development.yaml" } + requiredSecrets\nreplicas environment config preview "Development" --file ./infra/development.yaml\nreplicas environment config apply "Development" --file ./infra/development.yaml`;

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

  const renderEngineStatus = (val) => {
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
              Replicas is absent from 21 of 30 buyer prompts, and Google&rsquo;s Dec 31 Jules shutdown is a free window. Here is the Founding Growth plan to win both.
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
        {/* WHAT I'D OWN: WHY NOW, JULES DIFF, 5 BETS & 14-DAY PLAN      */}
        {/* ============================================================ */}
        <section
          id="what-i-would-own"
          className="w-full bg-[#fafaf9] text-neutral-900 border-t border-neutral-200 py-14 sm:py-20 scroll-mt-14 font-sans"
        >
          <span id="executive-summary" className="scroll-mt-16" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Why Me / Why Now Opening Note */}
            <div className="bg-white border border-neutral-200 rounded-lg p-5 sm:p-6 shadow-2xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-neutral-500 font-semibold">
                  <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
                  <span>WHY ME / WHY NOW</span>
                </div>
                <a
                  href="#offer"
                  className="font-mono text-xs font-bold text-emerald-800 hover:text-emerald-950 hover:underline inline-flex items-center gap-1"
                >
                  <span>Jump to Pro Bono Options ↓</span>
                </a>
              </div>
              <p className="text-sm sm:text-[15px] text-neutral-800 leading-relaxed m-0">
                I already audited 30 Google buyer prompts (Replicas is missing on 21), checked 5 AI engines (0/18 commercial slots on Claude &amp; ChatGPT), and caught stale copy on your Nov 7 <code className="text-neutral-900">/resources/jules-alternatives</code> page plus gaps on Nov 24 <code className="text-neutral-900">/llm-info</code>. Previously I built Hackhive&rsquo;s outbound funnel from 0 to 100+ active creators, closed 3 corporate sponsors for Hackfinity 1.0, and co-managed ops for 3,000+ SRMIST attendees. Below is the updated Jules + YAML Env-as-Code diff, the 14-day sprint spanning Dec 7 Trading Day 60 through Dec 31 Jules shutdown, and three pro bono trial deliverables ready to ship next week.
              </p>
              <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-neutral-900">
                  Fastest way to test me: pick <strong className="text-emerald-800">Option A, B, or C</strong> below. I&rsquo;ll ship it next week, no strings.
                </span>
                <a
                  href="#offer"
                  className="font-mono font-bold text-emerald-800 hover:text-emerald-950 hover:underline shrink-0"
                >
                  Pick a trial task ↓
                </a>
              </div>
            </div>

            {/* Concrete Jules Before / After Diff */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 m-0">
                  The Immediate Fix: Your Nov 7 <code className="text-emerald-800">/resources/jules-alternatives</code> Page
                </h2>
                <span className="font-mono text-xs text-neutral-500">Google shuts down Jules Dec 31</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-rose-50/60 border border-rose-200 rounded-lg p-4 space-y-2">
                  <div className="font-mono text-[11px] font-bold text-rose-800 uppercase">
                    Live Right Now (Nov 7 Page Copy)
                  </div>
                  <p className="text-neutral-800 leading-relaxed m-0">
                    &ldquo;Antigravity runs on <strong className="text-rose-900">your own machine</strong>. Google has not announced hosted, asynchronous tasks in Antigravity, so it does not yet replace the part of Jules that kept working after you closed your laptop.&rdquo;
                  </p>
                  <p className="text-neutral-600 font-mono text-[11px] m-0">
                    Migration table still lists: &ldquo;Gemini through Cursor, or through OpenCode and Pi with OpenRouter&rdquo; (no cloud <code className="text-neutral-900">agy</code>, no <code className="text-neutral-900">docs/migrate/jules</code>).
                  </p>
                </div>

                <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg p-4 space-y-2">
                  <div className="font-mono text-[11px] font-bold text-emerald-800 uppercase">
                    Updated Copy (Nov 24 agy + Nov 27 Env Config as Code)
                  </div>
                  <p className="text-neutral-800 leading-relaxed m-0">
                    &ldquo;Run <strong className="text-emerald-950">Antigravity CLI (agy) inside isolated Replicas cloud VMs</strong> via <code className="text-neutral-900">replicas gemini-auth</code> (Personal Google AI) or <code className="text-neutral-900">replicas gemini-auth --gcp --project ... --billing subscription</code> (Gemini Enterprise &amp; PAYG). Per Connor&rsquo;s Nov 24 post, Gemini 4 Neon on <code className="text-neutral-900">agy</code> scores <strong className="text-emerald-950">59</strong> on Artificial Analysis Coding Agent Index (vs. Claude Opus 5.5 &amp; Fable 5.2 at <strong className="text-emerald-950">58</strong>) at <strong className="text-emerald-950">$6.86/task vs. $12.61 &amp; $15.47</strong>, hits <strong className="text-emerald-950">39.0%</strong> SWE-sweep vs. <strong className="text-emerald-950">12.8%</strong> minimal harness, and drew <strong className="text-emerald-950">1,070 pts / 775 comments</strong> on HN.&rdquo;
                  </p>
                  <p className="text-emerald-900 font-mono text-[11px] m-0">
                    Pair <code className="text-emerald-950">docs.replicas.dev/migrate/jules</code> with Nov 27 Environment Config as Code (<code className="text-emerald-950">YAML/JSON</code> + <code className="text-emerald-950">replicas.json</code> + <code className="text-emerald-950">requiredSecrets</code> + Git auto-apply) so migrating teams export Jules setups straight into Git.
                  </p>
                </div>
              </div>
            </div>

            {/* Five Growth Priorities with Metric Ownership */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 m-0">
                  Five Growth Priorities &amp; Metrics I&rsquo;d Own
                </h2>
                <span className="font-mono text-xs text-neutral-500">Every bet has a leading indicator</span>
              </div>

              <div className="divide-y divide-neutral-200 bg-white border border-neutral-200 rounded-lg shadow-2xs">
                {OWNERSHIP_AREAS.map((area) => (
                  <div key={area.id} className="p-4 sm:p-5 flex flex-col md:flex-row md:items-start justify-between gap-3">
                    <div className="space-y-1 max-w-2xl">
                      <div className="font-mono text-[11px] text-emerald-800 font-medium">{area.label}</div>
                      <h3 className="text-sm sm:text-base font-bold text-neutral-950 m-0">{area.title}</h3>
                      <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed m-0">{area.whyNow}</p>
                      <p className="font-mono text-[11px] text-neutral-800 font-medium pt-0.5 m-0">{area.metricOwned}</p>
                    </div>
                    <div className="shrink-0 font-mono text-[11px] text-neutral-600 bg-neutral-50 px-2.5 py-1.5 rounded border border-neutral-200/80 self-start">
                      {area.deliverable}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 14-Day Execution Calendar + How I Work */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 m-0">
                14-Day Execution Calendar
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {FOURTEEN_DAY_PLAN.map((step) => (
                  <div key={step.window} className="bg-white border border-neutral-200 rounded-lg p-4 space-y-1.5 shadow-2xs">
                    <div className="font-mono text-[11px] font-bold text-emerald-800">{step.window}</div>
                    <div className="font-bold text-neutral-950">{step.focus}</div>
                    <p className="text-neutral-600 leading-relaxed m-0">{step.detail}</p>
                  </div>
                ))}
              </div>

              <div className="bg-neutral-100 border border-neutral-200 rounded-lg px-4 py-3 text-xs text-neutral-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <strong className="text-neutral-950">How I work:</strong>
                  <span className="font-mono text-[11px] font-semibold text-emerald-900 bg-emerald-100/80 border border-emerald-300/70 px-1.5 py-0.5 rounded">
                    Explicit kill criteria upfront
                  </span>
                  <span>(matching Saai&rsquo;s Nov 15/20 postmortem killing Mothership 2 days post-launch &rarr; Managers), weekly written Friday updates, and shipping PRs/clips over status meetings.</span>
                </span>
                <span className="font-mono text-[11px] text-neutral-600 shrink-0">
                  Remote first · Full SF hours · SF visits + relocation ready
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SEARCH & AI DISCOVERY (Headline Stats + Competitive Context) */}
        {/* ============================================================ */}
        <section
          id="search-and-ai-discovery"
          className="w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-800 bg-[#0d0d0d] text-[#ededed] scroll-mt-14 font-sans"
        >
          <div className="max-w-5xl mx-auto space-y-6">
            <div>
              <span className="font-mono text-xs text-[#3eeba3] uppercase tracking-wider font-bold block mb-2.5">
                SEARCH &amp; AI DISCOVERY
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white m-0">
                Where Replicas Loses Seats Today
              </h2>
              <p className="text-neutral-400 text-xs sm:text-sm max-w-2xl mt-1.5 leading-relaxed m-0">
                Nov 26 snapshot: 30 brand-neutral prompts on live Google Search + 10-prompt manual check across 5 AI engines.
              </p>
            </div>

            {/* 3 Clean Headline Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-4">
                <div className="font-mono text-xs text-neutral-400 uppercase font-semibold">Live Google Search (Nov 26)</div>
                <div className="text-2xl sm:text-3xl font-bold text-white font-mono mt-1.5">
                  {LIVE_30_SUMMARY.mentionedCount} <span className="text-sm font-normal text-neutral-500">/ {LIVE_30_SUMMARY.totalPrompts} text</span>
                </div>
                <div className="font-mono text-xs text-amber-400 mt-1">
                  +2 cited only · {LIVE_30_SUMMARY.absentCount}/30 absent (70%)
                </div>
              </div>

              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-4">
                <div className="font-mono text-xs text-neutral-400 uppercase font-semibold">Claude &amp; ChatGPT (9 Prompts)</div>
                <div className="text-2xl sm:text-3xl font-bold text-rose-400 font-mono mt-1.5">
                  0 <span className="text-sm font-normal text-neutral-500">/ 18 slots</span>
                </div>
                <div className="font-mono text-xs text-neutral-400 mt-1">
                  Never named in non-brand recommendations
                </div>
              </div>

              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-4">
                <div className="font-mono text-xs text-neutral-400 uppercase font-semibold">5-Engine Commercial Share</div>
                <div className="text-2xl sm:text-3xl font-bold text-[#3eeba3] font-mono mt-1.5">
                  6 <span className="text-sm font-normal text-neutral-500">/ 45 commercial slots</span>
                </div>
                <div className="font-mono text-xs text-neutral-400 mt-1">
                  Nov manual check: Cursor 30 · Devin 21 · OpenHands 12 · Boxes/Northflank 6 each
                </div>
              </div>
            </div>

            {/* Where You Show Up vs. Where You're Missing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5 space-y-2">
                <div className="font-mono text-[#3eeba3] font-bold uppercase text-[11px]">
                  Where Replicas Shows Up (7 Text Hits)
                </div>
                <p className="text-neutral-300 leading-relaxed m-0">
                  GPU sandboxes (<strong className="text-white">#1</strong> via Modal, P21), Conductor alternatives (<strong className="text-white">#3</strong>, P6 — note Conductor reversed its Nov 20 shutdown on Nov 13), Cursor Cloud alternatives (<strong className="text-white">#4</strong>, P11), Replit prod alternatives (P26), Sentry error-to-PR (P18 — now joined by <strong className="text-white">Sazabi</strong> issue-to-PR handoff + MCP), Linear/Slack triggers (P9), and multi-CLI switchers (P14).
                </p>
              </div>
              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5 space-y-2">
                <div className="font-mono text-rose-400 font-bold uppercase text-[11px]">
                  Where You&rsquo;re Missing (21 Absent)
                </div>
                <p className="text-neutral-300 leading-relaxed m-0">
                  Phone/voice, Android &amp; iMessage/RCS texting (P8, P16), CI/PR auto-fix &amp; diff tours (P10, P28), OpenCode/Pi cloud VMs (P20), GitLab &amp; multi-repo (P17, P23), schedules/memory/snapshots (P22, P24, P25), Mac bridge (P29 — directly solved by background <strong className="text-white">Apps on your Mac</strong> via <code className="text-neutral-200">replicas computer mac</code> without Tailscale/SSH), API/MCP (P30), plus Jules/Gemini gaps above.
                </p>
              </div>
            </div>

            {/* llm-info GEO Validation + Gap Note */}
            <div className="bg-[#141414] border border-neutral-800 rounded-lg px-4 py-3 text-xs text-neutral-300 leading-relaxed">
              <span className="font-mono text-[11px] font-bold text-[#3eeba3] uppercase mr-2">
                /llm-info Check (Nov 24):
              </span>
              Your Nov 24{" "}
              <a
                href="https://replicas.dev/llm-info"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3eeba3] underline hover:text-white"
              >
                replicas.dev/llm-info
              </a>{" "}
              validates the GEO thesis, yet still misses Nov 26–30 launches (Replicas for Android &amp; RCS texting, YAML/Git Environment Config as Code, Managers vs. Grok Bot, Apps on your Mac) and lacks dedicated{" "}
              <code className="text-neutral-200">vs-boxes-dev</code>,{" "}
              <code className="text-neutral-200">vs-northflank</code>, and{" "}
              <code className="text-neutral-200">vs-murmur</code> comparison anchors.
            </div>

            {/* Single Expandable Full Audit Drawer */}
            <DisclosurePanel
              theme="dark"
              title="Inspect all 30 prompts, 240 resolved URLs & 5-engine breakdown"
              badge="Raw Audit Data"
              subtitle="Expand for individual Google prompt responses, source links, competitor slot counts, and outreach targets."
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-1.5 border-b border-neutral-800 pb-3">
                  {[
                    { key: "prompts", label: "30 Google Prompts (240 URLs)" },
                    { key: "engines", label: "5-Engine Check (10 Prompts)" },
                    { key: "domains", label: "Cited Domains & Outreach Targets" },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setAuditTab(tab.key)}
                      className={`px-3 py-1.5 rounded text-xs font-mono cursor-pointer transition-colors ${auditTab === tab.key
                        ? "bg-[#3eeba3] text-black font-bold"
                        : "bg-neutral-900 text-neutral-300 border border-neutral-800 hover:bg-neutral-800"
                        }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {auditTab === "prompts" && (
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
                              ? "bg-white text-black font-bold"
                              : "bg-neutral-900 text-neutral-300 border border-neutral-800 hover:bg-neutral-800"
                              }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-1.5">
                        {[
                          { key: "all", label: "P1-P30" },
                          { key: "1", label: "Batch 1 (P1-15)" },
                          { key: "2", label: "Batch 2 (P16-30)" },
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
                )}

                {auditTab === "engines" && (
                  <div className="space-y-5 text-xs">
                    <div className="px-3 py-2 rounded bg-neutral-900 border border-neutral-800 font-mono text-[11px] text-neutral-400">
                      Method note: {LIVE_30_SUMMARY.otherEnginesStatus}.
                    </div>

                    <div>
                      <div className="font-mono text-[11px] text-neutral-400 uppercase font-bold mb-2">
                        Appearances Across 45 Commercial Slots (Manual P01-P09)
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
                          {MANUAL_AUDIT_DATA.map((r) => (
                            <tr key={r.id} className="align-top hover:bg-neutral-900/50">
                              <td className="py-2.5 px-3 font-mono text-neutral-500">{r.id}</td>
                              <td className="py-2.5 px-3 text-neutral-200">
                                <div>&ldquo;{r.prompt}&rdquo;</div>
                                <div className="text-[10.5px] font-mono text-neutral-500 mt-0.5">{r.peers}</div>
                              </td>
                              <td className="py-2.5 px-2">{renderEngineStatus(r.google)}</td>
                              <td className="py-2.5 px-2">{renderEngineStatus(r.claude)}</td>
                              <td className="py-2.5 px-2">{renderEngineStatus(r.grok)}</td>
                              <td className="py-2.5 px-2">{renderEngineStatus(r.perplexity)}</td>
                              <td className="py-2.5 px-2">{renderEngineStatus(r.chatgpt)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {auditTab === "domains" && (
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
                )}
              </div>
            </DisclosurePanel>
          </div>
        </section>

        {/* ============================================================ */}
        {/* DISTRIBUTION & LAUNCH WINDOWS                                */}
        {/* ============================================================ */}
        <section
          id="launches"
          className="w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f9fafb] text-neutral-900 border-y border-neutral-200 scroll-mt-14 font-sans"
        >
          <div className="max-w-5xl mx-auto space-y-6">
            <div>
              <span className="font-mono text-xs text-emerald-800 uppercase tracking-wider font-bold block mb-2.5">
                DISTRIBUTION &amp; ANGLES
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 m-0">
                Four Distribution Bets + Channels
              </h2>
            </div>

            {/* 4 Distribution Cards (2x2 Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-2xs space-y-2">
                <div className="font-mono text-[11px] font-medium text-emerald-800">
                  Distribution · Mobile-to-PR + Mac Loop
                </div>
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 m-0">
                  Replace &ldquo;laptop awake at home&rdquo; answers with Android, RCS &amp; Apps on your Mac
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                  Developers searching how to code from a phone or bridge a local Mac (P8, P16, P29) still get told to SSH/Tailscale into an awake laptop. Pair 30s raw clips—iOS v2 +{" "}
                  <a
                    href="https://replicas.dev/android"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Replicas for Android
                  </a>{" "}
                  (live on Google Play), RCS + iMessage Manager texting, Face ID merges, and background{" "}
                  <a
                    href="https://docs.replicas.dev/features/desktop-app#apps-on-your-mac"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Apps on your Mac
                  </a>
                  —on @replicasdev with technical Reddit breakdowns.
                </p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-2xs space-y-2">
                <div className="font-mono text-[11px] font-medium text-emerald-800">
                  Distribution · Cloud Gemini + Env-as-Code Hook
                </div>
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 m-0">
                  Pair @connortbot&rsquo;s Nov 24 agy Benchmarks With YAML Git Migration
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                  Nov 24 shipped{" "}
                  <a
                    href="https://docs.replicas.dev/features/coding-agents/gemini"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Antigravity CLI (agy)
                  </a>{" "}
                  for both Personal Google AI and Google Cloud (<code className="text-neutral-900">replicas gemini-auth --gcp --project ... --billing subscription</code>), with{" "}
                  <a
                    href="https://replicas.dev/blog/antigravity-cli-in-the-cloud"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Connor&rsquo;s Nov 24 benchmarks
                  </a>{" "}
                  (<strong className="text-neutral-950">59</strong> vs. <strong className="text-neutral-950">58</strong> on Artificial Analysis at <strong className="text-neutral-950">$6.86/task vs. $12.61 &amp; $15.47</strong>; <strong className="text-neutral-950">12.8% &rarr; 39.0%</strong> SWE-sweep; HN <strong className="text-neutral-950">1,070 pts / 775 comments</strong>). Pair <code className="text-neutral-900">docs/migrate/jules</code> with{" "}
                  <a
                    href="https://docs.replicas.dev/features/environment-configuration"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Nov 27 Env Config as Code
                  </a>{" "}
                  (<code className="text-neutral-900">YAML/JSON</code> + <code className="text-neutral-900">replicas.json</code> + <code className="text-neutral-900">requiredSecrets</code> + Git auto-apply) so teams leaving Jules export straight into Git.
                </p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-2xs space-y-2">
                <div className="font-mono text-[11px] font-medium text-emerald-800">
                  Distribution · Managers vs. General Bots
                </div>
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 m-0">
                  Managers Stay on PRs Until Merge (Built From Killing Mothership in 2 Days)
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                  Use Saai&rsquo;s Nov 30{" "}
                  <a
                    href="https://replicas.dev/resources/grok-bot-alternatives"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    /resources/grok-bot-alternatives
                  </a>{" "}
                  wedge—Managers split projects into parallel ships, fix CI &amp; review comments, and see PRs through to merge, unlike general Slack/Teams bots—alongside Saai&rsquo;s Nov 15/20{" "}
                  <a
                    href="https://replicas.dev/blog/we-killed-a-feature-2-days-after-launching-it"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Mothership postmortem
                  </a>{" "}
                  (killed 2 days post-launch &rarr; Managers).
                </p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-2xs space-y-2">
                <div className="font-mono text-[11px] font-medium text-emerald-800">
                  Distribution · Trading Day 60 (Dec 7) Sprint
                </div>
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 m-0">
                  Turn the 60-Day AI Hedge Fund Finale Into a Day 8–14 X, HN &amp; Dev.to Postmortem
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                  <a
                    href="https://replicas.dev/trading"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    replicas.dev/trading
                  </a>{" "}
                  wraps its 60-day autonomous AI hedge fund run on <strong className="text-neutral-950">Dec 7</strong> across Claude (Claude Code), GPT (Codex), Kimi (OpenCode), and GLM (Pi), net of fees and inference. Package the Day 60 close into an immediate Day 8–14 X thread + HN submission + Dev.to cost-per-decision postmortem.
                </p>
              </div>
            </div>

            {/* Single-line Channel Summary + Optional Collapsed Drafts */}
            <div className="bg-white border border-neutral-200 rounded-lg p-4 text-xs text-neutral-700 flex flex-wrap gap-x-6 gap-y-2 shadow-2xs">
              <span><strong className="text-neutral-950">X:</strong> raw Android/iOS + RCS + Mac clips &amp; Trading Day 60</span>
              <span><strong className="text-neutral-950">LinkedIn:</strong> Utility Profit / Knowunity / Moda / Parrot + Proxied Secrets &amp; approval gates</span>
              <span><strong className="text-neutral-950">Reddit:</strong> live answers + r/replicas FAQ</span>
              <span><strong className="text-neutral-950">HN + Dev.to:</strong> Trading Day 60 cost-per-decision &amp; agy benchmarks</span>
            </div>

            <DisclosurePanel
              theme="light"
              title="Inspect sample drafts & channel plan (X, LinkedIn, Gemini CLI)"
              badge="Optional"
              subtitle="Expand for 3 copy-ready drafts and per-channel cadence notes."
            >
              <div className="space-y-5 text-xs">
                <div className="space-y-4">
                  <div className="p-4 rounded border border-neutral-200 bg-neutral-50 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-neutral-800">X Draft (@replicasdev)</span>
                      <CopyButton text={voiceXThreadText} label="Copy X Post" />
                    </div>
                    <div className="text-neutral-800 whitespace-pre-line leading-relaxed">{voiceXThreadText}</div>
                  </div>

                  <div className="p-4 rounded border border-neutral-200 bg-neutral-50 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-neutral-800">LinkedIn Draft (company/replicas)</span>
                      <CopyButton text={linkedinPostText} label="Copy LinkedIn" />
                    </div>
                    <div className="text-neutral-800 whitespace-pre-line leading-relaxed">{linkedinPostText}</div>
                  </div>

                  <div className="p-4 rounded border border-neutral-800 bg-neutral-900 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-[#3eeba3]">Gemini (agy) &amp; Jules CLI</span>
                      <CopyButton text={geminiJulesText} label="Copy CLI" />
                    </div>
                    <pre className="font-mono text-[11px] text-neutral-200 whitespace-pre-wrap m-0 leading-relaxed">{geminiJulesText}</pre>
                  </div>
                </div>

                <div className="overflow-x-auto border-t border-neutral-200 pt-4">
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
              </div>
            </DisclosurePanel>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SF DINNERS & OPTIONAL TEST DETAILS                           */}
        {/* ============================================================ */}
        <section
          id="experiments"
          className="w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-neutral-800 bg-[#0d0d0d] text-[#ededed] scroll-mt-14 font-sans"
        >
          <span id="community-and-experiments" className="scroll-mt-16" />
          <span id="events" className="scroll-mt-16" />
          <span id="how-i-work" className="scroll-mt-16" />

          <div className="max-w-5xl mx-auto space-y-5">
            <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
              <div className="space-y-1 max-w-2xl">
                <div className="font-mono text-[11px] font-bold text-[#3eeba3] uppercase">
                  SF Community &amp; Logistics
                </div>
                <p className="text-neutral-300 leading-relaxed m-0">
                  Turn June&apos;s 220-dev hackathon pull into monthly 25-engineer SF Agent Architecture Night dinners around production failures. Starting remote first with full SF hours overlap while visa logistics settle, flying in for SF meets now, ready to relocate full-time with visa sponsorship.
                </p>
              </div>
              <span className="font-mono text-[11px] text-neutral-400 shrink-0">
                25 vetted CTOs &amp; staff devs / mo
              </span>
            </div>

            <DisclosurePanel
              theme="dark"
              title="Optional: test cutoffs & SF dinner outline"
              badge="Optional"
              subtitle="Expand for the 5 experiment kill rules and SF Agent Architecture Night format."
            >
              <div className="space-y-6 text-xs">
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

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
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
                      &ldquo;SF Agent Architecture Night: Production Sandboxes &amp; Failure Modes&rdquo; (capped at 25 vetted engineers &amp; CTOs).
                    </p>
                  </div>
                </div>
              </div>
            </DisclosurePanel>
          </div>
        </section>

        {/* ============================================================ */}
        {/* PRO BONO TRIAL TASK (Before Footer + Why I Can Ship This)    */}
        {/* ============================================================ */}
        <section
          id="offer"
          className="w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#052e16] border-y border-emerald-600/40 text-white scroll-mt-14 font-sans"
        >
          <div className="max-w-5xl mx-auto space-y-8">
            <div>
              <span className="font-mono text-xs text-[#3eeba3] uppercase tracking-wider font-bold block mb-2.5">
                PRO BONO TRIAL TASK
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white m-0">
                Pick a Pro Bono Trial Task
              </h2>
              <p className="text-emerald-100/85 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed m-0">
                Before any interview, pick a pro bono trial task below, or reply with your own, and I&apos;ll send over the finished draft PRs, scripts, or event kit.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  id: "A",
                  tag: "Option A",
                  title: "Jules/Gemini, Env-as-Code & Comparisons",
                  desc: "Update /resources/jules-alternatives for agy (Personal + GCP & Nov 24 benchmarks), draft docs/migrate/jules paired with YAML/Git Env Config as Code, refresh /llm-info, and ship Boxes.dev, Northflank & Murmur comparisons.",
                },
                {
                  id: "B",
                  tag: "Option B",
                  title: "Mobile/Mac Clips, LinkedIn, Trading Day 60 & Reddit",
                  desc: "3 raw Android (Google Play) + iOS + RCS/iMessage + Apps on your Mac clips for @replicasdev, Utility Profit + Proxied Secrets LinkedIn CTO posts, Dec 7 Trading Day 60 pack, and Reddit replies.",
                },
                {
                  id: "C",
                  tag: "Option C",
                  title: "SF Agent Architecture Night Kit",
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
                    From Connor Loi or Saai Arora → To: <span className="text-white">alexjoba.dev@gmail.com</span>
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

            {/* Why I Can Ship This */}
            <div className="space-y-4 pt-4 border-t border-emerald-700/40">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#3eeba3] font-semibold">
                  <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
                  <span>WHY I CAN SHIP THIS</span>
                </div>
                <a
                  href="https://alexjobbrighten.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#3eeba3] hover:text-white underline inline-flex items-center gap-1"
                >
                  <span>Full portfolio</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
                <div className="bg-[#03200f] border border-emerald-700/60 rounded-lg p-4 space-y-1.5">
                  <div className="font-mono text-[11px] text-[#3eeba3] font-semibold">Built Hope AI Agent &amp; Dev Tools</div>
                  <p className="text-emerald-100/90 leading-relaxed m-0">
                    Built <strong className="text-white">Hope</strong> (Cloud Gemini + Edge Ollama agent running 43 FastMCP tools with lock-screen approvals), <strong className="text-white">Portman</strong> (VS Code port manager), and <strong className="text-white">JobPulse</strong> (Chrome extension).
                  </p>
                </div>

                <div className="bg-[#03200f] border border-emerald-700/60 rounded-lg p-4 space-y-1.5">
                  <div className="font-mono text-[11px] text-[#3eeba3] font-semibold">Distribution Funnel &amp; Event Proof</div>
                  <p className="text-emerald-100/90 leading-relaxed m-0">
                    Built <strong className="text-white">Hackhive</strong>&rsquo;s outbound funnel from 0 &rarr; onboarded <strong className="text-white">100+ active builders</strong>, pitched and closed 3 corporate sponsors for Hackfinity 1.0, and co-managed 350+ volunteers for <strong className="text-white">3,000+ attendees</strong> at SRMIST.
                  </p>
                </div>

                <div className="bg-[#03200f] border border-emerald-700/60 rounded-lg p-4 space-y-1.5">
                  <div className="font-mono text-[11px] text-[#3eeba3] font-semibold">Full SF Hours + Community Ops</div>
                  <p className="text-emerald-100/90 leading-relaxed m-0">
                    Starting remote first on full SF hours while visa logistics settle, available to fly into SF for community meets now, and happy to relocate full-time with visa sponsorship.
                  </p>
                </div>
              </div>

              <p className="text-xs text-emerald-200/80 italic m-0">
                PS: every time I thought this note was finished, you shipped Mobile v2 (Nov 12), Manager texting (Nov 18), or Antigravity (Nov 24) and dated half my drafts. Trying to do growth for a team that ships that fast is why I&rsquo;m pitching.
              </p>
            </div>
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
