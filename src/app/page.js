"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SmoothScroll from "@/components/SmoothScroll";
import ReplicasNav, { ReplicasLogo } from "@/components/ReplicasNav";
import DisclosurePanel from "@/components/DisclosurePanel";
import CopyButton from "@/components/CopyButton";
import FooterSection from "@/components/FooterSection";
import CommandPalette from "@/components/CommandPalette";
import AboutAlexSection from "@/components/AboutAlexSection";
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
  if (typeof window === "undefined") {
    return { tier: "desktop", ...PERIMETER_BY_BREAKPOINT.desktop };
  }
  const w = window.innerWidth;
  if (w < 640) return { tier: "mobile", ...PERIMETER_BY_BREAKPOINT.mobile };
  if (w < 1024) return { tier: "tablet", ...PERIMETER_BY_BREAKPOINT.tablet };
  if (w < 1280) return { tier: "laptop", ...PERIMETER_BY_BREAKPOINT.laptop };
  return { tier: "desktop", ...PERIMETER_BY_BREAKPOINT.desktop };
}

const DEFAULT_ACTIVE_AGENT_TILES = {
  0: HERO_TILE_POOL[0],
  1: HERO_TILE_POOL[1],
  23: HERO_TILE_POOL[2],
  24: HERO_TILE_POOL[3],
  47: HERO_TILE_POOL[4],
  48: HERO_TILE_POOL[5],
  59: HERO_TILE_POOL[6],
  60: HERO_TILE_POOL[7],
  71: HERO_TILE_POOL[8],
  72: HERO_TILE_POOL[9],
  73: HERO_TILE_POOL[10],
  81: HERO_TILE_POOL[11],
  82: HERO_TILE_POOL[12],
  83: HERO_TILE_POOL[13],
};

const PRO_BONO_TRIAL_NOTE =
  "Hi Alex, let's do the pro bono trial task. Send over the updated /resources/jules-alternatives copy for Antigravity CLI (agy), the docs/migrate/jules + YAML Environment Config as Code draft, the /llm-info refresh, and standalone vs-boxes-dev and vs-murmur comparison drafts (with Northflank covered in a secondary infrastructure comparison).";

/* =============================================================================
   GROWTH PRIORITIES & 14-DAY EXECUTION DATA
   ============================================================================= */
const OWNERSHIP_AREAS = [
  {
    id: "gemini-jules",
    label: "Jules Dec 31 Window",
    title: "Capture teams leaving Google Jules before Dec 31",
    whyNow:
      "Update /resources/jules-alternatives for cloud Antigravity CLI (agy) and pair it with a YAML/Git migration guide before Google sunsets Jules.",
    metricOwned: "Metric owned: Top-3 Google share on Jules prompts + migration signups",
    deliverable: "Week 1: jules-alternatives diff PR + docs/migrate/jules guide",
  },
  {
    id: "geo-competitors",
    label: "Competitive Discovery",
    title: "Close the 21/30 prompt gap vs. Cursor, Devin, Boxes.dev & Murmur",
    whyNow:
      "Refresh /llm-info with recent launches, ship standalone vs-boxes-dev and vs-murmur comparison pages (keeping Northflank secondary), and pitch top LLM-cited domains.",
    metricOwned: "Metric owned: Lift Google 7/30 -> 15/30 and break 0/18 on Claude/GPT",
    deliverable: "Week 1: /llm-info refresh + vs-boxes-dev & vs-murmur drafts",
  },
  {
    id: "voice-positioning",
    label: "Mobile-to-PR + Mac Loop",
    title: "Replace 'awake laptop + SSH' answers with Android, RCS & Mac clips",
    whyNow:
      "Show phone-to-PR workflows across Android, iOS, RCS/iMessage, and Apps on your Mac in raw 30-second clips and live forum replies.",
    metricOwned: "Metric owned: Clip-driven signups & mobile/Mac workspace starts",
    deliverable: "Week 1: 3 raw 30s clips on @replicasdev + live forum replies",
  },
  {
    id: "channels",
    label: "CTO, Managers & Trading Day 60",
    title: "Scale LinkedIn CTO proof, Managers framing & Trading Day 60",
    whyNow:
      "Pair customer proof and Proxied Secrets on LinkedIn with Managers vs. general bots framing and a Dec 7 Trading Day 60 teardown across X, HN, Dev.to, and Reddit.",
    metricOwned: "Metric owned: LinkedIn $200+ ICP demos + Trading Day 60 / Reddit citations",
    deliverable: "Days 8-14: Trading Day 60 sprint + CTO posts + Reddit Q&A",
  },
];

const FOURTEEN_DAY_PLAN = [
  {
    window: "Days 1-3",
    focus: "Jules fix & forum replies",
    detail:
      "Ship the /resources/jules-alternatives update and docs/migrate/jules YAML guide, plus direct replies on Google AI Forum and Macroscope.",
  },
  {
    window: "Days 4-7",
    focus: "Comparisons & /llm-info refresh",
    detail:
      "Refresh /llm-info for recent launches, publish standalone vs-boxes-dev and vs-murmur pages (with Northflank secondary), and open GitHub awesome-list PRs.",
  },
  {
    window: "Days 8-11",
    focus: "Mobile/Mac clips + Trading Day 60",
    detail:
      "Ship 3 raw Android, iOS, RCS, and Mac clips on @replicasdev, LinkedIn CTO posts, and the Dec 7 Trading Day 60 X thread, HN post, and Dev.to teardown.",
  },
  {
    window: "Days 12-14",
    focus: "Reddit, Managers & weekly review",
    detail:
      "Answer 5 live Reddit threads on mobile coding and Managers vs. general bots, expand r/replicas, and run Friday's metric review with explicit kill calls.",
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
    playbook: "Match Connor and Saai's direct tone with raw Android, iOS, RCS, and Mac clips, Gemini (agy) benchmarks, Managers vs. bots threads, and the Dec 7 Trading Day 60 finale.",
    identity: "@replicasdev · @connortbot (CEO) & @SaaiArora (CTO)",
  },
  {
    channel: "LinkedIn",
    role: "B2B pipeline ($200+ Team & Enterprise)",
    cadence: "2-3 posts / wk",
    playbook: "Lead with customer proof (Utility Profit, Knowunity, Moda, Parrot, Vela) paired with Proxied Secrets, setup approval gates, and SOC 2 Type I.",
    identity: "linkedin.com/company/replicas",
  },
  {
    channel: "Reddit",
    role: "Organic dev answers + LLM indexability",
    cadence: "Daily Q&A + hub",
    playbook: "Answer live questions on mobile coding, Mac bridging without Tailscale, and Managers vs. general bots; maintain r/replicas as an indexable FAQ and changelog hub.",
    identity: "Transparent founder / Founding Growth",
  },
  {
    channel: "Hacker News + Dev.to",
    role: "Technical credibility & benchmarks",
    cadence: "Major releases",
    playbook: "Publish zero-hype engineering write-ups: the Dec 7 Trading Day 60 cost-per-decision teardown, Gemini 4 Neon harness benchmarks, and candid product postmortems.",
    identity: "Founders + Founding Growth",
  },
];

export default function ReplicasPage() {
  const [heroTiles, setHeroTiles] = useState(DEFAULT_ACTIVE_AGENT_TILES);
  const [auditTab, setAuditTab] = useState("prompts");
  const [liveStatusFilter, setLiveStatusFilter] = useState("all");
  const [liveBatchFilter, setLiveBatchFilter] = useState("all");
  const [expandedUrlIds, setExpandedUrlIds] = useState({});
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

    let activeTier = getHeroGridConfig().tier;

    const rafId = requestAnimationFrame(() => {
      activeTier = getHeroGridConfig().tier;
      setHeroTiles(shufflePerimeter());
    });

    const handleResize = () => {
      const nextTier = getHeroGridConfig().tier;
      if (nextTier !== activeTier) {
        activeTier = nextTier;
        setHeroTiles(shufflePerimeter());
      }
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

  // Global Cmd+K / Ctrl+K shortcut for Document Index modal
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key?.toLowerCase() === "k") {
        const target = e.target;
        const isEditable =
          target instanceof HTMLElement &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable);

        if (isEditable && !commandPaletteOpen) {
          return;
        }
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [commandPaletteOpen]);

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

  const emailHref = useMemo(() => {
    const subject = encodeURIComponent("Replicas Pro Bono Trial Task");
    const body = encodeURIComponent(
      `${PRO_BONO_TRIAL_NOTE}\n\nWhen are you free to sync?\n\nBest,`
    );
    return `mailto:alexjoba.dev@gmail.com?subject=${subject}&body=${body}`;
  }, []);

  const voiceXThreadText = `Most coding agents still chain you to a laptop lid or Tailscale.\n\nNow on iPhone and Replicas for Android: dictate a task while doing chores, walking the dog, or grabbing coffee—or text your Manager over iMessage or RCS.\n\nYour isolated Linux VM runs Gemini 4 Neon (agy), Claude Code, or Codex, drives a real browser, and triggers background Apps on your Mac without stealing your cursor. 1-tap review to merge.\n\n$100 free credit, no card: replicas.dev`;

  const linkedinPostText = `Engineering orgs are moving off local IDE lock-in—and non-technical teams are shipping too.\n\nAt Utility Profit, account managers and support ops turn plain-language tickets into review-ready PRs while engineers jump into shared sessions when needed. Teams like Knowunity (50% of PRs via cloud agents), Moda (100% off local IDEs), Parrot, and Vela are shipping faster without giving up control.\n\nSecurity keeps pace: Proxied Secrets keep credentials out of workspaces, agents wait for approval before changing setup, and Replicas ships with SOC 2 Type I and HIPAA BAA.\n\nBring your Claude Code, Codex, Cursor, or Google Antigravity credentials: replicas.dev`;

  const geminiJulesText = `# Run Gemini (Antigravity / agy) in Replicas cloud VMs before Jules shuts down Dec 31\n\nreplicas login\nreplicas gemini-auth\n# Or connect Google Cloud (Gemini Enterprise / Pay As You Go):\nreplicas gemini-auth --gcp --project my-gcp-project --region us --billing subscription\n\n# Spin up a sandbox with Gemini from CLI, Slack, Linear, mobile, or RCS/iMessage\nreplicas create fix-tests -e backend -a gemini -m "Fix the failing tests"\n\n# Export Jules setup into YAML + Git (Environment Config as Code):\nreplicas environment config preview "Development" --file ./infra/development.yaml\nreplicas environment config apply "Development" --file ./infra/development.yaml`;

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
      <div className="relative min-h-screen bg-[#0d0d0d] text-[#ededed] font-sans antialiased overflow-x-clip selection:bg-[#3eeba3]/25 selection:text-[#3eeba3]">
        <ReplicasNav onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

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
        {/* WHAT I'D OWN: WHY NOW, JULES DIFF, 4 PRIORITIES & 14-DAY PLAN */}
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
                  <span>Jump to Pro Bono Trial ↓</span>
                </a>
              </div>
              <p className="text-sm sm:text-[15px] text-neutral-800 leading-relaxed m-0">
                I audited 30 Google buyer prompts (Replicas is absent on 21), checked 5 AI engines (0/18 slots on Claude &amp; ChatGPT), and flagged stale copy on <code className="text-neutral-900">/resources/jules-alternatives</code> and <code className="text-neutral-900">/llm-info</code>. Previously I built Hackhive&rsquo;s outbound funnel from 0 to 100+ creators, closed 3 sponsors for Hackfinity 1.0, and co-managed ops for 3,000+ SRMIST attendees. Below is the Jules fix, the 14-day growth sprint, and a pro bono trial deliverable ready to ship next week.
              </p>
              <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-neutral-900">
                  Fastest way to test me: greenlight the <strong className="text-emerald-800">pro bono trial</strong> below. I&rsquo;ll ship it next week, no strings.
                </span>
                <a
                  href="#offer"
                  className="font-mono font-bold text-emerald-800 hover:text-emerald-950 hover:underline shrink-0"
                >
                  View trial offer ↓
                </a>
              </div>
            </div>

            {/* Concrete Jules Before / After Diff */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 m-0">
                  The Immediate Fix: Your Nov 7{" "}
                  <a
                    href="https://replicas.dev/resources/jules-alternatives"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-800 hover:text-emerald-950 underline decoration-emerald-600/50 underline-offset-4 break-all sm:break-normal"
                  >
                    <code className="text-emerald-800">/resources/jules-alternatives</code>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>{" "}
                  Page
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
                    Migration table still lists Cursor/OpenCode/Pi without cloud <code className="text-neutral-900">agy</code> or <code className="text-neutral-900">docs/migrate/jules</code>.
                  </p>
                </div>

                <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg p-4 space-y-2.5">
                  <div className="font-mono text-[11px] font-bold text-emerald-800 uppercase">
                    Updated Copy — What Needs Updating
                  </div>
                  <ul className="space-y-1.5 text-neutral-800 leading-relaxed pl-4 m-0 list-disc marker:text-emerald-700">
                    <li>
                      <strong className="text-emerald-950">Switch Antigravity CLI to cloud VMs</strong> — replace &ldquo;runs on your own machine&rdquo; with hosted Replicas sandboxes (<code className="text-neutral-900">agy</code>).
                    </li>
                    <li>
                      <strong className="text-emerald-950">Add Google AI &amp; GCP account sign-in</strong> — document <code className="text-neutral-900">replicas gemini-auth</code> for Personal and GCP accounts.
                    </li>
                    <li>
                      <strong className="text-emerald-950">Add Gemini 4 Neon benchmarks &amp; migration link</strong> — highlight cloud <code className="text-neutral-900">agy</code> results and link to <code className="text-neutral-900">docs.replicas.dev/migrate/jules</code>.
                    </li>
                    <li>
                      <strong className="text-emerald-950">Include YAML/Git Environment Config as Code</strong> — show teams how to export Jules setups straight into Git.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Four Growth Priorities with Metric Ownership */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 m-0">
                  Four Growth Priorities &amp; Metrics I&rsquo;d Own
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

              <div className="bg-neutral-100 border border-neutral-200 rounded-lg px-4 py-3.5 text-xs text-neutral-700 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <strong className="text-neutral-950">How I work:</strong>
                  <span className="font-mono text-[11px] font-semibold text-emerald-900 bg-emerald-100/80 border border-emerald-300/70 px-2 py-0.5 rounded">
                    Explicit kill criteria upfront
                  </span>
                  <span className="text-neutral-700">
                    Weekly written Friday updates and shipping PRs/clips over status meetings.
                  </span>
                </div>
                <span className="font-mono text-[11px] text-neutral-600 shrink-0">
                  Remote first · Full SF hours · Ready to relocate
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
                  Strongest on GPU sandboxes (<strong className="text-white">#1</strong> via Modal), Conductor alternatives (<strong className="text-white">#3</strong>), Cursor Cloud alternatives (<strong className="text-white">#4</strong>), Replit production alternatives, Sentry/Sazabi error-to-PR, Linear/Slack triggers, and multi-CLI workflows.
                </p>
              </div>
              <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5 space-y-2">
                <div className="font-mono text-rose-400 font-bold uppercase text-[11px]">
                  Where You&rsquo;re Missing (21 Absent)
                </div>
                <p className="text-neutral-300 leading-relaxed m-0">
                  Absent on phone/voice and Android/RCS coding, CI/PR auto-fix, OpenCode/Pi cloud VMs, GitLab and multi-repo workflows, scheduled/persistent memory, local Mac bridging (where <strong className="text-white">Apps on your Mac</strong> replaces Tailscale/SSH), API/MCP, and Jules migration prompts.
                </p>
              </div>
            </div>

            {/* llm-info GEO Validation + Gap Note */}
            <div className="bg-[#141414] border border-neutral-800 rounded-lg px-4 py-3 text-xs text-neutral-300 leading-relaxed">
              <span className="font-mono text-[11px] font-bold text-[#3eeba3] uppercase mr-2">
                /llm-info Check:
              </span>
              Your{" "}
              <a
                href="https://replicas.dev/llm-info"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3eeba3] underline hover:text-white"
              >
                replicas.dev/llm-info
              </a>{" "}
              page validates the GEO thesis, but needs updates for recent launches (Android &amp; RCS texting, Env Config as Code, Managers vs. Grok Bot, Apps on your Mac) plus standalone{" "}
              <code className="text-neutral-200">vs-boxes-dev</code> and{" "}
              <code className="text-neutral-200">vs-murmur</code> comparison pages (with{" "}
              <code className="text-neutral-200">vs-northflank</code> as a secondary infrastructure comparison).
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
                      {filteredLivePrompts.length === 0 ? (
                        <div className="p-6 text-center font-mono text-xs text-neutral-500">
                          No prompts match the selected status and batch filters.
                        </div>
                      ) : (
                        filteredLivePrompts.map((row) => {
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
                        })
                      )}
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
          className="w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#f9fafb] text-neutral-900 border-t border-neutral-200 scroll-mt-14 font-sans"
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
                  Replace &ldquo;laptop awake at home&rdquo; answers with Android, RCS &amp; Mac proof
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                  Developers searching how to code from a phone or bridge a Mac still get told to SSH over Tailscale. Pair 30-second clips of iOS,{" "}
                  <a
                    href="https://replicas.dev/android"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Replicas for Android
                  </a>
                  , RCS/iMessage Manager texting, and{" "}
                  <a
                    href="https://docs.replicas.dev/features/desktop-app#apps-on-your-mac"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Apps on your Mac
                  </a>{" "}
                  on @replicasdev with direct Reddit answers.
                </p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-2xs space-y-2">
                <div className="font-mono text-[11px] font-medium text-emerald-800">
                  Distribution · Cloud Gemini + Env-as-Code Hook
                </div>
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 m-0">
                  Pair Antigravity CLI (agy) Benchmarks With YAML Git Migration
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                  Highlight{" "}
                  <a
                    href="https://docs.replicas.dev/features/coding-agents/gemini"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Antigravity CLI (agy)
                  </a>{" "}
                  cloud VMs with Personal Google AI and GCP sign-in alongside{" "}
                  <a
                    href="https://replicas.dev/blog/antigravity-cli-in-the-cloud"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Connor&rsquo;s Gemini 4 Neon benchmarks
                  </a>
                  . Pair <code className="text-neutral-900">docs/migrate/jules</code> with{" "}
                  <a
                    href="https://docs.replicas.dev/features/environment-configuration"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    Environment Config as Code
                  </a>{" "}
                  so teams leaving Jules export straight into Git.
                </p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-2xs space-y-2">
                <div className="font-mono text-[11px] font-medium text-emerald-800">
                  Distribution · Managers vs. General Bots
                </div>
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 m-0">
                  Managers Stay on PRs Until Merge
                </h3>
                <p className="text-xs sm:text-[13px] text-neutral-700 leading-relaxed m-0">
                  Lead with the{" "}
                  <a
                    href="https://replicas.dev/resources/grok-bot-alternatives"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    /resources/grok-bot-alternatives
                  </a>{" "}
                  positioning: Managers split projects into parallel tasks, fix CI and review comments, and stay on PRs until merge—informed by{" "}
                  <a
                    href="https://replicas.dev/blog/we-killed-a-feature-2-days-after-launching-it"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline hover:text-emerald-950"
                  >
                    killing Mothership two days after launch
                  </a>
                  .
                </p>
              </div>

              <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-2xs space-y-2">
                <div className="font-mono text-[11px] font-medium text-emerald-800">
                  Distribution · Trading Day 60 (Dec 7) Sprint
                </div>
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 m-0">
                  Turn the 60-Day AI Hedge Fund Finale Into an X, HN &amp; Dev.to Teardown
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
                  wraps its 60-day autonomous trading run on <strong className="text-neutral-950">Dec 7</strong> across Claude, GPT, Kimi, and GLM. Package the finale into a Day 8–14 X thread, HN post, and Dev.to cost-per-decision teardown.
                </p>
              </div>
            </div>

            {/* Single-line Channel Summary + Optional Collapsed Drafts */}
            <div className="bg-white border border-neutral-200 rounded-lg p-4 text-xs text-neutral-700 flex flex-wrap gap-x-6 gap-y-2 shadow-2xs">
              <span><strong className="text-neutral-950">X:</strong> raw Android, iOS, RCS &amp; Mac clips + Trading Day 60</span>
              <span><strong className="text-neutral-950">LinkedIn:</strong> customer proof (Utility Profit, Knowunity, Moda) + Proxied Secrets</span>
              <span><strong className="text-neutral-950">Reddit:</strong> live answers + r/replicas FAQ</span>
              <span><strong className="text-neutral-950">HN + Dev.to:</strong> Trading Day 60 teardown &amp; agy benchmarks</span>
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

        <AboutAlexSection />

        {/* ============================================================ */}
        {/* PRO BONO TRIAL TASK (Before Footer)                          */}
        {/* ============================================================ */}
        <section
          id="offer"
          className="w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#052e16] border-y border-emerald-600/40 text-white scroll-mt-14 font-sans"
        >
          <div className="max-w-5xl mx-auto space-y-8">
            <div>
              <span className="font-mono text-xs text-[#3eeba3] uppercase tracking-wider font-bold block mb-2.5">
                PRO BONO TRIAL OFFER
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white m-0">
                Week-1 Pro Bono Trial Deliverable
              </h2>
              <p className="text-emerald-100/85 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed m-0">
                Before any interview, greenlight this trial deliverable and I&apos;ll send over the finished draft PRs next week, no strings.
              </p>
            </div>

            <div className="rounded-lg p-6 border bg-emerald-900/80 border-[#3eeba3] shadow-[0_0_20px_rgba(62,235,163,0.28)] ring-1 ring-[#3eeba3] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#3eeba3] font-bold uppercase">
                  Pro Bono Trial Scope
                </span>
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-[#3eeba3]/15 text-[#3eeba3] border border-[#3eeba3]/40 font-semibold">
                  Ships next week
                </span>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white m-0">
                  Jules/Gemini, Env-as-Code &amp; Comparisons
                </h3>
                <p className="text-emerald-100/90 text-sm mt-2 leading-relaxed m-0">
                  Update <code className="text-[#3eeba3]">/resources/jules-alternatives</code> for cloud <code className="text-[#3eeba3]">agy</code>, draft <code className="text-[#3eeba3]">docs/migrate/jules</code> with YAML Env Config as Code, refresh <code className="text-[#3eeba3]">/llm-info</code>, and ship standalone <code className="text-[#3eeba3]">vs-boxes-dev</code> &amp; <code className="text-[#3eeba3]">vs-murmur</code> comparison pages (plus a secondary infrastructure comparison covering Northflank).
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                {[
                  {
                    label: "01 · Jules Fix",
                    text: "Updated /resources/jules-alternatives for cloud agy",
                  },
                  {
                    label: "02 · Migration Guide",
                    text: "docs/migrate/jules + YAML Env Config as Code",
                  },
                  {
                    label: "03 · GEO Refresh",
                    text: "/llm-info updated for recent launches",
                  },
                  {
                    label: "04 · Comparisons",
                    text: "Standalone vs-boxes-dev & vs-murmur (+ Northflank)",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded bg-[#03200f]/90 border border-emerald-700/50 p-3 space-y-1"
                  >
                    <div className="font-mono text-[11px] font-bold text-[#3eeba3] uppercase">
                      {item.label}
                    </div>
                    <div className="text-xs text-emerald-100/85 leading-snug">
                      {item.text}
                    </div>
                  </div>
                ))}
              </div>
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
                  <CopyButton text={PRO_BONO_TRIAL_NOTE} label="Copy Note" />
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
                {PRO_BONO_TRIAL_NOTE}
              </div>
            </div>

            <div className="pt-5 border-t border-emerald-700/40 space-y-4">
              <p className="text-xs sm:text-[13px] text-emerald-100/80 italic leading-relaxed m-0">
                PS: every time I thought this note was finished, you shipped Mobile v2 (Nov 12), Manager texting (Nov 18), or Antigravity (Nov 24) and dated half my drafts. Trying to do growth for a team that ships that fast is why I&rsquo;m pitching.
              </p>

              <div className="w-full rounded-lg bg-[#03200f]/90 border border-emerald-700/50 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded bg-[#052e16] border border-emerald-700/60 flex items-center justify-center shrink-0">
                    <ReplicasLogo className="w-4 h-4" />
                  </div>
                  <p className="text-xs sm:text-[13px] text-emerald-100/90 font-sans m-0">
                    Built by <strong className="text-white font-semibold">Alex Job A.</strong> (
                    <a
                      href="mailto:alexjoba.dev@gmail.com"
                      className="text-emerald-200 hover:text-white underline decoration-emerald-500/50 underline-offset-2 transition-colors"
                    >
                      alexjoba.dev@gmail.com
                    </a>
                    ) with the help of{" "}
                    <a
                      href="https://replicas.dev/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#3eeba3] hover:text-white underline decoration-[#3eeba3]/50 underline-offset-2 font-semibold transition-colors"
                    >
                      Replicas
                    </a>
                    .
                  </p>
                </div>

                <a
                  href="https://replicas.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-[#3eeba3] hover:text-white transition-colors shrink-0 no-underline"
                >
                  <span>replicas.dev</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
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
