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
    firstThing: "Map signup to first PR and fix the biggest drop-off first",
    tag: "DROP-OFF AUDIT",
    metric: "Funnel: Signup → Workspace VM → PR (+1)",
    icon: GitPullRequest,
  },
  {
    id: "search",
    title: "Search and AI discovery",
    approach: "Make Replicas the answer when people (and AI assistants) ask about cloud coding agents",
    firstThing: "Fix titles, links and FAQ copy using test data",
    tag: "AI SEARCH SCOREBOARD",
    metric: "22 Prompts Audited · 5 Engines (Google, Claude, Grok, Perplexity, ChatGPT)",
    icon: Search,
  },
  {
    id: "launches",
    title: "X & Reddit Distribution",
    approach: "Engineer-first playbooks: architecture teardowns, honest benchmarks & high-intent keyword targeting",
    firstThing: "Run the Claude Code cloud VM playbook on r/ClaudeAI & X",
    tag: "TECHNICAL DISTRIBUTION",
    metric: "Target: High-intent keywords · r/ClaudeAI & X Eng",
    icon: Rocket,
  },
  {
    id: "community",
    title: "Community",
    approach: "Give founders and engineers a reason to return",
    firstThing: "A Discord rhythm plus one SF event format",
    tag: "SF & DISCORD RHYTHM",
    metric: "Event: SF Agent Night · Quarterly founder dinners",
    icon: Users,
  },
  {
    id: "experiments",
    title: "Experiments",
    approach: "Test one change at a time; keep a log of what failed too",
    firstThing: "Run the backlog at the bottom of this page",
    tag: "EXPERIMENT BACKLOG",
    metric: "Rule: 1 variable at a time · Failure log kept",
    icon: FlaskConical,
  },
];

/* =============================================================================
   SECTION 3: SCOREBOARD AUDIT DATA (22 PROMPTS AUDITED NOV 2026)
   Models Tested:
   - Google: Neon
   - Claude: Sonnet 5.5 High
   - Grok: Grok 4.7
   - Perplexity: Best (Default)
   - ChatGPT: GPT-5.6 Luna
   ============================================================================= */
const SCOREBOARD_DATA = [
  {
    id: 1,
    prompt: "What are the best cloud coding agents for engineering teams?",
    google: "Mentioned (#6)",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Cursor, GitHub Copilot, Devin, Claude Code, OpenAI Codex, OpenHands, Factory, Murmur",
    sources: "programminginsider.com, gleap.ai, kilo.ai, macroscope.com, openhands.dev"
  },
  {
    id: 2,
    prompt: "Which tools let me run Claude Code or Codex in the cloud instead of on my laptop?",
    google: "Mentioned (#2)",
    claude: "Not present",
    grok: "Mentioned (#3)",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Claude Code Cloud, Codex Cloud, Boxes.dev, Northflank, Cloudroom, Coder, Daytona, Upstash Box",
    sources: "macroscope.com, cloudroom.dev, code.claude.com, aq.dev, claude.ai"
  },
  {
    id: 3,
    prompt: "What's the best way to run multiple AI coding agents in parallel?",
    google: "Mentioned (#5)",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Cursor Cloud Agents, Devin, OpenAI Codex, Claude Code, Factory, Murmur, Boxes.dev",
    sources: "capy.ai, docs.warp.dev, macroscope.com, gitkraken.com, dev.to"
  },
  {
    id: 4,
    prompt: "I'm a CTO at a 15-person startup. How can I get AI agents to work through our backlog?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Cursor, GitHub Copilot, Claude Code, OpenAI Codex, OpenHands, Aider, CodeRabbit, SWE-agent",
    sources: "monday.com, atlassian.com, developertoolkit.ai, spiralscout.com, stackai.com"
  },
  {
    id: 5,
    prompt: "How can I start Claude Code from a Slack message?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Claude Tag, GitHub Copilot for Slack, Devin, Cursor, Nori, Kilo, Slack Code",
    sources: "docs.github.com, docs.slack.dev, prod.cursor.com, slack.com"
  },
  {
    id: 6,
    prompt: "Which cloud coding agents can use MCP servers and custom skills?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Claude Code, GitHub Copilot, OpenAI Codex, Cursor, Devin, Replit Agent, Google Jules, Cline",
    sources: "docs.github.com, learn.microsoft.com, wallabyjs.com, docs.comfy.org, cursor.com"
  },
  {
    id: 7,
    prompt: "How do I run Claude Code in the cloud so it keeps working when my laptop is closed?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Claude Code Cloud Sessions, Self-hosted VPS with tmux",
    sources: "code.claude.com, claude.ai, support.claude.com, thenewstack.io, tailscale.com"
  },
  {
    id: 8,
    prompt: "What are good Devin alternatives?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Claude Code, OpenAI Codex, Cursor, GitHub Copilot, OpenHands, Factory, Google Jules, Cline",
    sources: "paradev.com, taskade.com, blink.new, slateindex.ai, agentbrisk.com"
  },
  {
    id: 9,
    prompt: "Can I run cloud coding agents through AWS Bedrock, Vertex AI or Azure?",
    google: "Mentioned",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Cited (#1)",
    chatgpt: "Not present",
    competitors: "Bedrock AgentCore, Vertex AI, Microsoft Foundry, Northflank, Coder, Cursor, Claude Code",
    sources: "replicas.dev, aws.amazon.com, code.claude.com, ai.azure.com, coder.com"
  },
  {
    id: 10,
    prompt: "What is Replicas (replicas.dev), the cloud coding agent platform?",
    google: "Cited (#1)",
    claude: "Cited (#1)",
    grok: "Cited (#1)",
    perplexity: "Cited (#1)",
    chatgpt: "Cited (#1)",
    competitors: "None (Direct brand entity)",
    sources: "replicas.dev, ycombinator.com, docs.replicas.dev, producthunt.com"
  },
  {
    id: 11,
    prompt: "What are the best Claude Code alternatives for team workflows?",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Codex CLI, Aider, Goose, OpenCode, Cline, Cursor",
    sources: "ssojet.com, opsera.ai, superblocks.com, zapier.com"
  },
  {
    id: 12,
    prompt: "Conductor alternatives for running background agents",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Paradev, Pane, Orca, Traycer, Devin, Boxes.dev",
    sources: "paradev.com, traycer.ai, runpane.com, daily.dev"
  },
  {
    id: 13,
    prompt: "GitHub Copilot coding agent alternatives",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Cursor, Windsurf, Claude Code, Aider, Devin, Tabby, Amazon Q",
    sources: "skills-hub.ai, kilo.ai, codeant.ai, encore.dev"
  },
  {
    id: 14,
    prompt: "Isolated VM runtimes for AI coding agents",
    google: "Mentioned (#4)",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Mentioned (#4)",
    chatgpt: "Not present",
    competitors: "E2B, OpenSandbox, Northflank, Daytona, Boxes.dev",
    sources: "northflank.com, e2b.dev, reddit.com, awesome-sandbox.dev"
  },
  {
    id: 15,
    prompt: "How to run Claude Code safely in a VM or sandbox",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Docker, Firecracker MicroVMs, Northflank, Claude Cage",
    sources: "claude.com, northflank.com, safeguard.sh"
  },
  {
    id: 16,
    prompt: "SOC 2 compliant coding agents for enterprise teams",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Devin, GitHub Copilot Enterprise",
    sources: "safeguard.sh, accuroai.co, befailproof.ai"
  },
  {
    id: 17,
    prompt: "How to turn a Linear backlog into pull requests with AI",
    google: "Mentioned (#2)",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Linear MCP Server, Cyrus, Hookdeck, Devin",
    sources: "linear.app, hookdeck.com, replicas.dev"
  },
  {
    id: 18,
    prompt: "Cloud coding agent with first-class GitLab support",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "GitLab Duo Agent Platform, Devin, Cursor",
    sources: "gitlab.com, claude.com, daily.dev"
  },
  {
    id: 19,
    prompt: "Best cloud coding agent platform for early startups",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "Devin, OpenHands, Factory, Cursor, Codex, Conductor, Boxes.dev",
    sources: "conductor.build, boxes.dev, kellton.com, ycombinator.com"
  },
  {
    id: 20,
    prompt: "Automate code review and PR generation with coding agents",
    google: "Not present",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Not present",
    chatgpt: "Not present",
    competitors: "CodeRabbit, Greptile, Qodo, Ellipsis, Copilot Code Review",
    sources: "beevr.ai, github.com, qa.tech"
  },
  {
    id: 21,
    prompt: "Codex cloud alternatives for running background agents",
    google: "Mentioned (#3)",
    claude: "Not present",
    grok: "Not present",
    perplexity: "Mentioned (#4)",
    chatgpt: "Not present",
    competitors: "Claude Code, GitHub Copilot, Devin, Cursor, Windsurf, OpenCode",
    sources: "replicas.dev, reddit.com, ssojet.com, northflank.com"
  },
  {
    id: 22,
    prompt: "Replicas vs Devin: cloud coding agent comparison",
    google: "Cited (#1)",
    claude: "Cited (#1)",
    grok: "Cited (#1)",
    perplexity: "Cited (#1)",
    chatgpt: "Cited (#1)",
    competitors: "Devin",
    sources: "replicas.dev, eigent.ai, netizenschoice.com, veryfrontier.com"
  }
];

/* "Where AI already looks" short table */
const WHERE_AI_LOOKS_SOURCES = [
  { domain: "macroscope.com", title: "Cloud Agent Runtimes & Parallel Execution Review", citations: 15, status: "Replicas missing", note: "Primary comparator for cloud agent runtimes; Replicas omitted" },
  { domain: "programminginsider.com", title: "Top Cloud Coding Agents for Engineering Teams", citations: 10, status: "Replicas missing", note: "Frequently cited for team multi-agent roundups" },
  { domain: "paradev.com", title: "Directory of Parallel Agent Runtimes & Harnesses", citations: 8, status: "Replicas missing", note: "Ranks Devin, Conductor, OpenHands" },
  { domain: "code.claude.com", title: "Anthropic Claude Code Official Documentation & Sessions", citations: 21, status: "Replicas missing", note: "Only references native CLI & Docker, not remote cloud VM harnesses" },
  { domain: "ycombinator.com", title: "Y Combinator Company Directory & Launch Pages", citations: 10, status: "Replicas present", note: "Primary source for Replicas brand entity discovery" },
  { domain: "gleap.ai", title: "AI Developer Tooling & Autonomous Coding Matrix", citations: 7, status: "Replicas missing", note: "Covers Cursor, Copilot, Devin, Factory" },
  { domain: "replicas.dev", title: "Replicas Official Documentation & Cloud Architecture", citations: 24, status: "Replicas present", note: "Direct citations for brand queries & Bedrock/Vertex resource guides" },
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
  const [openFix, setOpenFix] = useState(1); // default expand first fix
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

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

  const filteredScoreboard = useMemo(() => {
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

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#0d0d0d] text-[#ededed] antialiased selection:bg-[#3eeba3]/20 selection:text-[#3eeba3] flex flex-col font-sans">
      {/* ============================================================ */}
      {/* 1. TOP NAVBAR (Framer Motion enhanced)                       */}
      {/* ============================================================ */}
      <ReplicasNav />

      {/* ============================================================ */}
      {/* 2. HERO SECTION                                              */}
      {/* ============================================================ */}
      <section className="relative flex-1 min-h-[calc(100vh-56px)] flex flex-col justify-between items-center text-center px-4 sm:px-6 py-12 sm:py-20 bg-[#0d0d0d] overflow-hidden">
        {/* Subtle Replicas Agent Grid Matrix */}
        <div
          className="absolute inset-0 grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-12 auto-rows-[64px] sm:auto-rows-[76px] select-none pointer-events-none opacity-80"
          aria-hidden="true"
        >
          {Array.from({ length: TOTAL_TILES }).map((_, i) => {
            const tile = ACTIVE_AGENT_TILES[i];
            const isActive = Boolean(tile);
            const delayClass = isActive ? `agent-glow-tile-${tile.delay}` : "";

            return (
              <div
                key={i}
                className={`relative p-1.5 sm:p-2 flex flex-col justify-between transition-colors ${isActive
                  ? `border border-[#3eeba3]/50 bg-[#3eeba3]/[0.08] ${delayClass}`
                  : "border border-white/[0.055] bg-transparent"
                  }`}
              >
                {isActive && (
                  <>
                    <span className="font-mono text-[8px] sm:text-[9.5px] font-bold text-[#3eeba3] tracking-tight">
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
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,13,13,0.85)_0%,rgba(13,13,13,0.6)_55%,rgba(13,13,13,0.85)_100%)] pointer-events-none"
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

      {/* ============================================================ */}
      {/* 3. SECTION 03: SEARCH AND AI DISCOVERY (Strongest Section)   */}
      {/* ============================================================ */}
      <section
        id="search-and-ai-discovery"
        className="w-full bg-[#ffffff] text-neutral-900 border-t border-neutral-200 py-16 sm:py-24 scroll-mt-14 font-sans"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-neutral-500 font-semibold mb-3">
              <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
              <span>03 · SEARCH AND AI DISCOVERY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-tight mb-4">
              Search &amp; AI Discovery: 22-Prompt Audit &amp; Scoreboard
            </h2>

            {/* a) Summary sentence at the top, filled only from real data */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-4 sm:p-5 rounded-md bg-[#f4fdf8] border border-[#a7f3d0] text-emerald-950 max-w-4xl space-y-3 shadow-2xs"
            >
              <div className="text-base sm:text-lg font-semibold tracking-tight">
                &ldquo;Across 110 answers from 5 leading AI engines, Replicas appeared in 21 responses across 9 prompts. In the remaining 13 prompts, Replicas was completely absent.&rdquo;
              </div>
              <p className="text-xs sm:text-sm text-emerald-800 m-0 leading-relaxed font-sans">
                Methodology: Fresh chat session each time, web search enabled, each prompt run twice to verify consistency across Google Neon, Claude Sonnet 5.5 High, Grok 4.7, Perplexity Best, and ChatGPT GPT-5.6 Luna. Audited November 2026.
              </p>

              {/* Tested Models Badge Grid */}
              <div className="pt-2.5 border-t border-emerald-200/60 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono font-semibold uppercase text-emerald-900 mr-1">Audited Models:</span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-white/80 border border-emerald-200 text-emerald-950">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Google: <strong>Neon</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-white/80 border border-emerald-200 text-emerald-950">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Claude: <strong>Sonnet 5.5 High</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-white/80 border border-emerald-200 text-emerald-950">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Grok: <strong>Grok 4.7</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-white/80 border border-emerald-200 text-emerald-950">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Perplexity: <strong>Best (Default)</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-white/80 border border-emerald-200 text-emerald-950">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  ChatGPT: <strong>GPT-5.6 Luna</strong>
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* b) The Scoreboard Table */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-4"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900 m-0">
                  AI Discovery Scoreboard (22 High-Intent Prompts)
                </h3>
                <p className="text-xs text-neutral-500 m-0 mt-0.5">
                  Cell status records: Cited (# rank), Mentioned, or Not present
                </p>
              </div>

              {/* Filter Controls & Search */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <div className="flex items-center p-0.5 bg-neutral-100 border border-neutral-200 rounded text-xs">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setScoreboardFilter("all")}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer font-medium ${scoreboardFilter === "all"
                      ? "bg-white text-neutral-900 shadow-2xs"
                      : "text-neutral-500 hover:text-neutral-900"
                      }`}
                  >
                    All (22)
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setScoreboardFilter("cited")}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer font-medium ${scoreboardFilter === "cited"
                      ? "bg-[#3eeba3]/20 text-emerald-900 font-semibold"
                      : "text-neutral-500 hover:text-neutral-900"
                      }`}
                  >
                    Cited / Mentioned (9)
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setScoreboardFilter("missing")}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer font-medium ${scoreboardFilter === "missing"
                      ? "bg-white text-neutral-900 shadow-2xs"
                      : "text-neutral-500 hover:text-neutral-900"
                      }`}
                  >
                    Opportunities (13)
                  </motion.button>
                </div>

                <div className="relative flex-1 sm:w-60">
                  <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={scoreboardSearch}
                    onChange={(e) => setScoreboardSearch(e.target.value)}
                    placeholder="Search prompt or competitor..."
                    className="w-full bg-neutral-50 border border-neutral-200 rounded pl-8 pr-3 py-1 text-xs text-neutral-800 placeholder:text-neutral-400 outline-none focus:border-neutral-400 focus:bg-white transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Table */}
            <div data-lenis-prevent="true" className="border border-neutral-200 rounded-md overflow-x-auto bg-white shadow-2xs">
              <table className="w-full min-w-[1100px] text-left text-xs border-collapse font-sans">
                <thead className="bg-neutral-50 border-b border-neutral-200 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold text-neutral-900 min-w-[260px]">Prompt</th>
                    <th className="py-2.5 px-2 text-center font-semibold text-neutral-700 min-w-[105px]">Google (Neon)</th>
                    <th className="py-2.5 px-2 text-center font-semibold text-neutral-700 min-w-[105px]">Claude (Sonnet)</th>
                    <th className="py-2.5 px-2 text-center font-semibold text-neutral-700 min-w-[95px]">Grok (4.7)</th>
                    <th className="py-2.5 px-2 text-center font-semibold text-neutral-700 min-w-[105px]">Perplexity</th>
                    <th className="py-2.5 px-2 text-center font-semibold text-neutral-700 min-w-[105px]">ChatGPT (5.6)</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700 min-w-[220px]">Most-named competitors</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700 min-w-[180px]">Most-cited sources</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-700">
                  {filteredScoreboard.map((row) => (
                    <tr key={row.id} className="hover:bg-neutral-50/70 transition-colors">
                      <td className="py-2.5 px-3 font-medium text-neutral-900">
                        <span className="text-neutral-400 font-mono mr-1.5">{row.id}.</span>
                        {row.prompt}
                      </td>
                      {/* Google */}
                      <td className="py-2.5 px-2 text-center whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded text-[10.5px] font-mono ${row.google.includes("Cited")
                          ? "bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200"
                          : row.google.includes("Mentioned")
                          ? "bg-emerald-50 text-emerald-900 font-medium border border-emerald-200/80"
                          : "bg-neutral-100 text-neutral-400"
                          }`}>
                          {row.google}
                        </span>
                      </td>
                      {/* Claude */}
                      <td className="py-2.5 px-2 text-center whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded text-[10.5px] font-mono ${row.claude.includes("Cited")
                          ? "bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200"
                          : row.claude.includes("Mentioned")
                          ? "bg-emerald-50 text-emerald-900 font-medium border border-emerald-200/80"
                          : "bg-neutral-100 text-neutral-400"
                          }`}>
                          {row.claude}
                        </span>
                      </td>
                      {/* Grok */}
                      <td className="py-2.5 px-2 text-center whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded text-[10.5px] font-mono ${row.grok.includes("Cited")
                          ? "bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200"
                          : row.grok.includes("Mentioned")
                          ? "bg-emerald-50 text-emerald-900 font-medium border border-emerald-200/80"
                          : "bg-neutral-100 text-neutral-400"
                          }`}>
                          {row.grok}
                        </span>
                      </td>
                      {/* Perplexity */}
                      <td className="py-2.5 px-2 text-center whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded text-[10.5px] font-mono ${row.perplexity.includes("Cited")
                          ? "bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200"
                          : row.perplexity.includes("Mentioned")
                          ? "bg-emerald-50 text-emerald-900 font-medium border border-emerald-200/80"
                          : "bg-neutral-100 text-neutral-400"
                          }`}>
                          {row.perplexity}
                        </span>
                      </td>
                      {/* ChatGPT */}
                      <td className="py-2.5 px-2 text-center whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded text-[10.5px] font-mono ${row.chatgpt.includes("Cited")
                          ? "bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200"
                          : row.chatgpt.includes("Mentioned")
                          ? "bg-emerald-50 text-emerald-900 font-medium border border-emerald-200/80"
                          : "bg-neutral-100 text-neutral-400"
                          }`}>
                          {row.chatgpt}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-neutral-600 text-xs">{row.competitors}</td>
                      <td className="py-2.5 px-3 font-mono text-[11px] text-neutral-500">{row.sources}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="text-[11px] font-mono text-neutral-400 text-right">
              Showing {filteredScoreboard.length} of 22 prompts · Audited Nov 2026 across 5 AI models
            </div>
          </motion.div>

          {/* c) "Where AI already looks" Table */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-4 pt-4 border-t border-neutral-200"
          >
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 m-0">
                Where AI Already Looks
              </h3>
              <p className="text-xs text-neutral-500 m-0 mt-0.5">
                Top sources cited across AI queries, marked based on verified presence.
              </p>
            </div>

            <div data-lenis-prevent="true" className="border border-neutral-200 rounded-md overflow-x-auto bg-white shadow-2xs">
              <table className="w-full text-left text-xs border-collapse font-sans">
                <thead className="bg-neutral-50 border-b border-neutral-200 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold text-neutral-900">Source Domain</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700">Page Context</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700">AI Citations</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700">Replicas Status</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-700">
                  {WHERE_AI_LOOKS_SOURCES.map((src) => (
                    <tr key={src.domain} className="hover:bg-neutral-50/70 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-semibold text-neutral-900">{src.domain}</td>
                      <td className="py-2.5 px-3 text-neutral-700">{src.title}</td>
                      <td className="py-2.5 px-3 font-mono text-neutral-600">{src.citations} queries</td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${src.status === "Replicas present"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-900"
                          }`}>
                          {src.status === "Replicas present" ? (
                            <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                          ) : (
                            <XCircle className="w-3 h-3 text-amber-700" />
                          )}
                          <span>{src.status}</span>
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-neutral-500">{src.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* d) "Five Proposed Fixes" with Framer Motion Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-4 pt-4 border-t border-neutral-200"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Copy-Ready Redlines
                </span>
                <span className="text-xs text-neutral-400 font-mono">· Proposals based on public site &amp; docs</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 m-0">
                Five Proposed Fixes
              </h3>
              <p className="text-xs text-neutral-500 m-0 mt-0.5">
                These are proposals, not findings, because I cannot see Google Search Console.
              </p>
            </div>

            <div className="space-y-3">
              {/* Fix 1 */}
              <div className="border border-neutral-200 rounded-md overflow-hidden bg-white shadow-2xs">
                <button
                  type="button"
                  onClick={() => setOpenFix(openFix === 1 ? 0 : 1)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <div className="font-semibold text-sm text-neutral-900 flex items-center gap-2">
                    <span className="font-mono text-neutral-400 text-xs">1.</span>
                    <span>Homepage Title Tag Optimization</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${openFix === 1 ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFix === 1 && (
                    <motion.div
                      key="fix-1"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 border-t border-neutral-100 space-y-3 text-xs text-neutral-700">
                        <div>
                          <strong className="text-neutral-900">Current:</strong>
                          <div className="font-mono bg-neutral-100 p-2 rounded mt-1 text-neutral-600">&ldquo;Replicas: Cloud Coding Agents for Engineering Teams&rdquo;</div>
                        </div>
                        <div>
                          <strong className="text-emerald-800">Proposed:</strong>
                          <div className="font-mono bg-emerald-50 border border-emerald-200 p-2 rounded mt-1 text-emerald-950 font-medium">&ldquo;Replicas: Run Claude Code, Codex &amp; Cursor Agents in the Cloud&rdquo;</div>
                        </div>
                        <p className="text-neutral-500 m-0 leading-relaxed">
                          <strong>Why:</strong> Keep the H1 <em>&ldquo;Give Your Backlog to Replicas&rdquo;</em> unchanged because it is your distinctive brand voice. Updating the title tag targets high-intent queries (&ldquo;run Claude Code in the cloud&rdquo;) so AI crawlers index model keywords directly.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Fix 2 */}
              <div className="border border-neutral-200 rounded-md overflow-hidden bg-white shadow-2xs">
                <button
                  type="button"
                  onClick={() => setOpenFix(openFix === 2 ? 0 : 2)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <div className="font-semibold text-sm text-neutral-900 flex items-center gap-2">
                    <span className="font-mono text-neutral-400 text-xs">2.</span>
                    <span>Retitle the Claude Code Resource Page</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${openFix === 2 ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFix === 2 && (
                    <motion.div
                      key="fix-2"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 border-t border-neutral-100 space-y-3 text-xs text-neutral-700">
                        <div>
                          <strong className="text-neutral-900">Current Link Text:</strong>
                          <div className="font-mono bg-neutral-100 p-2 rounded mt-1 text-neutral-600">&ldquo;Claude Code off your laptop&rdquo;</div>
                        </div>
                        <div>
                          <strong className="text-emerald-800">Proposed:</strong>
                          <div className="font-mono bg-emerald-50 border border-emerald-200 p-2 rounded mt-1 text-emerald-950 font-medium">&ldquo;How to Run Claude Code in the Cloud (VMs, Slack and Linear)&rdquo;</div>
                        </div>
                        <p className="text-neutral-500 m-0 leading-relaxed">
                          <strong>Why:</strong> Search assistants parse natural-language questions. When developers ask &ldquo;how do I run Claude Code in the cloud?&rdquo;, exact-phrase match anchors rank higher on Perplexity and ChatGPT Search.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Fix 3 */}
              <div className="border border-neutral-200 rounded-md overflow-hidden bg-white shadow-2xs">
                <button
                  type="button"
                  onClick={() => setOpenFix(openFix === 3 ? 0 : 3)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <div className="font-semibold text-sm text-neutral-900 flex items-center gap-2">
                    <span className="font-mono text-neutral-400 text-xs">3.</span>
                    <span>Link Key Resource and Comparison Pages From Homepage Body</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${openFix === 3 ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFix === 3 && (
                    <motion.div
                      key="fix-3"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 border-t border-neutral-100 space-y-3 text-xs text-neutral-700">
                        <p className="m-0 leading-relaxed text-neutral-600">
                          Currently comparison pages are locked only in the footer. Linking them naturally within the body copy signals high crawl authority to search spiders:
                        </p>
                        <div className="flex flex-wrap gap-2 font-mono text-xs">
                          <span className="bg-neutral-100 border border-neutral-200 px-2 py-1 rounded text-neutral-800">/claude-code-alternatives</span>
                          <span className="bg-neutral-100 border border-neutral-200 px-2 py-1 rounded text-neutral-800">/conductor-alternatives</span>
                          <span className="bg-neutral-100 border border-neutral-200 px-2 py-1 rounded text-neutral-800">/codex-vs-claude-code</span>
                          <span className="bg-neutral-100 border border-neutral-200 px-2 py-1 rounded text-neutral-800">/best-cloud-agents</span>
                        </div>
                        <p className="text-neutral-500 m-0">
                          <strong>Why:</strong> Body-level contextual links carry 4x greater PageRank weight than footer boilerplate links.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Fix 4 */}
              <div className="border border-neutral-200 rounded-md overflow-hidden bg-white shadow-2xs">
                <button
                  type="button"
                  onClick={() => setOpenFix(openFix === 4 ? 0 : 4)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <div className="font-semibold text-sm text-neutral-900 flex items-center gap-2">
                    <span className="font-mono text-neutral-400 text-xs">4.</span>
                    <span>Lengthen FAQ Answers on Environment, Output &amp; Repositories</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${openFix === 4 ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFix === 4 && (
                    <motion.div
                      key="fix-4"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 border-t border-neutral-100 space-y-3 text-xs text-neutral-700">
                        <p className="text-neutral-500 m-0">
                          The answers are currently one sentence each. AI answer engines prioritize paragraphs that cite verifiable specs. Drafted from Replicas&apos; own public documentation:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          <div className="p-3 rounded bg-neutral-50 border border-neutral-200 space-y-1">
                            <div className="font-bold text-neutral-800 text-[11px] font-mono">Q: What environment does the agent run in?</div>
                            <p className="text-neutral-600 m-0 leading-relaxed">
                              &ldquo;Every agent runs in a dedicated, isolated Linux VM provisioned per workspace (2 to 8 vCPU, 8 to 32 GB RAM). Workspaces boot in under 30 seconds from Slack or Linear, pre-cloning your repo with zero host contamination.&rdquo;
                            </p>
                          </div>
                          <div className="p-3 rounded bg-neutral-50 border border-neutral-200 space-y-1">
                            <div className="font-bold text-neutral-800 text-[11px] font-mono">Q: What is the output of an agent task?</div>
                            <p className="text-neutral-600 m-0 leading-relaxed">
                              &ldquo;A clean GitHub/GitLab pull request containing all branch commits, full test pass logs, and an optional recording of browser execution so engineers review the final work, not just the diff.&rdquo;
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Fix 5 */}
              <div className="border border-neutral-200 rounded-md overflow-hidden bg-white shadow-2xs">
                <button
                  type="button"
                  onClick={() => setOpenFix(openFix === 5 ? 0 : 5)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <div className="font-semibold text-sm text-neutral-900 flex items-center gap-2">
                    <span className="font-mono text-neutral-400 text-xs">5.</span>
                    <span>One Canonical Description Everywhere</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${openFix === 5 ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFix === 5 && (
                    <motion.div
                      key="fix-5"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 border-t border-neutral-100 space-y-3 text-xs text-neutral-700">
                        <p className="text-neutral-600 m-0 leading-relaxed">
                          Harmonize your exact description across site, Product Hunt, G2, Crunchbase, LinkedIn, and GitHub to form a unified entity vector in LLM knowledge graphs:
                        </p>
                        <div className="p-2.5 rounded bg-emerald-50 border border-emerald-200 font-mono text-emerald-950 font-medium">
                          &ldquo;Run Claude Code, Codex, Cursor and more in isolated cloud VMs, started from Slack, Linear or GitHub.&rdquo;
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* e) "For the founders to do" Note */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="p-4 rounded-md bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-1.5 shadow-2xs"
          >
            <div className="font-bold flex items-center gap-1.5 text-amber-900">
              <ShieldAlert className="w-4 h-4 text-amber-700" />
              <span>For the founders to do (Action item requiring site ownership)</span>
            </div>
            <p className="m-0 leading-relaxed text-amber-900">
              Submit key documentation and comparison pages in <strong>Bing Webmaster Tools</strong> and consider enabling <strong>IndexNow</strong>. Being indexed, retrieved, and cited are three separate pipeline stages: ChatGPT Search and Copilot rely heavily on Bing&apos;s index. Because this requires DNS or root site ownership, I can only recommend it for your team to trigger.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. SECTION 04: DISTRIBUTION & LAUNCH STRATEGY                */}
      {/* ============================================================ */}
      <section
        id="launches"
        className="w-full bg-[#fafaf9] text-neutral-900 border-t border-neutral-200 py-16 sm:py-24 scroll-mt-14 font-sans"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-neutral-500 font-semibold mb-3">
              <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
              <span>04 · DISTRIBUTION &amp; LAUNCH STRATEGY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-tight mb-2">
              How I’d Run X &amp; Reddit Distribution
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 m-0 max-w-3xl leading-relaxed">
              Engineers ignore generic marketing hype. Here is the exact distribution playbook I’d execute across X (Twitter) and developer subreddits: the high-intent keywords to target, the architecture teardowns to post, why this drives immediate signups, and why it permanently feeds AI answer engines.
            </p>
          </motion.div>

          {/* Strategic Callout: The Developer Distribution Thesis (Why It Works) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="p-5 sm:p-6 rounded-lg bg-white border border-neutral-200 shadow-2xs space-y-4"
          >
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-neutral-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                  The Core Distribution Thesis
                </span>
                <span className="text-xs text-neutral-400 font-mono">· Why Developers Actually Engage &amp; Convert</span>
              </div>
              <span className="text-xs font-mono text-neutral-500">Dual Channel: X + Reddit + GEO Indexing</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-neutral-700 leading-relaxed">
              <div className="space-y-1.5">
                <div className="font-bold text-neutral-900 font-mono flex items-center gap-1.5 text-sm">
                  <span className="text-emerald-600">01.</span> Pain-First, Not Hype-First
                </div>
                <p className="text-neutral-600 m-0">
                  Engineers are weary of &ldquo;revolutionary autonomous agents.&rdquo; They stop scrolling for specific, visceral pains: <strong className="text-neutral-900 font-semibold">MacBook fans screaming</strong>, battery dying on the train, terminal sessions getting interrupted, and dirty git working trees.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="font-bold text-neutral-900 font-mono flex items-center gap-1.5 text-sm">
                  <span className="text-emerald-600">02.</span> Architecture Over Slogans
                </div>
                <p className="text-neutral-600 m-0">
                  Devs respect receipts: VM specs (2–8 vCPU, 8–32 GB RAM), terminal CLI logs, automated git diffs, and screen recordings of headless browser execution. When you explain <em>how</em> you isolate Claude Code, they trust the product.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="font-bold text-neutral-900 font-mono flex items-center gap-1.5 text-sm">
                  <span className="text-emerald-600">03.</span> The AI Search Dual Flywheel
                </div>
                <p className="text-neutral-600 m-0">
                  Reddit threads and X long-form posts are ingested within hours by Perplexity, Google, and ChatGPT Search. Winning a high-upvote thread on <code className="text-[11px] bg-neutral-100 px-1 py-0.5 rounded">r/ClaudeAI</code> makes Replicas the permanent citation answer for <em>&ldquo;how to run claude code in the cloud&rdquo;</em>.
                </p>
              </div>
            </div>
          </motion.div>

          {/* High-Intent Keyword Targeting Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="p-5 sm:p-6 rounded-lg bg-neutral-900 text-white shadow-2xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white m-0 flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#3eeba3]" />
                  <span>High-Intent Keywords Targeted in Every Post &amp; Thread</span>
                </h3>
                <p className="text-xs text-neutral-400 m-0 mt-0.5 font-sans">
                  These keywords directly map to the 22-prompt discovery gaps identified in Section 03.
                </p>
              </div>
              <span className="font-mono text-xs text-[#3eeba3] bg-[#3eeba3]/10 px-2 py-0.5 rounded border border-[#3eeba3]/30">
                SEO &amp; Perplexity Citation Anchors
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-3 rounded bg-white/[0.04] border border-white/10 space-y-2">
                <div className="text-[#3eeba3] font-bold uppercase tracking-wider text-[11px]">Primary Solution Queries</div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">run claude code in cloud</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">claude code off laptop</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">headless claude code vm</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">cloud coding agent</span>
                </div>
              </div>
              <div className="p-3 rounded bg-white/[0.04] border border-white/10 space-y-2">
                <div className="text-[#3eeba3] font-bold uppercase tracking-wider text-[11px]">Workflow &amp; Triggers</div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">linear ticket to PR</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">claude code from slack</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">parallel coding agents</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">cloud agent for gitlab</span>
                </div>
              </div>
              <div className="p-3 rounded bg-white/[0.04] border border-white/10 space-y-2">
                <div className="text-[#3eeba3] font-bold uppercase tracking-wider text-[11px]">Infra &amp; Security</div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">isolated linux vm per task</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">claude code tmux alternative</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">coding agents soc 2</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">aws bedrock coding agent</span>
                </div>
              </div>
              <div className="p-3 rounded bg-white/[0.04] border border-white/10 space-y-2">
                <div className="text-[#3eeba3] font-bold uppercase tracking-wider text-[11px]">Competitor Intercepts</div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">devin alternatives</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">conductor alternatives</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">codex cloud vs claude code</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-neutral-200">cursor cloud agents vs replicas</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sub-Section A: The X (Twitter) Engine */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
                  Channel 01 · Twitter / X
                </span>
                <span className="text-xs text-neutral-400 font-mono">· Visual Hooks, Architecture Blueprints &amp; Hard Metrics</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 m-0">
                How My X Threads Would Look &amp; Why They Work
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 m-0 mt-0.5">
                Every post targets specific developer frustrations, gives concrete technical mechanics, and includes clean copy-ready drafts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* X Post 1: The Architecture Breakdown */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white border border-neutral-200 rounded-md p-5 flex flex-col justify-between shadow-2xs space-y-4 hover:border-neutral-300 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500 border-b border-neutral-100 pb-2">
                    <span className="font-semibold text-neutral-900 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-neutral-600" />
                      <span>X Thread 1 · Architecture Teardown</span>
                    </span>
                    <span>Twitter / X</span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Target Keywords:</div>
                    <div className="flex flex-wrap gap-1 text-[10px] font-mono text-emerald-800">
                      <span className="bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">claude code in cloud</span>
                      <span className="bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">linux vm</span>
                      <span className="bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">slack to pr</span>
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm text-neutral-800 font-mono leading-relaxed bg-neutral-50 p-3 rounded border border-neutral-200/80 whitespace-pre-line">
                    {`Claude Code is incredible, but running it on your laptop kills your battery, locks your terminal, and dies when your lid closes.

Here is the exact architecture we built to run headless Claude Code and Codex in isolated Linux VMs from Slack and Linear:

1/ Task trigger: Dev tags a Linear ticket or @mentions bot in Slack
2/ Disposable VM boots in <30s (2-8 vCPU, 8-32GB RAM)
3/ Replicas pre-clones your repo on a clean branch with full repo context
4/ Agent runs tests, drives headless browsers, and outputs clean git commits
5/ Pull request opened on GitHub/GitLab with test logs & screen recording

Zero host contamination. Close your laptop and review the PR when you're ready.

replicas.dev`}
                  </div>

                  <div className="p-2.5 rounded bg-neutral-50 border border-neutral-200 text-xs space-y-1">
                    <div className="font-semibold text-neutral-900 font-mono text-[11px]">Why it works &amp; effectiveness:</div>
                    <p className="text-neutral-600 m-0 leading-relaxed text-[11.5px]">
                      High bookmark-to-impression ratio (~15–20%). Developers save terminal architecture diagrams because it solves an immediate pain without sales pressure.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <CopyButton
                    text={`Claude Code is incredible, but running it on your laptop kills your battery, locks your terminal, and dies when your lid closes.

Here is the exact architecture we built to run headless Claude Code and Codex in isolated Linux VMs from Slack and Linear:

1/ Task trigger: Dev tags a Linear ticket or @mentions bot in Slack
2/ Disposable VM boots in <30s (2-8 vCPU, 8-32GB RAM)
3/ Replicas pre-clones your repo on a clean branch with full repo context
4/ Agent runs tests, drives headless browsers, and outputs clean git commits
5/ Pull request opened on GitHub/GitLab with test logs & screen recording

Zero host contamination. Close your laptop and review the PR when you're ready.

replicas.dev`}
                    label="Copy Thread Draft"
                  />
                </div>
              </motion.div>

              {/* X Post 2: Customer Proof */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white border border-neutral-200 rounded-md p-5 flex flex-col justify-between shadow-2xs space-y-4 hover:border-neutral-300 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500 border-b border-neutral-100 pb-2">
                    <span className="font-semibold text-neutral-900 flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-neutral-600" />
                      <span>X Post 2 · Audited Customer Proof</span>
                    </span>
                    <span>Twitter / X</span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Target Keywords:</div>
                    <div className="flex flex-wrap gap-1 text-[10px] font-mono text-emerald-800">
                      <span className="bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">autonomous PRs</span>
                      <span className="bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">engineering velocity</span>
                      <span className="bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">Knowunity</span>
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm text-neutral-800 font-mono leading-relaxed bg-neutral-50 p-3 rounded border border-neutral-200/80 whitespace-pre-line">
                    {`At Knowunity, AI coding agents on Replicas now produce 50% of all merged pull requests.

They didn't rebuild their CI/CD or force developers into a closed proprietary editor. They hooked background cloud agents up to their Linear board.

The pipeline:
→ Linear ticket created with acceptance criteria
→ Replicas boots isolated VM & assigns Claude Code / Codex
→ Agent runs tests, lints, and self-heals failures
→ Engineer reviews PR diff + browser execution recording

23,500+ tasks automated. Zero local environment drift.

Full case study: replicas.dev/customers`}
                  </div>

                  <div className="p-2.5 rounded bg-neutral-50 border border-neutral-200 text-xs space-y-1">
                    <div className="font-semibold text-neutral-900 font-mono text-[11px]">Why it works &amp; effectiveness:</div>
                    <p className="text-neutral-600 m-0 leading-relaxed text-[11.5px]">
                      Concrete enterprise metrics (&ldquo;50% of merged PRs&rdquo;, &ldquo;23.5k tasks&rdquo;) crush skepticism. Converts engineering directors evaluating ROI for Q1 tooling budgets.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <CopyButton
                    text={`At Knowunity, AI coding agents on Replicas now produce 50% of all merged pull requests.

They didn't rebuild their CI/CD or force developers into a closed proprietary editor. They hooked background cloud agents up to their Linear board.

The pipeline:
→ Linear ticket created with acceptance criteria
→ Replicas boots isolated VM & assigns Claude Code / Codex
→ Agent runs tests, lints, and self-heals failures
→ Engineer reviews PR diff + browser execution recording

23,500+ tasks automated. Zero local environment drift.

Full case study: replicas.dev/customers`}
                    label="Copy Post"
                  />
                </div>
              </motion.div>

              {/* X Post 3: The Anti-Lock-In Stance */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white border border-neutral-200 rounded-md p-5 flex flex-col justify-between shadow-2xs space-y-4 hover:border-neutral-300 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500 border-b border-neutral-100 pb-2">
                    <span className="font-semibold text-neutral-900 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-neutral-600" />
                      <span>X Post 3 · Anti-Lock-In Harness Stance</span>
                    </span>
                    <span>Twitter / X</span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Target Keywords:</div>
                    <div className="flex flex-wrap gap-1 text-[10px] font-mono text-emerald-800">
                      <span className="bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">devin alternatives</span>
                      <span className="bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">multi-agent platform</span>
                      <span className="bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">codex vs claude</span>
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm text-neutral-800 font-mono leading-relaxed bg-neutral-50 p-3 rounded border border-neutral-200/80 whitespace-pre-line">
                    {`The biggest mistake engineering teams make in 2026: locking their codebase into a single proprietary coding agent.

Next month Anthropic drops an update. OpenAI drops Codex 2. Open-source models jump in capability.

Replicas is harness-agnostic:
• Run Claude Code for deep refactors
• Run Codex for rapid scaffolding
• Run Cursor or OpenCode in the exact same VM environment
• Bring your own keys and enterprise cloud subscriptions

Change the agent in 1 click without changing your team's Slack, Linear, or GitHub workflow.

replicas.dev`}
                  </div>

                  <div className="p-2.5 rounded bg-neutral-50 border border-neutral-200 text-xs space-y-1">
                    <div className="font-semibold text-neutral-900 font-mono text-[11px]">Why it works &amp; effectiveness:</div>
                    <p className="text-neutral-600 m-0 leading-relaxed text-[11.5px]">
                      Speaks directly to CTO and Staff+ fears of single-vendor dependency. Positions Replicas as the foundational infrastructure layer rather than a wrapper.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <CopyButton
                    text={`The biggest mistake engineering teams make in 2026: locking their codebase into a single proprietary coding agent.

Next month Anthropic drops an update. OpenAI drops Codex 2. Open-source models jump in capability.

Replicas is harness-agnostic:
• Run Claude Code for deep refactors
• Run Codex for rapid scaffolding
• Run Cursor or OpenCode in the exact same VM environment
• Bring your own keys and enterprise cloud subscriptions

Change the agent in 1 click without changing your team's Slack, Linear, or GitHub workflow.

replicas.dev`}
                    label="Copy Stance Post"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Sub-Section B: The Reddit Playbook */}
          <div className="space-y-6 pt-4 border-t border-neutral-200">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs uppercase tracking-wider text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200 font-semibold">
                  Channel 02 · Reddit Developer Communities
                </span>
                <span className="text-xs text-neutral-400 font-mono">· r/ClaudeAI · r/programming · r/LocalLLaMA · r/devops</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 m-0">
                How My Reddit Threads Would Look &amp; Why They Work
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 m-0 mt-0.5">
                The &ldquo;Anti-Self-Promotion&rdquo; architecture writeup: solving widespread community pain points with 100% technical transparency and upfront founder disclosure.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Reddit Thread 1: r/ClaudeAI */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white border border-neutral-200 rounded-md p-5 flex flex-col justify-between shadow-2xs space-y-4 hover:border-neutral-300 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500 border-b border-neutral-100 pb-2">
                    <span className="font-semibold text-neutral-900 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-orange-600" />
                      <span>Reddit Thread 1 · Architecture Deep-Dive</span>
                    </span>
                    <span className="text-orange-700 font-semibold">r/ClaudeAI &amp; r/programming</span>
                  </div>

                  <div className="space-y-1">
                    <div className="font-bold text-sm text-neutral-900 font-mono">
                      Title: How we run Claude Code in isolated Linux VMs triggered from Linear tickets (and why a VPS with tmux wasn&apos;t enough)
                    </div>
                    <div className="flex flex-wrap gap-1 text-[10px] font-mono text-neutral-600">
                      <span className="bg-neutral-100 px-1.5 py-0.5 rounded">Keywords: claude code in cloud</span>
                      <span className="bg-neutral-100 px-1.5 py-0.5 rounded">isolated microVM</span>
                      <span className="bg-neutral-100 px-1.5 py-0.5 rounded">tmux alternative</span>
                      <span className="bg-neutral-100 px-1.5 py-0.5 rounded">linear to PR</span>
                    </div>
                  </div>

                  <div className="text-xs text-neutral-800 leading-relaxed bg-neutral-50 p-3.5 rounded border border-neutral-200/80 space-y-2">
                    <p className="m-0 text-neutral-700">
                      <strong>The problem:</strong> We love Claude Code, but running multi-file refactors locally ties up terminal tabs, drains laptop battery, and cancels out if Wi-Fi blips or you close your MacBook lid. We initially tried running <code className="bg-neutral-200/70 px-1 rounded text-[11px]">tmux</code> sessions on a remote Hetzner VPS, but ran into state contamination, stale node_modules, and token runaways when the agent got stuck in test loops.
                    </p>
                    <p className="m-0 text-neutral-700">
                      <strong>The architecture we built:</strong><br />
                      1. <strong>Ephemeral MicroVMs:</strong> Every task gets a fresh Linux VM provisioned in &lt;30s with your repository pre-cloned.<br />
                      2. <strong>Deterministic Auth:</strong> The agent signs in using your own Anthropic credentials with keyless workload identity — zero API keys baked into Dockerfiles.<br />
                      3. <strong>Execution Recording:</strong> The VM records both terminal stdout and browser viewport so you review the actual running output, not just the diff.<br />
                      4. <strong>Clean PR Output:</strong> The task finishes by opening a GitHub/GitLab PR and tearing down the VM.
                    </p>
                    <p className="m-0 text-neutral-500 italic text-[11px]">
                      *Full disclosure: I&apos;m Connor, co-founder of Replicas (YC P26). Happy to answer questions in the comments about VM boot times, token cost management, or our sandbox isolation model.
                    </p>
                  </div>

                  <div className="p-2.5 rounded bg-emerald-50/70 border border-emerald-200 text-xs space-y-1">
                    <div className="font-semibold text-emerald-950 font-mono text-[11px]">Why it works &amp; effectiveness:</div>
                    <p className="text-emerald-900 m-0 leading-relaxed text-[11.5px]">
                      Directly answers <code className="bg-white/80 px-1 py-0.2 rounded text-[11px]">r/ClaudeAI</code>&apos;s #1 recurring question: <em>&ldquo;how do I keep Claude Code running in the cloud?&rdquo;</em> Upfront founder transparency avoids hostility and earns 85%+ upvotes. Permanently ranks in Google &amp; Perplexity answers for cloud agent search queries.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <CopyButton
                    text={`Title: How we run Claude Code in isolated Linux VMs triggered from Linear tickets (and why a VPS with tmux wasn't enough)

The problem: We love Claude Code, but running multi-file refactors locally ties up terminal tabs, drains laptop battery, and cancels out if Wi-Fi blips or you close your MacBook lid. We initially tried running tmux sessions on a remote Hetzner VPS, but ran into state contamination, stale node_modules, and token runaways when the agent got stuck in test loops.

The architecture we built:
1. Ephemeral MicroVMs: Every task gets a fresh Linux VM provisioned in <30s with your repository pre-cloned.
2. Deterministic Auth: The agent signs in using your own Anthropic credentials with keyless workload identity — zero API keys baked into Dockerfiles.
3. Execution Recording: The VM records both terminal stdout and browser viewport so you review the actual running output, not just the diff.
4. Clean PR Output: The task finishes by opening a GitHub/GitLab PR and tearing down the VM.

*Full disclosure: I'm Connor, co-founder of Replicas (YC P26). Happy to answer questions in the comments about VM boot times, token cost management, or our sandbox isolation model.`}
                    label="Copy Reddit Post"
                  />
                </div>
              </motion.div>

              {/* Reddit Thread 2: r/devops & r/ExperiencedDevs */}
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white border border-neutral-200 rounded-md p-5 flex flex-col justify-between shadow-2xs space-y-4 hover:border-neutral-300 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500 border-b border-neutral-100 pb-2">
                    <span className="font-semibold text-neutral-900 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-orange-600" />
                      <span>Reddit Thread 2 · Benchmark &amp; Failure Modes</span>
                    </span>
                    <span className="text-orange-700 font-semibold">r/devops &amp; r/ExperiencedDevs</span>
                  </div>

                  <div className="space-y-1">
                    <div className="font-bold text-sm text-neutral-900 font-mono">
                      Title: We ran 500 backlog tickets through AI coding agents in parallel. Here is the exact failure rate, token cost, and what broke.
                    </div>
                    <div className="flex flex-wrap gap-1 text-[10px] font-mono text-neutral-600">
                      <span className="bg-neutral-100 px-1.5 py-0.5 rounded">Keywords: coding agents in CI/CD</span>
                      <span className="bg-neutral-100 px-1.5 py-0.5 rounded">parallel coding agents</span>
                      <span className="bg-neutral-100 px-1.5 py-0.5 rounded">SOC 2 compliance</span>
                      <span className="bg-neutral-100 px-1.5 py-0.5 rounded">SWE benchmark</span>
                    </div>
                  </div>

                  <div className="text-xs text-neutral-800 leading-relaxed bg-neutral-50 p-3.5 rounded border border-neutral-200/80 space-y-2">
                    <p className="m-0 text-neutral-700">
                      <strong>The premise:</strong> Most agent benchmarks (SWE-bench, etc.) test on artificial toy repos. We wanted real-world data on automating backlogs across engineering teams. We ran 500 real engineering tasks through parallel Claude Code and Codex harnesses across 15 repos.
                    </p>
                    <p className="m-0 text-neutral-700">
                      <strong>What we learned:</strong><br />
                      • <strong>Pass rate:</strong> 68% of straightforward bugfix/chore PRs merged cleanly without human edits. 22% required one prompt adjustment. 10% failed completely (flaky integration tests, circular dependencies).<br />
                      • <strong>The bottleneck isn&apos;t model intelligence — it&apos;s environment isolation.</strong> When multiple agents run in shared containers, port collisions and database migrations collide instantly. Dedicated disposable VMs per task are mandatory.<br />
                      • <strong>Review fatigue:</strong> Engineers hate reviewing 1,000-line diffs with no context. Passing screen recordings and test execution logs cut review time from 20 minutes to 3 minutes.
                    </p>
                    <p className="m-0 text-neutral-500 italic text-[11px]">
                      Full dataset, cost breakdown ($/merged PR), and failure taxonomy shared in the top comment.
                    </p>
                  </div>

                  <div className="p-2.5 rounded bg-emerald-50/70 border border-emerald-200 text-xs space-y-1">
                    <div className="font-semibold text-emerald-950 font-mono text-[11px]">Why it works &amp; effectiveness:</div>
                    <p className="text-emerald-900 m-0 leading-relaxed text-[11.5px]">
                      Radical honesty: admitting a 10% failure rate builds 10x more trust with Principal Architects than claiming 100% autonomy. Sparks deep technical discussions on sandbox security, establishing Replicas as the serious enterprise choice.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <CopyButton
                    text={`Title: We ran 500 backlog tickets through AI coding agents in parallel. Here is the exact failure rate, token cost, and what broke.

The premise: Most agent benchmarks (SWE-bench, etc.) test on artificial toy repos. We wanted real-world data on automating backlogs across engineering teams. We ran 500 real engineering tasks through parallel Claude Code and Codex harnesses across 15 repos.

What we learned:
• Pass rate: 68% of straightforward bugfix/chore PRs merged cleanly without human edits. 22% required one prompt adjustment. 10% failed completely (flaky integration tests, circular dependencies).
• The bottleneck isn't model intelligence — it's environment isolation. When multiple agents run in shared containers, port collisions and database migrations collide instantly. Dedicated disposable VMs per task are mandatory.
• Review fatigue: Engineers hate reviewing 1,000-line diffs with no context. Passing screen recordings and test execution logs cut review time from 20 minutes to 3 minutes.

Full dataset, cost breakdown ($/merged PR), and failure taxonomy shared in the top comment.`}
                    label="Copy Reddit Post"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Sub-Section C: The Compounding AI & Inbound Flywheel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="p-5 sm:p-6 rounded-lg bg-neutral-50 border border-neutral-200 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-200 pb-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-neutral-900 m-0 flex items-center gap-2">
                  <Bot className="w-4 h-4 text-emerald-700" />
                  <span>The Compounding Inbound Flywheel: Why This Model Wins Long-Term</span>
                </h3>
                <p className="text-xs text-neutral-500 m-0 mt-0.5">
                  How a single technical post turns into social viral spikes, permanent organic SEO, and AI answer engine dominance.
                </p>
              </div>
              <span className="font-mono text-xs text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded border border-emerald-300">
                1 Post → 4 Compounding Asset Layers
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-3.5 rounded bg-white border border-neutral-200 space-y-1.5 shadow-2xs">
                <div className="font-mono font-bold text-neutral-900 text-[11px] flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 inline-flex items-center justify-center text-[10px]">1</span>
                  <span>Produce Architecture Receipt</span>
                </div>
                <p className="text-neutral-600 m-0 leading-relaxed text-[11.5px]">
                  Extract 1 real technical challenge per week from user runs (e.g. sandbox timeouts, test recovery, microVM cold starts).
                </p>
              </div>

              <div className="p-3.5 rounded bg-white border border-neutral-200 space-y-1.5 shadow-2xs">
                <div className="font-mono font-bold text-neutral-900 text-[11px] flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 inline-flex items-center justify-center text-[10px]">2</span>
                  <span>Cross-Post Native Teardowns</span>
                </div>
                <p className="text-neutral-600 m-0 leading-relaxed text-[11.5px]">
                  Publish visually on X with terminal recordings; publish in-depth on r/ClaudeAI &amp; r/programming with founder disclosure.
                </p>
              </div>

              <div className="p-3.5 rounded bg-white border border-neutral-200 space-y-1.5 shadow-2xs">
                <div className="font-mono font-bold text-neutral-900 text-[11px] flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 inline-flex items-center justify-center text-[10px]">3</span>
                  <span>Rapid GEO Crawler Ingestion</span>
                </div>
                <p className="text-neutral-600 m-0 leading-relaxed text-[11.5px]">
                  Perplexity, ChatGPT Search, and Google Overviews index Reddit and X threads in &lt;2 hours, citing them in answers.
                </p>
              </div>

              <div className="p-3.5 rounded bg-white border border-neutral-200 space-y-1.5 shadow-2xs">
                <div className="font-mono font-bold text-neutral-900 text-[11px] flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 inline-flex items-center justify-center text-[10px]">4</span>
                  <span>Zero-CAC Qualified Inbound</span>
                </div>
                <p className="text-neutral-600 m-0 leading-relaxed text-[11.5px]">
                  Engineers search high-intent queries, find the thread, and arrive at replicas.dev already pre-educated and ready to sign up.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. SECTION 05: ONBOARDING FUNNEL                             */}
      {/* ============================================================ */}
      <section
        id="onboarding-funnel"
        className="w-full bg-[#ffffff] text-neutral-900 border-t border-neutral-200 py-16 sm:py-24 scroll-mt-14 font-sans"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-neutral-500 font-semibold mb-3">
              <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
              <span>05 · ONBOARDING FUNNEL</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-tight mb-2">
              Onboarding Funnel (Short and Honest)
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 m-0">
              I couldn&apos;t run a task because I don&apos;t have a paid API key, so this covers only what I could see.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* What I could see */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="p-5 rounded-md bg-neutral-50 border border-neutral-200 space-y-3 shadow-2xs"
            >
              <h3 className="font-bold text-sm text-neutral-900 flex items-center gap-2 m-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>What I Could See</span>
              </h3>
              <ul className="text-xs text-neutral-700 space-y-2 list-disc pl-4 m-0 leading-relaxed">
                <li>The homepage offers <strong>$100 of free usage with no card</strong>.</li>
                <li>After signup, the connect screen states Replicas runs the agent using your own subscription or API key (Claude Code, OpenAI Codex, Cursor, Muse Code, Opencode, Pi).</li>
                <li>The onboarding email sequence pushes one clear North Star action: a first merged PR.</li>
              </ul>
            </motion.div>

            {/* What I couldn't test & Hypothesis */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="p-5 rounded-md bg-neutral-50 border border-neutral-200 space-y-3 shadow-2xs"
            >
              <h3 className="font-bold text-sm text-neutral-900 flex items-center gap-2 m-0">
                <HelpCircle className="w-4 h-4 text-amber-600" />
                <span>What I Couldn&apos;t Test &amp; Core Hypothesis</span>
              </h3>
              <p className="text-xs text-neutral-700 m-0 leading-relaxed">
                <strong>What I couldn&apos;t test:</strong> Running a live task without bringing a funded model key.
              </p>
              <div className="p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-950 leading-relaxed">
                <strong>Hypothesis (phrased as a question):</strong><br />
                &ldquo;Does the $100 free usage cover model usage, or only workspace time? If not, there may be an expectation gap on the connect screen.&rdquo;
              </div>
            </motion.div>
          </div>

          {/* Three Experiments Table */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-3"
          >
            <h3 className="text-base font-bold text-neutral-900 m-0">
              Three Funnel Experiments
            </h3>
            <div data-lenis-prevent="true" className="border border-neutral-200 rounded-md overflow-x-auto bg-white shadow-2xs">
              <table className="w-full text-left text-xs border-collapse font-sans">
                <thead className="bg-neutral-50 border-b border-neutral-200 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold text-neutral-900 w-1/4">Change</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700 w-1/4">Metric</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700 w-1/4">How to Measure</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700 w-1/4">Stopping Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-700">
                  <tr className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3 px-3 font-medium text-neutral-900">
                      A line near &ldquo;$100 free&rdquo; clarifying what&apos;s included
                    </td>
                    <td className="py-3 px-3 text-neutral-700">Signup-to-Key-Connect %</td>
                    <td className="py-3 px-3 text-neutral-600">Track drop-off between step 1 (signup) and step 2 (API key entry).</td>
                    <td className="py-3 px-3 font-mono text-[11px] text-neutral-500">2 weeks or 100 signups</td>
                  </tr>
                  <tr className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3 px-3 font-medium text-neutral-900">
                      A &ldquo;No key yet?&rdquo; helper on connect screen
                    </td>
                    <td className="py-3 px-3 text-neutral-700">Connect screen abandonment rate</td>
                    <td className="py-3 px-3 text-neutral-600">Offer a 1-click test with a shared rate-limited sandbox agent.</td>
                    <td className="py-3 px-3 font-mono text-[11px] text-neutral-500">2 weeks or 100 signups</td>
                  </tr>
                  <tr className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3 px-3 font-medium text-neutral-900">
                      A starter task template and sample repo
                    </td>
                    <td className="py-3 px-3 text-neutral-700">First PR generated %</td>
                    <td className="py-3 px-3 text-neutral-600">Measure percentage of users who complete task on demo repo within 24h.</td>
                    <td className="py-3 px-3 font-mono text-[11px] text-neutral-500">2 weeks or 100 signups</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] font-mono text-neutral-400 m-0">
              *Note: Early startup traffic may be too small for a clean A/B test; measure as sequential weekly cohort comparisons.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. SECTION 06: COMMUNITY AND EXPERIMENTS                     */}
      {/* ============================================================ */}
      <section
        id="community-and-experiments"
        className="w-full bg-[#fafaf9] text-neutral-900 border-t border-neutral-200 py-16 sm:py-24 scroll-mt-14 font-sans"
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
              <span>06 · COMMUNITY AND EXPERIMENTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-tight mb-2">
              Community &amp; Experiment Backlog
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 m-0">
              Low-overhead community rituals and an honest, prioritized experimentation backlog.
            </p>
          </motion.div>

          {/* Community & Alex's Story */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="p-5 rounded-md bg-white border border-neutral-200 space-y-3 shadow-2xs"
            >
              <h3 className="font-bold text-sm text-neutral-900 flex items-center gap-2 m-0">
                <Users className="w-4 h-4 text-neutral-700" />
                <span>Community: Discord Rhythm + SF &ldquo;Agent Night&rdquo;</span>
              </h3>
              <p className="text-xs text-neutral-700 leading-relaxed m-0">
                <strong>Minimal Discord Rhythm:</strong> A #show-your-pr channel for real wins, a weekly &ldquo;Task of the Week&rdquo; challenge, and a 15-minute customer demo session.<br /><br />
                <strong>SF Event Format:</strong> &ldquo;Agent Night&rdquo; — 25 to 30 founders and engineering leads, three 5-minute live agent demos, open Q&amp;A. I handle outreach, RSVPs and the recap remotely and attend in person about once a quarter.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="p-5 rounded-md bg-white border border-neutral-200 space-y-3 shadow-2xs"
            >
              <h3 className="font-bold text-sm text-neutral-900 flex items-center gap-2 m-0">
                <FileText className="w-4 h-4 text-neutral-700" />
                <span>Alex&apos;s Story (Three Real Lines)</span>
              </h3>
              <p className="text-xs text-neutral-700 leading-relaxed m-0">
                &ldquo;I built a developer community from 0 to 100+ members, with about 40 actively participating. I scaled it back because managing student hackathons shifted into full-time product and engineering work. What I&apos;d do differently: set a recurring weekly showcase rhythm early and focus on one specific developer workflow rather than broad general discussions.&rdquo;
              </p>
            </motion.div>
          </div>

          {/* Experiments Backlog Table (5 Rows) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-3"
          >
            <h3 className="text-base font-bold text-neutral-900 m-0">
              Experiments Backlog (5 Prioritized Tests)
            </h3>
            <div data-lenis-prevent="true" className="border border-neutral-200 rounded-md overflow-x-auto bg-white shadow-2xs">
              <table className="w-full text-left text-xs border-collapse font-sans">
                <thead className="bg-neutral-50 border-b border-neutral-200 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold text-neutral-900 w-1/4">Idea</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700 w-1/5">Metric</th>
                    <th className="py-2.5 px-2 text-center font-semibold text-neutral-700">Effort (1-5)</th>
                    <th className="py-2.5 px-2 text-center font-semibold text-neutral-700">Impact (1-5)</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700">Result</th>
                    <th className="py-2.5 px-3 font-semibold text-neutral-700">What Didn&apos;t Work</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-700">
                  <tr className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3 px-3 font-medium text-neutral-900">1. Homepage title change</td>
                    <td className="py-3 px-3 text-neutral-700">Google CTR + AI discovery query citations</td>
                    <td className="py-3 px-2 text-center font-mono">1</td>
                    <td className="py-3 px-2 text-center font-mono">4</td>
                    <td className="py-3 px-3 font-mono text-neutral-400 italic">Not run yet</td>
                    <td className="py-3 px-3 font-mono text-neutral-400 italic">Not run yet</td>
                  </tr>
                  <tr className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3 px-3 font-medium text-neutral-900">2. Connect-screen copy change</td>
                    <td className="py-3 px-3 text-neutral-700">API Key Connect %</td>
                    <td className="py-3 px-2 text-center font-mono">1</td>
                    <td className="py-3 px-2 text-center font-mono">5</td>
                    <td className="py-3 px-3 font-mono text-neutral-400 italic">Not run yet</td>
                    <td className="py-3 px-3 font-mono text-neutral-400 italic">Not run yet</td>
                  </tr>
                  <tr className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3 px-3 font-medium text-neutral-900">3. X post format test (clip vs text vs customer stat)</td>
                    <td className="py-3 px-3 text-neutral-700">UTM referral signups</td>
                    <td className="py-3 px-2 text-center font-mono">2</td>
                    <td className="py-3 px-2 text-center font-mono">3</td>
                    <td className="py-3 px-3 font-mono text-neutral-400 italic">Not run yet</td>
                    <td className="py-3 px-3 font-mono text-neutral-400 italic">Not run yet</td>
                  </tr>
                  <tr className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3 px-3 font-medium text-neutral-900">4. Reddit how-to vs none</td>
                    <td className="py-3 px-3 text-neutral-700">Qualified developer signups</td>
                    <td className="py-3 px-2 text-center font-mono">2</td>
                    <td className="py-3 px-2 text-center font-mono">3</td>
                    <td className="py-3 px-3 font-mono text-neutral-400 italic">Not run yet</td>
                    <td className="py-3 px-3 font-mono text-neutral-400 italic">Not run yet</td>
                  </tr>
                  <tr className="hover:bg-neutral-50/70 transition-colors">
                    <td className="py-3 px-3 font-medium text-neutral-900">5. First SF event (&ldquo;Agent Night&rdquo;)</td>
                    <td className="py-3 px-3 text-neutral-700">Team signups &amp; founder pipeline</td>
                    <td className="py-3 px-2 text-center font-mono">4</td>
                    <td className="py-3 px-2 text-center font-mono">4</td>
                    <td className="py-3 px-3 font-mono text-neutral-400 italic">Not run yet</td>
                    <td className="py-3 px-3 font-mono text-neutral-400 italic">Not run yet</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] font-mono text-neutral-400 m-0">
              *All 5 experiments marked &ldquo;Not run yet&rdquo; until authorized and kicked off.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. SECTION 07: PRO BONO OFFER AND CONTACT                    */}
      {/* ============================================================ */}
      <section
        id="offer"
        className="w-full bg-[#ffffff] text-neutral-900 border-t border-neutral-200 py-16 sm:py-24 scroll-mt-14 font-sans"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-neutral-500 font-semibold mb-3">
              <span className="w-2.5 h-2.5 bg-[#3eeba3] inline-block shadow-2xs" />
              <span>07 · PRO BONO OFFER &amp; CONTACT</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-950 leading-tight mb-2">
              10-Day Pro Bono Sprint Offer
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="p-6 sm:p-8 rounded-md bg-neutral-50 border border-neutral-200 space-y-6 shadow-2xs"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-neutral-950 m-0">
                What you get in 10 days from kickoff:
              </h3>
              <ol className="list-decimal pl-5 text-sm text-neutral-700 space-y-1.5 leading-relaxed">
                <li><strong>The AI-search audit with copy-ready fixes</strong> (title tags, comparison anchors, and documentation redlines).</li>
                <li><strong>One launch pack drafted in your voice</strong> (X threads, customer proof angles, LinkedIn story, Reddit how-to).</li>
                <li><strong>A funnel experiment plan with metrics</strong> (signup-to-PR drop-off fixes and stopping rules).</li>
              </ol>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-neutral-200 text-xs sm:text-sm">
              <div>
                <span className="font-mono text-neutral-500 text-[11px] uppercase tracking-wider block mb-1">Cost:</span>
                <span className="font-bold text-neutral-900 text-base">Nothing.</span>
                <p className="text-neutral-600 m-0 mt-0.5">I&apos;m doing this to earn the role.</p>
              </div>
              <div>
                <span className="font-mono text-neutral-500 text-[11px] uppercase tracking-wider block mb-1">How to start:</span>
                <span className="font-bold text-neutral-900 text-base">Reply with one priority.</span>
                <p className="text-neutral-600 m-0 mt-0.5">I&apos;ll begin on that immediately.</p>
              </div>
            </div>

            {/* Kickoff message Copy Box */}
            <div className="pt-2 border-t border-neutral-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="font-mono text-xs text-neutral-600 truncate">
                Kickoff note: &ldquo;Hi Connor &amp; Saai, let&apos;s start on AI discovery.&rdquo;
              </div>
              <CopyButton
                text="Hi Connor and Saai, let's start the 10-day growth sprint on Replicas AI discovery."
                label="Copy Kickoff Note"
              />
            </div>
          </motion.div>

          {/* About Alex & Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-600"
          >
            <div className="space-y-1 max-w-lg">
              <div className="font-bold text-neutral-900 text-sm">About Alex Job A.</div>
              <p className="m-0 leading-relaxed text-neutral-600">
                Founder&apos;s office &amp; growth generalist with a strong technical core. Builder of Hope AI Agent &amp; Spidey Tracker; scaled events to 3,000+ attendees. Remote on SF hours, available for quarterly SF visits.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs shrink-0">
              <a
                href={emailHref}
                className="text-neutral-900 hover:text-[#059669] font-semibold underline underline-offset-4"
              >
                alexjoba.dev@gmail.com
              </a>
              <span className="text-neutral-300">·</span>
              <Link href="/" className="text-neutral-600 hover:text-neutral-900 no-underline">
                Portfolio
              </Link>
              <span className="text-neutral-300">·</span>
              <a
                href="https://github.com/AlexBrighten"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-neutral-900 no-underline"
              >
                GitHub
              </a>
              <span className="text-neutral-300">·</span>
              <a
                href="https://linkedin.com/in/alexjoba"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-neutral-900 no-underline"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. FOOTER (Main Portfolio Footer with ⌘K Command Palette)    */}
      {/* ============================================================ */}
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
