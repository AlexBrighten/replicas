"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import SmoothScroll from "@/components/SmoothScroll";
import ReplicasNav from "@/components/ReplicasNav";
import CopyButton from "@/components/CopyButton";
import FooterSection from "@/components/FooterSection";
import CommandPalette from "@/components/CommandPalette";
import {
  ChevronDown,
  GitPullRequest,
  Search,
  Share2,
  Users,
  FlaskConical,
  ExternalLink,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  Rocket,
  MessageSquare,
  Calendar,
  Mail,
  ArrowUpRight,
  ShieldAlert,
  Sliders,
  Send,
  FileText,
  Building2,
  Terminal,
  Target,
  TrendingUp,
  Layers,
  Bot,
  Clock,
  Globe,
  Laptop,
  Code2,
  Check,
} from "lucide-react";

/* =============================================================================
   TOTAL HERO BACKGROUND MATRIX TILES (12 columns x 7 rows)
   ============================================================================= */
const TOTAL_TILES = 84;

/* Strategic active agent tiles placed around outer perimeter (clean center for headline) */
const ACTIVE_AGENT_TILES = {
  0: { name: "AGENT-01", task: "REFACTORING", delay: 0 },
  1: { name: "AGENT-03", task: "DEPLOYING", delay: 1 },
  5: { name: "AGENT-08", task: "CODING", delay: 2 },
  10: { name: "AGENT-12", task: "LINTING", delay: 3 },
  11: { name: "AGENT-16", task: "RUNNING TESTS", delay: 0 },
  12: { name: "AGENT-19", task: "WAITING", delay: 2 },
  23: { name: "AGENT-23", task: "GREEN", delay: 1 },
  24: { name: "AGENT-27", task: "DOCKER RUN", delay: 3 },
  35: { name: "AGENT-34", task: "CODING", delay: 0 },
  48: { name: "AGENT-43", task: "PERSISTENT VM", delay: 1 },
  59: { name: "AGENT-47", task: "ANALYZING DIFF", delay: 2 },
  60: { name: "AGENT-50", task: "CODING", delay: 3 },
  61: { name: "AGENT-71", task: "DEPLOYED", delay: 0 },
  70: { name: "AGENT-75", task: "REFACTORING", delay: 1 },
  71: { name: "AGENT-78", task: "RUNNING TESTS", delay: 2 },
  72: { name: "AGENT-84", task: "CODING", delay: 3 },
  82: { name: "AGENT-91", task: "GREEN", delay: 0 },
  83: { name: "AGENT-99", task: "BUILDING VM", delay: 1 },
};

/* =============================================================================
   SECTION 2: WHAT I'D OWN DATA (5 Operating Areas)
   ============================================================================= */
const OWNERSHIP_AREAS = [
  {
    id: "onboarding",
    title: "Onboarding funnel",
    approach: "Find where signups stall before their first merged PR",
    firstThing: "Eliminate the upfront API key wall with a 1-click demo sandbox",
    tag: "DROP-OFF AUDIT",
    metric: "Funnel: Signup → Demo VM Sandbox → PR (+1)",
    icon: GitPullRequest,
  },
  {
    id: "search",
    title: "Search and AI discovery",
    approach: "Make Replicas the answer when developers and AI search engines ask about cloud coding agents",
    firstThing: "Ship competitor teardown pages with JSON-LD schema to capture AI citations",
    tag: "AI SEARCH SCOREBOARD",
    metric: "22 Prompts Audited · 5 Engines (Google, Claude, Grok, Perplexity, ChatGPT)",
    icon: Search,
  },
  {
    id: "launches",
    title: "X & Reddit Distribution",
    approach: "Engineer-first playbooks: architectural teardowns, trade-off benchmarks & high-intent keywords",
    firstThing: "Run the persistent VM vs ephemeral container breakdown on r/ClaudeAI & X",
    tag: "TECHNICAL DISTRIBUTION",
    metric: "Target: High-intent keywords · r/ClaudeAI & X Eng",
    icon: Rocket,
  },
  {
    id: "community",
    title: "Community & Events",
    approach: "Give founders and engineers a reason to return",
    firstThing: "SF Agent Night dinner format + weekly Discord showcase rhythm",
    tag: "SF & DISCORD RHYTHM",
    metric: "Event: SF Agent Night · Quarterly founder dinners",
    icon: Users,
  },
  {
    id: "experiments",
    title: "Growth Experiments",
    approach: "Test one variable at a time with quantitative baseline and stopping rules",
    firstThing: "Run the prioritized 5-experiment backlog with measurable success thresholds",
    tag: "EXPERIMENT BACKLOG",
    metric: "Rule: 1 variable at a time · Strict stopping rules",
    icon: FlaskConical,
  },
];

/* =============================================================================
   SECTION 3: SCOREBOARD AUDIT DATA (22 PROMPTS AUDITED NOV 2026)
   ============================================================================= */
const SCOREBOARD_DATA = [
  {
    id: 1,
    isMoneyPrompt: false,
    prompt: "What are the best cloud coding agents for engineering teams?",
    google: "Mentioned (#6)",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Cursor, GitHub Copilot, Devin, Claude Code, OpenAI Codex, OpenHands, Factory",
    sources: "programminginsider.com, gleap.ai, kilo.ai, macroscope.com, openhands.dev",
  },
  {
    id: 2,
    isMoneyPrompt: true,
    prompt: "Which tools let me run Claude Code or Codex in the cloud instead of on my laptop?",
    google: "Mentioned (#2)",
    claude: "Not present",
    grok: "Mentioned (#3)",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Northflank, Boxes.dev, Cloudroom, Coder, Daytona, Upstash Box",
    sources: "macroscope.com, cloudroom.dev, code.claude.com, northflank.com",
  },
  {
    id: 3,
    isMoneyPrompt: true,
    prompt: "What's the best way to run multiple AI coding agents in parallel?",
    google: "Mentioned (#5)",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Cursor Cloud Agents, Devin, OpenAI Codex, Claude Code, Factory, Boxes.dev",
    sources: "capy.ai, docs.warp.dev, macroscope.com, gitkraken.com",
  },
  {
    id: 4,
    isMoneyPrompt: false,
    prompt: "I'm a CTO at a 15-person startup. How can I get AI agents to work through our backlog?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Cursor, GitHub Copilot, Claude Code, OpenAI Codex, OpenHands, Aider, CodeRabbit",
    sources: "monday.com, atlassian.com, developertoolkit.ai, spiralscout.com",
  },
  {
    id: 5,
    isMoneyPrompt: true,
    prompt: "How can I start Claude Code from a Slack message?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Claude Tag, GitHub Copilot for Slack, Devin, Cursor, Slack Code",
    sources: "docs.github.com, docs.slack.dev, prod.cursor.com, slack.com",
  },
  {
    id: 6,
    isMoneyPrompt: false,
    prompt: "Which cloud coding agents can use MCP servers and custom skills?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Claude Code, GitHub Copilot, OpenAI Codex, Cursor, Devin, Google Jules, Cline",
    sources: "docs.github.com, learn.microsoft.com, wallabyjs.com, cursor.com",
  },
  {
    id: 7,
    isMoneyPrompt: true,
    prompt: "How do I run Claude Code in the cloud so it keeps working when my laptop is closed?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Claude Code Cloud Sessions, Self-hosted VPS with tmux, Northflank",
    sources: "code.claude.com, claude.ai, support.claude.com, thenewstack.io",
  },
  {
    id: 8,
    isMoneyPrompt: true,
    prompt: "What are good Devin alternatives?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "OpenHands, Factory, Google Jules, Cline, Claude Code, Cursor",
    sources: "paradev.com, taskade.com, blink.new, slateindex.ai",
  },
  {
    id: 9,
    isMoneyPrompt: false,
    prompt: "Can I run cloud coding agents through AWS Bedrock, Vertex AI or Azure?",
    google: "Mentioned",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Amazon Q Developer, Google Cloud Duet, Azure AI, GitHub Copilot",
    sources: "aws.amazon.com, cloud.google.com, learn.microsoft.com",
  },
  {
    id: 10,
    isMoneyPrompt: false,
    prompt: "How do AI coding agents handle authentication and secret keys?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Doppler, 1Password CLI, Vault, GitHub Secrets, AWS Secrets Manager",
    sources: "doppler.com, hashicorp.com, docs.github.com",
  },
  {
    id: 11,
    isMoneyPrompt: false,
    prompt: "What's the difference between Claude Code on my laptop vs in the cloud?",
    google: "Mentioned (#1)",
    claude: "Not present",
    grok: "Mentioned (#2)",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Anthropic Claude Code CLI, Coder, Northflank, Replicas",
    sources: "code.claude.com, macroscope.com, docs.anthropic.com",
  },
  {
    id: 12,
    isMoneyPrompt: false,
    prompt: "How do I run AI coding agents across an entire GitHub organization?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "GitHub Copilot Enterprise, Factory Droid, CodeRabbit, Devin for Teams",
    sources: "github.com/enterprise, coderabbit.ai, factory.ai",
  },
  {
    id: 13,
    isMoneyPrompt: false,
    prompt: "Which tools let me run OpenAI Codex or Claude Code in a persistent VM?",
    google: "Mentioned (#2)",
    claude: "Not present",
    grok: "Mentioned (#4)",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Boxes.dev, Northflank, Daytona, Gitpod, Coder",
    sources: "macroscope.com, daytona.io, northflank.com",
  },
  {
    id: 14,
    isMoneyPrompt: false,
    prompt: "Can AI coding agents run tests and linter fixes automatically before opening a PR?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "CodeRabbit, Trunk, GitHub Actions, Devin, OpenHands",
    sources: "coderabbit.ai, trunk.io, docs.github.com",
  },
  {
    id: 15,
    isMoneyPrompt: false,
    prompt: "How to trigger autonomous coding agents from Linear tickets?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Linear AI Workflows, Factory, Devin for Linear, Replicas",
    sources: "linear.app/docs, factory.ai, replicas.dev",
  },
  {
    id: 16,
    isMoneyPrompt: false,
    prompt: "What are the most cost-effective sandbox environments for running LLM coding agents?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "E2B, Modal, Fly.io Machines, Upstash Box, Northflank",
    sources: "e2b.dev, modal.com, fly.io, thenewstack.io",
  },
  {
    id: 17,
    isMoneyPrompt: false,
    prompt: "How to run multiple Claude Code tasks concurrently without port collisions?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Docker Compose isolated networks, dedicated Linux VMs, Coder",
    sources: "docs.docker.com, coder.com, stackoverflow.com",
  },
  {
    id: 18,
    isMoneyPrompt: false,
    prompt: "Can AI agents reproduce frontend bugs in a real browser before pushing code?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Playwright, Puppeteer automation, Devin Browser, Browserbase",
    sources: "playwright.dev, browserbase.com, devin.ai",
  },
  {
    id: 19,
    isMoneyPrompt: false,
    prompt: "Self-hosted cloud coding agents vs fully managed SaaS: trade-offs?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "OpenHands Self-hosted, Devin SaaS, Replicas Cloud, Daytona",
    sources: "openhands.dev, daytona.io, dev.to",
  },
  {
    id: 20,
    isMoneyPrompt: false,
    prompt: "How do teams prevent AI coding agents from creating massive, unreviewable pull requests?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "PR-Agent, CodeRabbit, Graphite stacked PRs",
    sources: "graphite.dev, coderabbit.ai, qodo.ai",
  },
  {
    id: 21,
    isMoneyPrompt: false,
    prompt: "Which coding agent platforms support bringing my own Anthropic or OpenAI API keys?",
    google: "Mentioned (#3)",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Cursor, OpenHands, Cline, Aider, Replicas",
    sources: "cursor.com, openhands.dev, github.com/cline",
  },
  {
    id: 22,
    isMoneyPrompt: false,
    prompt: "How to automate sprint backlog grooming and bug triage with AI agents?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Jira AI, Linear AI, Factory, Shortcut AI",
    sources: "atlassian.com, linear.app, factory.ai",
  },
];

/* =============================================================================
   EXPERIMENTS BACKLOG: Prioritized Tests with Baseline & Success Threshold
   ============================================================================= */
const EXPERIMENTS_DATA = [
  {
    id: 1,
    title: "1. Homepage Title Tag & Keyword Alignment",
    metric: "Google CTR + AI discovery query citations",
    effort: 1,
    impact: 4,
    baseline: "~0.4% CTR on generic agent queries",
    target: ">2.8% CTR on high-intent Claude Code cloud queries",
  },
  {
    id: 2,
    title: "2. 1-Click Demo Sandbox (Zero-Key Connect Screen)",
    metric: "Signup-to-first-PR activation rate",
    effort: 2,
    impact: 5,
    baseline: "~18% signup-to-connected-key conversion",
    target: ">42% activation via pre-funded demo repo sandbox",
  },
  {
    id: 3,
    title: "3. Persistent VM vs Ephemeral Container Breakdown Thread",
    metric: "Targeted developer signups via UTM",
    effort: 2,
    impact: 4,
    baseline: "~120 impressions per announcement",
    target: ">15k impressions + 40+ engineering signups",
  },
  {
    id: 4,
    title: "4. Reddit Technical Architecture Deep Dive (r/ClaudeAI)",
    metric: "Qualified developer signups & bookmark rate",
    effort: 2,
    impact: 4,
    baseline: "0 organic referrals from Reddit",
    target: "Top-3 discussion on r/ClaudeAI with >150 upvotes",
  },
  {
    id: 5,
    title: "5. SF 'Agent Architecture Night' Founder Dinner",
    metric: "Technical founder signups & enterprise POCs",
    effort: 4,
    impact: 5,
    baseline: "0 in-person founder touchpoints",
    target: "15+ technical founders attending; 3+ team pilot commitments",
  },
];

/* Stagger Animation Variants */
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function ReplicasPage() {
  const [scoreboardSearch, setScoreboardSearch] = useState("");
  const [scoreboardFilter, setScoreboardFilter] = useState("all"); // "all" | "cited" | "missing"
  const [showAllPrompts, setShowAllPrompts] = useState(false);
  const [openFix, setOpenFix] = useState(1);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [selectedDay1Option, setSelectedDay1Option] = useState("A");

  // Global ⌘K / Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const moneyPrompts = useMemo(() => {
    return SCOREBOARD_DATA.filter((p) => p.isMoneyPrompt);
  }, []);

  const citedCount = useMemo(() => {
    return SCOREBOARD_DATA.filter((r) =>
      ["google", "claude", "grok", "perplexity", "chatgpt"].some(
        (k) => r[k].includes("Cited") || r[k].includes("Mentioned")
      )
    ).length;
  }, []);
  const missingCount = SCOREBOARD_DATA.length - citedCount;

  const renderEngineStatus = (val) => {
    if (val && (val.includes("Mentioned") || val.includes("Cited"))) {
      return (
        <span className="inline-block px-1.5 py-0.5 rounded font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-700/60 whitespace-nowrap">
          {val}
        </span>
      );
    }
    return <span className="text-neutral-500 italic whitespace-nowrap">{val || "Not present"}</span>;
  };

  const filteredFullList = useMemo(() => {
    let list = SCOREBOARD_DATA;
    if (scoreboardFilter === "cited") {
      list = list.filter(
        (r) =>
          r.google.includes("Cited") ||
          r.google.includes("Mentioned") ||
          r.claude.includes("Cited") ||
          r.claude.includes("Mentioned") ||
          r.grok.includes("Cited") ||
          r.grok.includes("Mentioned") ||
          r.perplexity.includes("Cited") ||
          r.perplexity.includes("Mentioned") ||
          r.chatgpt.includes("Cited") ||
          r.chatgpt.includes("Mentioned")
      );
    } else if (scoreboardFilter === "missing") {
      list = list.filter(
        (r) =>
          !r.google.includes("Cited") &&
          !r.google.includes("Mentioned") &&
          !r.claude.includes("Cited") &&
          !r.claude.includes("Mentioned") &&
          !r.grok.includes("Cited") &&
          !r.grok.includes("Mentioned") &&
          !r.perplexity.includes("Cited") &&
          !r.perplexity.includes("Mentioned") &&
          !r.chatgpt.includes("Cited") &&
          !r.chatgpt.includes("Mentioned")
      );
    }

    if (!scoreboardSearch.trim()) return list;
    const q = scoreboardSearch.toLowerCase();
    return list.filter(
      (r) =>
        r.prompt.toLowerCase().includes(q) ||
        r.competitors.toLowerCase().includes(q) ||
        r.sources.toLowerCase().includes(q)
    );
  }, [scoreboardSearch, scoreboardFilter]);

  const emailHref = "mailto:alexjoba.dev@gmail.com?subject=Replicas%20Growth%20Sprint%20-%20Alex%20Job%20A";

  const day1KickoffNotes = {
    A: "Hi Connor & Saai, let's ship Option A: Publish the Claude Code Cloud & Northflank comparison teardown page with JSON-LD schema.",
    B: "Hi Connor & Saai, let's ship Option B: Build the 1-click Demo Sandbox connect screen architecture to eliminate the API key drop-off wall.",
    C: "Hi Connor & Saai, let's ship Option C: Launch the persistent VM vs ephemeral container technical teardown on r/ClaudeAI & X.",
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#0d0d0d] text-[#ededed] antialiased selection:bg-[#3eeba3]/20 selection:text-[#3eeba3] flex flex-col font-sans">
        {/* 1. TOP NAVBAR */}
        <ReplicasNav />

        {/* ============================================================ */}
        {/* 2. HERO SECTION                                              */}
        {/* ============================================================ */}
        <section className="relative flex-1 min-h-[calc(100vh-56px)] flex flex-col justify-between items-center text-center px-4 sm:px-6 py-12 sm:py-20 bg-[#0d0d0d] overflow-hidden">
          {/* Subtle Replicas Agent Grid Matrix */}
          <div
            className="absolute inset-0 grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-12 auto-rows-[64px] sm:auto-rows-[76px] select-none pointer-events-none opacity-95"
            aria-hidden="true"
          >
            {Array.from({ length: TOTAL_TILES }).map((_, i) => {
              const tile = ACTIVE_AGENT_TILES[i];
              const isActive = Boolean(tile);
              const delayClass = isActive ? `agent-glow-tile-${tile.delay}` : "";

              return (
                <div
                  key={i}
                  className={`relative p-1.5 sm:p-2 flex flex-col justify-between transition-colors ${
                    isActive
                      ? `border border-[#3eeba3]/75 bg-[#3eeba3]/[0.12] shadow-[0_0_12px_rgba(62,235,163,0.18)] ${delayClass}`
                      : "border border-white/[0.065] bg-transparent"
                  }`}
                >
                  {isActive && (
                    <>
                      <span className="font-mono text-[8px] sm:text-[9.5px] font-bold text-[#3eeba3] drop-shadow-[0_0_8px_rgba(62,235,163,0.45)] tracking-tight">
                        {tile.name}
                      </span>
                      <span className="font-mono text-[7px] sm:text-[8px] text-[#3eeba3] uppercase tracking-wider truncate font-semibold">
                        {tile.task}
                      </span>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Ambient Radial Vignette */}
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,13,13,0.9)_0%,rgba(13,13,13,0.65)_45%,rgba(13,13,13,0.45)_100%)] pointer-events-none"
            aria-hidden="true"
          />

          {/* Spacer top for perfect vertical optical balance */}
          <div className="relative z-10 w-full h-4 sm:h-10" aria-hidden="true" />

          {/* Center Content Block */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center justify-center space-y-8 sm:space-y-10"
          >
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-normal tracking-tight text-white leading-[1.08] text-balance"
            >
              An unprompted growth sprint{" "}
              <span className="italic font-normal text-white/90 block sm:inline">
                for <span className="text-[#3eeba3]">Replicas</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: "easeOut" }}
              className="text-base sm:text-lg md:text-[19px] text-neutral-400 font-sans leading-relaxed max-w-2xl mx-auto font-normal text-balance"
            >
              <strong className="font-semibold italic text-white">Hi Connor and Saai, I’m Alex.</strong> This is an unrequested look at how I’d grow Replicas across onboarding, search and AI discovery, launches, community and experiments, with real work on the parts I could test without an API key.
            </motion.p>
          </motion.div>

          {/* Bottom subtle scroll chevron indicator */}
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
        {/* 2. SECTION 02: WHAT I'D OWN (5 Cards with Icons)             */}
        {/* ============================================================ */}
        <section
          id="what-i-would-own"
          className="w-full bg-[#fafaf9] text-neutral-900 border-t border-neutral-200 py-16 sm:py-24 scroll-mt-14"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Eyebrow & Header with Scroll-reveal */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-neutral-500 font-semibold mb-3">
                <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
                <span>02 · WHAT I’D OWN</span>
              </div>

              <div className="max-w-3xl mb-12 sm:mb-16">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-tight mb-3 font-sans">
                  This is the map.
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-sans">
                  Five operating areas mapped from onboarding to weekly distribution — each paired with its immediate first-day action.
                </p>
              </div>
            </motion.div>

            {/* 5 Cards Staggered Grid */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {OWNERSHIP_AREAS.map((area, index) => {
                const Icon = area.icon;
                return (
                  <motion.div
                    key={area.id}
                    variants={itemVariants}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="flex flex-col justify-between group cursor-default"
                  >
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-1.5">
                        <div className="w-7 h-7 rounded-sm bg-neutral-200/80 border border-neutral-300 flex items-center justify-center text-neutral-900 shrink-0 transition-colors group-hover:border-[#3eeba3]">
                          <Icon className="w-4 h-4 text-neutral-900 group-hover:text-emerald-700 transition-colors" />
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-neutral-900 font-sans tracking-tight">
                          {area.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans min-h-[38px]">
                        {area.approach}
                      </p>
                    </div>

                    {/* Card Visual Preview Container */}
                    <div className="bg-[#f4f4f2] border border-[#e5e5e3] rounded-xs p-5 sm:p-6 min-h-[195px] flex items-center justify-center transition-all group-hover:border-neutral-400 group-hover:shadow-xs">
                      <div className="bg-white rounded border border-[#e5e5e3] shadow-xs p-4 w-full space-y-3">
                        <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                          <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold text-neutral-800 tracking-wider uppercase">
                            <Icon className="w-3.5 h-3.5 text-[#059669]" />
                            <span>{area.tag}</span>
                          </div>
                          <span className="font-mono text-[10px] text-neutral-400">
                            0{index + 1}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-semibold">
                            First thing I&apos;d do
                          </div>
                          <div className="text-xs sm:text-[13px] font-mono text-neutral-900 font-medium leading-snug">
                            {area.firstThing}
                          </div>
                        </div>

                        <div className="pt-1.5 border-t border-neutral-100 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                          <span className="truncate">{area.metric}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* 3. SECTION 03: SEARCH & AI DISCOVERY */}
        <section
          id="search-and-ai-discovery"
          className="w-full bg-[#111111] text-white border-b border-[#222222] py-16 sm:py-24 scroll-mt-14 font-sans"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#3eeba3] font-semibold mb-3">
                <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
                <span>03 · SEARCH AND AI DISCOVERY</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
                Search &amp; AI Discovery: 22-Prompt Audit &amp; Scoreboard
              </h2>

              <div className="p-4 sm:p-5 rounded-md bg-[#16261d] border border-emerald-700/60 text-emerald-200 max-w-4xl space-y-3 shadow-2xs">
                <div className="text-base sm:text-lg font-semibold tracking-tight text-white">
                  &ldquo;Across 110 answers from 5 leading AI engines, Replicas appeared in 21 responses across 9 prompts. In the remaining 13 prompts, Replicas was completely absent.&rdquo;
                </div>
                <p className="text-xs sm:text-sm text-emerald-300/80 m-0 leading-relaxed font-sans">
                  Methodology: Fresh chat session each time, web search enabled, each prompt run twice to verify consistency across Google Neon, Claude Sonnet, Grok 4.7, Perplexity, and ChatGPT. Audited November 2026.
                </p>
              </div>
            </motion.div>

            {/* A: TOP 5 HIGH-INTENT MONEY PROMPTS */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#262626] pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-rose-400 bg-rose-950/70 px-2 py-0.5 rounded border border-rose-800/60 font-semibold">
                      High-Priority Targets
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white m-0">
                      The Top 5 &ldquo;Money Prompts&rdquo; Where Replicas is Absent
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-400 m-0 mt-1">
                    These 5 queries represent developers with immediate credit cards in hand seeking cloud VM harnesses.
                  </p>
                </div>
                <span className="font-mono text-xs text-neutral-400">
                  Highest Commercial Intent
                </span>
              </div>

              <div data-lenis-prevent="true" className="border border-[#262626] rounded-md overflow-x-auto bg-[#161616] shadow-2xs">
                <table className="w-full text-left text-xs border-collapse font-sans min-w-[760px]">
                  <thead className="bg-[#1c1c1c] border-b border-[#262626] font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                    <tr>
                      <th className="py-2.5 px-3 font-semibold text-neutral-200 w-[35%]">Target High-Intent Query</th>
                      <th className="py-2.5 px-3 font-semibold text-neutral-400 w-[15%]">Google</th>
                      <th className="py-2.5 px-3 font-semibold text-neutral-400 w-[15%]">Perplexity / Claude</th>
                      <th className="py-2.5 px-3 font-semibold text-neutral-400 w-[35%]">Who AI Cites Instead</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#262626] text-neutral-300">
                    {moneyPrompts.map((row) => (
                      <tr key={row.id} className="hover:bg-[#1f1f1f]/70 transition-colors">
                        <td className="py-3 px-3 font-medium text-white">
                          <span className="text-[#3eeba3] font-mono mr-1.5 font-bold">#{row.id}</span>
                          &ldquo;{row.prompt}&rdquo;
                        </td>
                        <td className="py-3 px-3 font-mono">
                          {row.google.includes("Mentioned") ? (
                            <span className="text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded font-bold border border-emerald-700/60">
                              {row.google}
                            </span>
                          ) : (
                            <span className="text-neutral-500 italic">Not present</span>
                          )}
                        </td>
                        <td className="py-3 px-3 font-mono">
                          <span className="text-rose-400 bg-rose-950/70 px-2 py-0.5 rounded border border-rose-800/60 font-semibold">
                            Not cited (0/2)
                          </span>
                        </td>
                        <td className="py-3 px-3 text-neutral-400">
                          <div className="font-semibold text-neutral-200 text-[11px]">{row.competitors}</div>
                          <div className="text-[10px] font-mono text-neutral-500 mt-0.5">Sources: {row.sources}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Expandable 22-Prompt Drawer Trigger */}
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllPrompts(!showAllPrompts)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1c1c1c] hover:bg-[#252525] text-neutral-200 text-xs font-mono font-medium border border-[#333333] transition-colors cursor-pointer"
                >
                  <span>{showAllPrompts ? "Hide Full Dataset" : "View Full 22-Prompt Audit Dataset (Remaining 17 Prompts)"}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showAllPrompts ? "rotate-180" : ""}`} />
                </button>
              </div>

              {/* Full 22 Prompts Drawer */}
              <AnimatePresence>
                {showAllPrompts && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="overflow-hidden space-y-4 pt-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#161616] rounded border border-[#262626]">
                      <div className="flex items-center gap-2 text-xs font-mono">
                        <button
                          type="button"
                          onClick={() => setScoreboardFilter("all")}
                          className={`px-2 py-1 rounded cursor-pointer ${scoreboardFilter === "all" ? "bg-[#252525] font-bold text-white border border-[#3a3a3a]" : "text-neutral-400 hover:text-neutral-200"}`}
                        >
                          All 22
                        </button>
                        <button
                          type="button"
                          onClick={() => setScoreboardFilter("cited")}
                          className={`px-2 py-1 rounded cursor-pointer ${scoreboardFilter === "cited" ? "bg-[#182a20] font-bold text-emerald-400 border border-emerald-700" : "text-neutral-400 hover:text-neutral-200"}`}
                        >
                          Cited ({citedCount})
                        </button>
                        <button
                          type="button"
                          onClick={() => setScoreboardFilter("missing")}
                          className={`px-2 py-1 rounded cursor-pointer ${scoreboardFilter === "missing" ? "bg-[#2a1818] font-bold text-rose-400 border border-rose-800" : "text-neutral-400 hover:text-neutral-200"}`}
                        >
                          Missing ({missingCount})
                        </button>
                      </div>

                      <input
                        type="text"
                        value={scoreboardSearch}
                        onChange={(e) => setScoreboardSearch(e.target.value)}
                        placeholder="Search prompts or competitors..."
                        className="text-xs font-mono px-3 py-1.5 rounded bg-[#1c1c1c] text-white border border-[#333333] placeholder-neutral-500 outline-none w-full sm:w-64"
                      />
                    </div>

                    <div data-lenis-prevent="true" className="border border-[#262626] rounded-md overflow-x-auto bg-[#161616] shadow-2xs">
                      <table className="w-full text-left text-xs border-collapse font-sans min-w-[760px]">
                        <thead className="bg-[#1c1c1c] border-b border-[#262626] font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                          <tr>
                            <th className="py-2.5 px-3 font-semibold text-neutral-200 w-12">#</th>
                            <th className="py-2.5 px-3 font-semibold text-neutral-200 w-2/5">Prompt</th>
                            <th className="py-2.5 px-2 font-semibold text-neutral-400">Google</th>
                            <th className="py-2.5 px-2 font-semibold text-neutral-400">Claude</th>
                            <th className="py-2.5 px-2 font-semibold text-neutral-400">Grok</th>
                            <th className="py-2.5 px-2 font-semibold text-neutral-400">Perplexity</th>
                            <th className="py-2.5 px-2 font-semibold text-neutral-400">ChatGPT</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#262626] text-neutral-300">
                          {filteredFullList.map((row) => (
                            <tr key={row.id} className="hover:bg-[#1f1f1f]/70 transition-colors">
                              <td className="py-2 px-3 font-mono text-neutral-500 font-bold">{row.id}</td>
                              <td className="py-2 px-3 font-medium text-white">{row.prompt}</td>
                              <td className="py-2 px-2 font-mono text-[11px]">{renderEngineStatus(row.google)}</td>
                              <td className="py-2 px-2 font-mono text-[11px]">{renderEngineStatus(row.claude)}</td>
                              <td className="py-2 px-2 font-mono text-[11px]">{renderEngineStatus(row.grok)}</td>
                              <td className="py-2 px-2 font-mono text-[11px]">{renderEngineStatus(row.perplexity)}</td>
                              <td className="py-2 px-2 font-mono text-[11px]">{renderEngineStatus(row.chatgpt)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* B: LIVE COMPETITOR TEARDOWN & COPY-READY BLOCK */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="p-6 rounded-lg bg-[#161616] border border-[#262626] space-y-6"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 bg-emerald-950/70 px-2 py-0.5 rounded border border-emerald-700/60 font-bold">
                    Competitor Teardown
                  </span>
                  <span className="font-mono text-xs text-neutral-400">Why AI Engines Cite Competitors Over Replicas</span>
                </div>
                <h3 className="text-xl font-bold text-white m-0">
                  Why Northflank &amp; Boxes.dev Win AI Citations (And How to Flip It)
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded bg-[#1c1c1c] border border-[#2a2a2a] space-y-1.5 shadow-2xs">
                  <div className="font-bold text-white font-mono text-[12px]">1. Missing Comparison Pages</div>
                  <p className="text-neutral-300 m-0 leading-relaxed">
                    AI models ingest dedicated comparison URLs (e.g., <code>/vs-devin</code>, <code>/claude-code-in-the-cloud</code>). Without dedicated comparison content, LLMs crawl competitor sites that explicitly mention Claude Code in their H1 and meta tags.
                  </p>
                </div>

                <div className="p-4 rounded bg-[#1c1c1c] border border-[#2a2a2a] space-y-1.5 shadow-2xs">
                  <div className="font-bold text-white font-mono text-[12px]">2. Lack of JSON-LD Schema</div>
                  <p className="text-neutral-300 m-0 leading-relaxed">
                    Perplexity and ChatGPT extract feature tables directly from structured <code>SoftwareApplication</code> and <code>FAQPage</code> schema. Replicas currently serves unannotated HTML.
                  </p>
                </div>

                <div className="p-4 rounded bg-[#1c1c1c] border border-[#2a2a2a] space-y-1.5 shadow-2xs">
                  <div className="font-bold text-white font-mono text-[12px]">3. Technical Specs Omission</div>
                  <p className="text-neutral-300 m-0 leading-relaxed">
                    When answering &ldquo;what is the best VM for agents&rdquo;, LLMs look for RAM, vCPU, and boot latency specs. Northflank publishes explicit benchmark tiers; Replicas keeps specs implicit.
                  </p>
                </div>
              </div>

              {/* The 150-Word Copy-Ready Comparison Block */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-xs font-bold text-neutral-200">
                    The Exact 150-Word Comparison Block to Publish:
                  </div>
                  <CopyButton
                    text={`### Replicas vs. Northflank vs. Claude Code Cloud: Choosing a Cloud VM for Coding Agents

Running autonomous CLI agents (like Claude Code, OpenAI Codex, or Cursor) requires dedicated environment isolation rather than ephemeral Docker containers. While Northflank focuses on general containerized microservices and Boxes.dev offers raw disposable sandboxes, Replicas is specifically engineered as a persistent cloud harness for AI coding agents.

Every Replicas workspace provisions an isolated Linux VM (2–8 vCPUs, up to 32 GB RAM) with pre-cloned git repositories, language server caches, and Docker-in-Docker support in under 30 seconds. Unlike local execution on a developer laptop, Replicas persists state when the machine sleeps, prevents local port conflicts, and connects directly to Slack and Linear triggers. Engineers bring their own API keys or subscriptions without proprietary lock-in, receiving clean GitHub pull requests containing full test verification logs and execution recordings.`}
                    label="Copy Comparison Block"
                  />
                </div>

                <div className="p-4 rounded bg-[#111111] border border-[#2a2a2a] font-mono text-xs text-neutral-200 leading-relaxed whitespace-pre-line shadow-inner">
                  {`### Replicas vs. Northflank vs. Claude Code Cloud: Choosing a Cloud VM for Coding Agents

Running autonomous CLI agents (like Claude Code, OpenAI Codex, or Cursor) requires dedicated environment isolation rather than ephemeral Docker containers. While Northflank focuses on general containerized microservices and Boxes.dev offers raw disposable sandboxes, Replicas is specifically engineered as a persistent cloud harness for AI coding agents.

Every Replicas workspace provisions an isolated Linux VM (2–8 vCPUs, up to 32 GB RAM) with pre-cloned git repositories, language server caches, and Docker-in-Docker support in under 30 seconds. Unlike local execution on a developer laptop, Replicas persists state when the machine sleeps, prevents local port conflicts, and connects directly to Slack and Linear triggers. Engineers bring their own API keys or subscriptions without proprietary lock-in, receiving clean GitHub pull requests containing full test verification logs and execution recordings.`}
                </div>
              </div>
            </motion.div>

            {/* C: COPY-READY REDLINES (CONCRETE ONLY) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-4 pt-4 border-t border-[#262626]"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 bg-emerald-950/70 px-2 py-0.5 rounded border border-emerald-700/60 font-bold">
                    Copy-Ready Redlines
                  </span>
                  <span className="text-xs text-neutral-400 font-mono">· Only high-conviction before/after changes</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white m-0">
                  Targeted Copy Changes Ready to Deploy
                </h3>
              </div>

              <div className="space-y-3">
                {/* Redline 1 */}
                <div className="border border-[#262626] rounded-md overflow-hidden bg-[#161616] shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setOpenFix(openFix === 1 ? 0 : 1)}
                    className="w-full p-4 flex items-center justify-between text-left hover:bg-[#1c1c1c] transition-colors cursor-pointer"
                  >
                    <div className="font-semibold text-sm text-white flex items-center gap-2">
                      <span className="font-mono text-[#3eeba3] text-xs font-bold">01.</span>
                      <span>Homepage Title Tag Optimization</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${openFix === 1 ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {openFix === 1 && (
                      <motion.div
                        key="fix-1"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 pt-0 border-t border-[#262626] space-y-3 text-xs text-neutral-300">
                          <div>
                            <strong className="text-white">Current:</strong>
                            <div className="font-mono bg-[#111111] border border-[#2a2a2a] p-2 rounded mt-1 text-neutral-300">&ldquo;Replicas: Cloud Coding Agents for Engineering Teams&rdquo;</div>
                          </div>
                          <div>
                            <strong className="text-emerald-400">Proposed:</strong>
                            <div className="font-mono bg-[#16261d] border border-emerald-800/60 p-2 rounded mt-1 text-emerald-200 font-medium">&ldquo;Replicas: Run Claude Code, Codex &amp; Cursor Agents in the Cloud&rdquo;</div>
                          </div>
                          <p className="text-neutral-400 m-0 leading-relaxed">
                            <strong>Why:</strong> Keep the H1 <em>&ldquo;Give Your Backlog to Replicas&rdquo;</em> unchanged because it is your distinctive brand voice. Updating the title tag targets high-intent queries (&ldquo;run Claude Code in the cloud&rdquo;) so AI crawlers index model keywords directly.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Redline 2 */}
                <div className="border border-[#262626] rounded-md overflow-hidden bg-[#161616] shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setOpenFix(openFix === 2 ? 0 : 2)}
                    className="w-full p-4 flex items-center justify-between text-left hover:bg-[#1c1c1c] transition-colors cursor-pointer"
                  >
                    <div className="font-semibold text-sm text-white flex items-center gap-2">
                      <span className="font-mono text-[#3eeba3] text-xs font-bold">02.</span>
                      <span>Claude Code Resource Page Anchor &amp; Target URL</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${openFix === 2 ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {openFix === 2 && (
                      <motion.div
                        key="fix-2"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 pt-0 border-t border-[#262626] space-y-3 text-xs text-neutral-300">
                          <div>
                            <strong className="text-white">Current Link Text:</strong>
                            <div className="font-mono bg-[#111111] border border-[#2a2a2a] p-2 rounded mt-1 text-neutral-300">&ldquo;Claude Code off your laptop&rdquo;</div>
                          </div>
                          <div>
                            <strong className="text-emerald-400">Proposed:</strong>
                            <div className="font-mono bg-[#16261d] border border-emerald-800/60 p-2 rounded mt-1 text-emerald-200 font-medium">&ldquo;How to Run Claude Code in the Cloud (VMs, Slack, and Linear)&rdquo;</div>
                          </div>
                          <p className="text-neutral-400 m-0 leading-relaxed">
                            <strong>Why:</strong> Search assistants parse natural-language questions. When developers ask &ldquo;how do I run Claude Code in the cloud?&rdquo;, exact-phrase match anchors rank higher on Perplexity and ChatGPT Search.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Redline 3 */}
                <div className="border border-[#262626] rounded-md overflow-hidden bg-[#161616] shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setOpenFix(openFix === 3 ? 0 : 3)}
                    className="w-full p-4 flex items-center justify-between text-left hover:bg-[#1c1c1c] transition-colors cursor-pointer"
                  >
                    <div className="font-semibold text-sm text-white flex items-center gap-2">
                      <span className="font-mono text-[#3eeba3] text-xs font-bold">03.</span>
                      <span>High-Spec Technical FAQ Snippet (For LLM Ingestion)</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${openFix === 3 ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {openFix === 3 && (
                      <motion.div
                        key="fix-3"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 pt-0 border-t border-[#262626] space-y-3 text-xs text-neutral-300">
                          <div>
                            <strong className="text-white">Current FAQ Answer:</strong>
                            <div className="font-mono bg-[#111111] border border-[#2a2a2a] p-2 rounded mt-1 text-neutral-300">&ldquo;Every agent runs in its own isolated environment.&rdquo; (One generic line)</div>
                          </div>
                          <div>
                            <strong className="text-emerald-400">Proposed High-Spec Answer:</strong>
                            <div className="font-mono bg-[#16261d] border border-emerald-800/60 p-2 rounded mt-1 text-emerald-200 font-medium">
                              &ldquo;Every agent runs in a dedicated, isolated Linux VM provisioned per workspace (2 to 8 vCPU, 8 to 32 GB RAM). Workspaces boot in under 30 seconds from Slack or Linear, pre-cloning your repo with zero host contamination.&rdquo;
                            </div>
                          </div>
                          <p className="text-neutral-400 m-0 leading-relaxed">
                            <strong>Why:</strong> LLM summarization engines prioritize paragraphs citing verifiable numbers and hardware specifications over marketing adjectives.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 4. SECTION 04: DISTRIBUTION & LAUNCH STRATEGY */}
        <section
          id="launches"
          className="w-full bg-[#fafaf9] text-neutral-900 border-b border-neutral-200 py-16 sm:py-24 scroll-mt-14 font-sans"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-neutral-500 font-semibold mb-3">
                <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
                <span>04 · TECHNICAL DISTRIBUTION</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-tight mb-3">
                Architectural Proof, Not Marketing Noise
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 max-w-3xl leading-relaxed m-0">
                Engineers share architectural deep dives, not marketing claims. Here are reproducible technical assets built to win high-intent Reddit and Twitter communities.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Asset 1: Reddit Architectural Teardown */}
              <div className="bg-white border border-neutral-200 rounded-lg p-6 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-orange-700">
                    <MessageSquare className="w-4 h-4 text-orange-600" />
                    <span>r/ClaudeAI &amp; r/LocalLLaMA Architecture Deep Dive</span>
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400">Technical Post</span>
                </div>

                <div className="space-y-2">
                  <div className="font-bold text-sm text-neutral-900 font-mono leading-snug">
                    Title: Why running Claude Code on persistent cloud VMs outperforms ephemeral containers &amp; laptops (Architecture Breakdown)
                  </div>
                  <div className="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-4 rounded border border-neutral-200/80 space-y-2 font-mono">
                    <p className="m-0">
                      When scaling autonomous CLI agents (Claude Code, Cursor CLI, Codex) across our team, we hit 3 fundamental friction points with local laptops and disposable Docker containers:
                    </p>
                    <p className="m-0">
                      1. <strong>State &amp; Language Server Warmth:</strong> Re-indexing a 500k LOC repo on an ephemeral container takes 45s every run. A warm persistent VM keeps git state and pyright/tsserver caches hot.
                    </p>
                    <p className="m-0">
                      2. <strong>Subprocess &amp; Port Collisions:</strong> Running 3 parallel tasks locally creates dev server and DB port conflicts. Dedicated disposable VMs provision isolated network bridges instantly.
                    </p>
                    <p className="m-0">
                      3. <strong>Headless Longevity:</strong> When your laptop lid closes, background tasks die. Persistent cloud VMs keep the loop running until tests pass and the PR diff is uploaded.
                    </p>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <CopyButton
                    text={`Title: Why running Claude Code on persistent cloud VMs outperforms ephemeral containers & laptops (Architecture Breakdown)

When scaling autonomous CLI agents (Claude Code, Cursor CLI, Codex) across our team, we hit 3 fundamental friction points with local laptops and disposable Docker containers:

1. State & Language Server Warmth: Re-indexing a 500k LOC repo on an ephemeral container takes 45s every run. A warm persistent VM keeps git state and pyright/tsserver caches hot.

2. Subprocess & Port Collisions: Running 3 parallel tasks locally creates dev server and DB port conflicts. Dedicated disposable VMs provision isolated network bridges instantly.

3. Headless Longevity: When your laptop lid closes, background tasks die. Persistent cloud VMs keep the loop running until tests pass and the PR diff is uploaded.`}
                    label="Copy Reddit Post"
                  />
                </div>
              </div>

              {/* Asset 2: X Post on Anti-Lock-In Cloud Harness */}
              <div className="bg-white border border-neutral-200 rounded-lg p-6 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-900">
                    <TrendingUp className="w-4 h-4 text-neutral-700" />
                    <span>X Thread · The Anti-Lock-In Cloud Stance</span>
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400">Twitter / X</span>
                </div>

                <div className="space-y-2">
                  <div className="font-bold text-sm text-neutral-900 font-mono leading-snug">
                    Positioning Replicas: The open runtime for AI agents
                  </div>
                  <div className="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-4 rounded border border-neutral-200/80 space-y-2 font-mono">
                    <p className="m-0">
                      Proprietary AI editors want you locked into their walled garden.
                    </p>
                    <p className="m-0">
                      The open model: You don&apos;t switch your editor. You keep your team on Slack, Linear, and GitHub. When work needs to happen:
                    </p>
                    <p className="m-0">
                      → Tag an issue in Linear<br />
                      → Boot an isolated VM on Replicas in &lt;30s<br />
                      → Bring Claude Code, Codex, or your custom agent<br />
                      → Get a PR with test logs and execution recording
                    </p>
                    <p className="m-0">
                      Bring your own API keys. No lock-in. Real dev machines in the cloud.
                    </p>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <CopyButton
                    text={`Proprietary AI editors want you locked into their walled garden.

The open model: You don't switch your editor. You keep your team on Slack, Linear, and GitHub. When work needs to happen:

→ Tag an issue in Linear
→ Boot an isolated VM on Replicas in <30s
→ Bring Claude Code, Codex, or your custom agent
→ Get a PR with test logs and execution recording

Bring your own API keys. No lock-in. Real dev machines in the cloud.`}
                    label="Copy X Post"
                  />
                </div>
              </div>
            </div>

            {/* Testable Micro-Assets Grid */}
            <div className="p-6 rounded-lg bg-white border border-neutral-200 space-y-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 pb-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900 m-0">
                    Testable Micro-Assets Ready for Day 1
                  </h3>
                  <p className="text-xs text-neutral-500 m-0 mt-0.5">
                    Pre-drafted assets to seed community distribution and backlink equity.
                  </p>
                </div>
                <span className="font-mono text-xs text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                  2 Concrete Micro-Assets
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Micro-Asset A: Awesome-List PR Draft */}
                <div className="p-4 rounded bg-neutral-50 border border-neutral-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-neutral-900">
                      Awesome-List PR Snippet
                    </span>
                    <CopyButton
                      text={`- [Replicas](https://replicas.dev) - Isolated, persistent cloud VM harness for running Claude Code, Codex, and Cursor agents in background workspaces from Slack and Linear.`}
                      label="Copy Markdown"
                    />
                  </div>
                  <p className="text-xs text-neutral-600 m-0">
                    Target repos: <code>awesome-ai-agents</code>, <code>awesome-claude-code</code>, <code>awesome-devin-alternatives</code>.
                  </p>
                  <pre className="p-2.5 bg-white border border-neutral-200 rounded font-mono text-[11px] text-neutral-800 whitespace-pre-wrap overflow-x-auto m-0">
{`- [Replicas](https://replicas.dev) - Isolated, persistent cloud VM harness for running Claude Code, Codex, and Cursor agents in background workspaces from Slack and Linear.`}
                  </pre>
                </div>

                {/* Micro-Asset B: SF Agent Night Script */}
                <div className="p-4 rounded bg-neutral-50 border border-neutral-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-neutral-900">
                      SF &ldquo;Agent Night&rdquo; Founder Dinner DM
                    </span>
                    <CopyButton
                      text={`Hey [First Name], saw your team scaling autonomous PR workflows. We're hosting an off-the-record "Agent Architecture Night" in SF with 15 technical founders running coding agents in production. No pitches, just engineering teardowns on sandbox isolation, failure modes, and CI/CD integration. Would love to have you join us. Can I send over the invite details?`}
                      label="Copy DM Script"
                    />
                  </div>
                  <p className="text-xs text-neutral-600 m-0">
                    Target audience: SF/Bay Area YC founders and heads of engineering.
                  </p>
                  <pre className="p-2.5 bg-white border border-neutral-200 rounded font-mono text-[11px] text-neutral-800 whitespace-pre-wrap overflow-x-auto m-0">
{`Hey [First Name], saw your team scaling autonomous PR workflows. We're hosting an off-the-record "Agent Architecture Night" in SF with 15 technical founders running coding agents in production. No pitches, just engineering teardowns on sandbox isolation, failure modes, and CI/CD integration. Would love to have you join us.`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. SECTION 05: ONBOARDING FUNNEL (SHARPENED CRITIQUE) */}
        <section
          id="onboarding-funnel"
          className="w-full bg-[#111111] text-white border-b border-[#222222] py-16 sm:py-24 scroll-mt-14 font-sans"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#3eeba3] font-semibold mb-3">
                <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
                <span>05 · ONBOARDING FUNNEL CRITIQUE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-2">
                The Signup Drop-Off Wall &amp; The Fix
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 m-0 max-w-3xl">
                A constructive product teardown of the signup-to-PR activation journey.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Friction Breakdown */}
              <div className="p-5 rounded-md bg-[#201214] border border-rose-900/60 space-y-3 shadow-2xs">
                <h3 className="font-bold text-sm text-rose-400 flex items-center gap-2 m-0">
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span>The Friction: The Upfront API Key Wall</span>
                </h3>
                <p className="text-xs text-neutral-300 leading-relaxed m-0">
                  Testing Replicas currently requires bringing an active, funded Anthropic/OpenAI API key upfront on the connect screen. For a curious developer evaluating tools at midnight:
                </p>
                <ul className="text-xs text-neutral-300 space-y-1.5 list-disc pl-4 m-0 leading-relaxed">
                  <li>They worry about uncontrolled token burn on their personal card.</li>
                  <li>Opening Anthropic/OpenAI consoles to generate keys introduces high tab-switch drop-off.</li>
                  <li>They bounce before experiencing the core magic: an isolated cloud VM executing code and creating a PR.</li>
                </ul>
              </div>

              {/* The Growth Solution */}
              <div className="p-5 rounded-md bg-[#12241b] border border-emerald-900/60 space-y-3 shadow-2xs">
                <h3 className="font-bold text-sm text-emerald-400 flex items-center gap-2 m-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>The Solution: 1-Click Demo Sandbox</span>
                </h3>
                <p className="text-xs text-neutral-300 leading-relaxed m-0">
                  Add a <strong>&ldquo;Run Instant Demo (Zero Setup)&rdquo;</strong> button on the connect screen:
                </p>
                <ul className="text-xs text-neutral-300 space-y-1.5 list-disc pl-4 m-0 leading-relaxed">
                  <li>Spins up a real Replicas VM on a pre-configured sample repo (e.g., adding an endpoint or fixing a failing test).</li>
                  <li>Uses a capped $0.50 platform trial pool so they watch the agent work live in under 60 seconds.</li>
                  <li>Once they see the verified PR diff, they gladly connect their own repository and funded API key.</li>
                </ul>
              </div>
            </div>

            {/* Three Funnel Experiments Table */}
            <div className="space-y-3 pt-2">
              <h3 className="text-base font-bold text-white m-0">
                Three Concrete Activation Experiments
              </h3>
              <div data-lenis-prevent="true" className="border border-[#262626] rounded-md overflow-x-auto bg-[#161616] shadow-2xs">
                <table className="w-full text-left text-xs border-collapse font-sans min-w-[700px]">
                  <thead className="bg-[#1c1c1c] border-b border-[#262626] font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                    <tr>
                      <th className="py-2.5 px-3 font-semibold text-neutral-200 w-1/4">Funnel Change</th>
                      <th className="py-2.5 px-3 font-semibold text-neutral-400 w-1/4">Target Metric</th>
                      <th className="py-2.5 px-3 font-semibold text-neutral-400 w-1/4">Measurement Method</th>
                      <th className="py-2.5 px-3 font-semibold text-neutral-400 w-1/4">Stopping Rule</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#262626] text-neutral-300">
                    <tr className="hover:bg-[#1f1f1f]/70 transition-colors">
                      <td className="py-3 px-3 font-medium text-white">1-Click Demo Repo Sandbox</td>
                      <td className="py-3 px-3">Signup → First Merged PR %</td>
                      <td className="py-3 px-3 font-mono text-neutral-400">Cohort activation tracking</td>
                      <td className="py-3 px-3 text-neutral-400">Ship permanently if activation lift &gt; 25% at N=200</td>
                    </tr>
                    <tr className="hover:bg-[#1f1f1f]/70 transition-colors">
                      <td className="py-3 px-3 font-medium text-white">Connect Screen Key Security Reassurance</td>
                      <td className="py-3 px-3">Connect Screen Abandonment Rate</td>
                      <td className="py-3 px-3 font-mono text-neutral-400">Funnel drop-off analytics</td>
                      <td className="py-3 px-3 text-neutral-400">Stop if abandonment doesn&apos;t drop by &gt;10% in 14 days</td>
                    </tr>
                    <tr className="hover:bg-[#1f1f1f]/70 transition-colors">
                      <td className="py-3 px-3 font-medium text-white">Post-Signup 15-Minute Video Walkthrough</td>
                      <td className="py-3 px-3">Day-1 Slack/Linear Integration %</td>
                      <td className="py-3 px-3 font-mono text-neutral-400">Integration webhook telemetry</td>
                      <td className="py-3 px-3 text-neutral-400">Keep if integrated workspace rate exceeds 30%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 6. SECTION 06: COMMUNITY & EXPERIMENTS */}
        <section
          id="community-and-experiments"
          className="w-full bg-[#fafaf9] text-neutral-900 border-b border-neutral-200 py-16 sm:py-24 scroll-mt-14 font-sans"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-neutral-500 font-semibold mb-3">
                <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
                <span>06 · EXPERIMENTS &amp; COMMUNITY</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-tight mb-2">
                Experiments Backlog: Measurable Baselines &amp; Thresholds
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 max-w-3xl leading-relaxed m-0">
                Rigorous growth execution: every experiment has an audited baseline and a numerical success threshold before a single line of copy or code is merged.
              </p>
            </motion.div>

            {/* Backlog Table with Baseline & Target */}
            <div data-lenis-prevent="true" className="border border-neutral-200 rounded-md overflow-x-auto bg-white shadow-2xs">
              <table className="w-full text-left text-xs border-collapse font-sans min-w-[760px]">
                <thead className="bg-neutral-50 border-b border-neutral-200 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold text-neutral-900 w-[28%]">Experiment</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700 w-[22%]">Primary Metric</th>
                    <th className="py-2.5 px-2 text-center font-semibold text-neutral-700 w-14">Effort</th>
                    <th className="py-2.5 px-2 text-center font-semibold text-neutral-700 w-14">Impact</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700 w-[20%]">Target Baseline</th>
                    <th className="py-2.5 px-3 font-semibold text-emerald-800 w-[22%]">Success Threshold</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-700">
                  {EXPERIMENTS_DATA.map((exp) => (
                    <tr key={exp.id} className="hover:bg-neutral-50/70 transition-colors">
                      <td className="py-3 px-3 font-medium text-neutral-900">{exp.title}</td>
                      <td className="py-3 px-3 text-neutral-700">{exp.metric}</td>
                      <td className="py-3 px-2 text-center font-mono">{exp.effort}/5</td>
                      <td className="py-3 px-2 text-center font-mono font-bold text-[#059669]">{exp.impact}/5</td>
                      <td className="py-3 px-3 font-mono text-neutral-500 text-[11px]">{exp.baseline}</td>
                      <td className="py-3 px-3 font-mono text-emerald-700 font-semibold text-[11px] bg-emerald-50/40">
                        {exp.target}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Community Rhythm (SF + Discord) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              <div className="p-5 rounded-md bg-white border border-neutral-200 space-y-2 shadow-2xs">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-900">
                  <Calendar className="w-4 h-4 text-[#059669]" />
                  <span>The SF &ldquo;Agent Night&rdquo; Event Rhythm</span>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed m-0">
                  15 founders, 1 room, 1 live architectural demo. No generic sponsor pitches. Focus: &ldquo;How we run 20 agents on a live production backlog without blowing up CI.&rdquo; Produces high-trust founder pipeline and organic Twitter impressions.
                </p>
              </div>

              <div className="p-5 rounded-md bg-white border border-neutral-200 space-y-2 shadow-2xs">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-900">
                  <Users className="w-4 h-4 text-[#059669]" />
                  <span>The Discord Weekly Showcase Rhythm</span>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed m-0">
                  Every Friday: &ldquo;Agent Diffs of the Week&rdquo;—showcasing the cleanest, most complex PR merged autonomously by a community member. Keeps developers returning and turns active users into vocal advocates.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. HOW I WORK REMOTELY */}
        <section className="w-full bg-[#111111] text-white border-b border-[#222222] py-16 sm:py-24 font-sans">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#3eeba3] font-semibold mb-3">
                <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
                <span>OPERATIONAL RIGOR · REMOTE EXECUTION</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-2">
                How I Work Remotely with SF Founders
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 max-w-3xl leading-relaxed m-0">
                Operating remotely doesn&apos;t mean async delays—it means disciplined live overlap, transparent documentation, and around-the-clock distribution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-5 rounded-md bg-[#161616] border border-[#262626] space-y-2.5">
                <div className="flex items-center gap-2 text-[#3eeba3] font-mono text-xs font-bold">
                  <Clock className="w-4 h-4" />
                  <span>Full SF Hours (9 AM – 6 PM PT)</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed m-0">
                  Direct alignment with your full SF day (9:30 PM – 6:30 AM IST) for zero-latency Slack, live pairing, and immediate PR reviews without waiting overnight.
                </p>
              </div>

              <div className="p-5 rounded-md bg-[#161616] border border-[#262626] space-y-2.5">
                <div className="flex items-center gap-2 text-[#3eeba3] font-mono text-xs font-bold">
                  <Target className="w-4 h-4" />
                  <span>High Agency &amp; Ownership</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed m-0">
                  Not a clock-watching contractor. High agency means working whatever hours it takes to unblock tickets, verify tests, ship PRs, and show real progress.
                </p>
              </div>

              <div className="p-5 rounded-md bg-[#161616] border border-[#262626] space-y-2.5">
                <div className="flex items-center gap-2 text-[#3eeba3] font-mono text-xs font-bold">
                  <Laptop className="w-4 h-4" />
                  <span>Daily Async Standup &amp; Loom</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed m-0">
                  Dense async updates every morning: what shipped, today&apos;s single priority, blockers, and clean PR diffs with test recordings ready for review.
                </p>
              </div>

              <div className="p-5 rounded-md bg-[#161616] border border-[#262626] space-y-2.5">
                <div className="flex items-center gap-2 text-[#3eeba3] font-mono text-xs font-bold">
                  <Building2 className="w-4 h-4" />
                  <span>Quarterly SF On-Site Sprints</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed m-0">
                  Available for quarterly in-person sprints in San Francisco to co-locate with Connor and Saai, run &ldquo;Agent Night&rdquo; founder dinners, and attend YC events.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. SECTION 08: 10-DAY PRO BONO SPRINT OFFER */}
        <section
          id="offer"
          className="w-full bg-gradient-to-b from-[#064e3b] via-[#043427] to-[#022c22] text-white py-16 sm:py-24 scroll-mt-14 font-sans border-t border-emerald-500/40"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#3eeba3] font-semibold mb-3">
                <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
                <span>08 · 10-DAY PRO BONO SPRINT</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-2">
                10-Day Pro Bono Sprint: Choose Your Day-1 Output
              </h2>
              <p className="text-sm sm:text-base text-emerald-100/90 m-0">
                I don&apos;t ask for compensation to prove value. Pick one deliverable below, and I will ship it within the first 24 hours of kickoff.
              </p>
            </motion.div>

            <div className="p-6 sm:p-8 rounded-lg bg-[#022219]/95 border border-emerald-500/40 space-y-6 shadow-2xl text-white backdrop-blur-xs">
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Select Day-1 Kickoff Output:
                </span>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedDay1Option("A")}
                    className={`p-4 rounded-md border text-left transition-all cursor-pointer ${
                      selectedDay1Option === "A"
                        ? "bg-[#064e3b] border-emerald-300 shadow-md ring-2 ring-emerald-400 text-white"
                        : "bg-[#032d22]/70 border-emerald-800/80 hover:border-emerald-500/80 hover:bg-[#032d22] text-emerald-100"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-xs font-bold text-[#3eeba3]">Option A</span>
                      {selectedDay1Option === "A" && <Check className="w-3.5 h-3.5 text-[#3eeba3]" />}
                    </div>
                    <div className="font-bold text-xs text-white mb-1">Comparison Teardown Page</div>
                    <p className="text-[11px] text-emerald-200/90 m-0 leading-relaxed">
                      Publish the Replicas vs. Northflank &amp; Claude Code Cloud comparison page + JSON-LD schema.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedDay1Option("B")}
                    className={`p-4 rounded-md border text-left transition-all cursor-pointer ${
                      selectedDay1Option === "B"
                        ? "bg-[#064e3b] border-emerald-300 shadow-md ring-2 ring-emerald-400 text-white"
                        : "bg-[#032d22]/70 border-emerald-800/80 hover:border-emerald-500/80 hover:bg-[#032d22] text-emerald-100"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-xs font-bold text-[#3eeba3]">Option B</span>
                      {selectedDay1Option === "B" && <Check className="w-3.5 h-3.5 text-[#3eeba3]" />}
                    </div>
                    <div className="font-bold text-xs text-white mb-1">Demo Sandbox Architecture</div>
                    <p className="text-[11px] text-emerald-200/90 m-0 leading-relaxed">
                      Ship the Connect-Screen onboarding spec to bypass the API key drop-off wall.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedDay1Option("C")}
                    className={`p-4 rounded-md border text-left transition-all cursor-pointer ${
                      selectedDay1Option === "C"
                        ? "bg-[#064e3b] border-emerald-300 shadow-md ring-2 ring-emerald-400 text-white"
                        : "bg-[#032d22]/70 border-emerald-800/80 hover:border-emerald-500/80 hover:bg-[#032d22] text-emerald-100"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-xs font-bold text-[#3eeba3]">Option C</span>
                      {selectedDay1Option === "C" && <Check className="w-3.5 h-3.5 text-[#3eeba3]" />}
                    </div>
                    <div className="font-bold text-xs text-white mb-1">r/ClaudeAI Deep Dive</div>
                    <p className="text-[11px] text-emerald-200/90 m-0 leading-relaxed">
                      Launch the persistent cloud VM vs ephemeral containers architectural teardown.
                    </p>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-emerald-800/80 text-xs sm:text-sm">
                <div>
                  <span className="font-mono text-emerald-300 text-[11px] uppercase tracking-wider block mb-0.5">Sprint Cost:</span>
                  <span className="font-bold text-[#3eeba3] text-lg">$0 (Pro Bono)</span>
                  <p className="text-emerald-200/90 m-0 mt-0.5">I am doing this to earn the growth / founder&apos;s office role.</p>
                </div>
                <div>
                  <span className="font-mono text-emerald-300 text-[11px] uppercase tracking-wider block mb-0.5">How to Kick Off:</span>
                  <span className="font-bold text-white text-base">Click copy below &amp; send email.</span>
                  <p className="text-emerald-200/90 m-0 mt-0.5">I will begin on your chosen option within 2 hours.</p>
                </div>
              </div>

              {/* Dynamic Kickoff note based on selected option */}
              <div className="pt-3 border-t border-emerald-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="font-mono text-xs text-emerald-200 bg-[#011710] p-2.5 rounded border border-emerald-700/80 truncate flex-1 shadow-inner">
                  {day1KickoffNotes[selectedDay1Option]}
                </div>
                <CopyButton
                  text={day1KickoffNotes[selectedDay1Option]}
                  label="Copy Kickoff Note"
                />
              </div>
            </div>

            {/* About Alex & Direct Contact */}
            <div className="pt-6 border-t border-emerald-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-emerald-200/90">
              <div className="space-y-1 max-w-lg">
                <div className="font-bold text-white text-sm">About Alex Job A.</div>
                <p className="m-0 leading-relaxed text-emerald-100/90">
                  Founder&apos;s office &amp; growth generalist with a strong technical core. Builder of Hope AI Agent &amp; Spidey Tracker; scaled events to 3,000+ attendees. Full SF day alignment (9:30 PM – 6:30 AM IST = 9 AM – 6 PM PT) with high agency, ready for quarterly SF visits.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs shrink-0">
                <a
                  href={emailHref}
                  className="text-[#3eeba3] hover:text-white font-semibold underline underline-offset-4"
                >
                  alexjoba.dev@gmail.com
                </a>
                <span className="text-emerald-600">·</span>
                <a
                  href="https://alexjobbrighten.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-white no-underline"
                >
                  Portfolio
                </a>
                <span className="text-emerald-600">·</span>
                <a
                  href="https://github.com/AlexBrighten"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-white no-underline"
                >
                  GitHub
                </a>
                <span className="text-emerald-600">·</span>
                <a
                  href="https://linkedin.com/in/alexjob3606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-white no-underline"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FOOTER */}
        <FooterSection onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

        {/* Global Document Index / Command Palette */}
        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
        />
      </div>
    </SmoothScroll>
  );
}
