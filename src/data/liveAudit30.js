// Auto-generated from verified Google Grounded Search outputs (Nov 26, 2026)
// 30 brand-neutral prompts | 253 per-prompt URLs (240 unique URLs, 0 unresolved redirects)

export const LIVE_30_SUMMARY = {
  dateRun: "November 26, 2026",
  engine: "Google Grounded Search (live)",
  otherEnginesStatus: "Perplexity, ChatGPT, Claude & Grok web UIs unrun here (Chrome remote debugging unavailable; see 10-prompt Notion baseline below)",
  totalPrompts: 30,
  mentionedCount: 7,
  citationOnlyCount: 2,
  absentCount: 21,
  perPromptUrls: 253,
  uniqueUrls: 240,
  replicasDomainPrompts: 8,
};

export const TOP_CITED_DOMAINS_30 = [
  { domain: "github.com", prompts: 11, urls: 15, note: "antigravity-cli, 9router, openchamber, awesome-agent, opencode-cloud, textdm" },
  { domain: "replicas.dev", prompts: 8, urls: 10, note: "gpu-sandboxes, sentry, conductor/cursor/replit/copilot/claude-code alternatives" },
  { domain: "claude.com", prompts: 7, urls: 8, note: "Claude Code, Claude Ship, Managed Agents, Sentry case study" },
  { domain: "northflank.com", prompts: 6, urls: 7, note: "cloud harnesses, Devin alternatives, enterprise VPC, sandbox benchmarks" },
  { domain: "dev.to", prompts: 6, urls: 7, note: "parallel agents, Linear-to-PR, mobile remote, GitLab self-hosted, snapshots" },
  { domain: "medium.com", prompts: 6, urls: 7, note: "voice agents, Gemini 4 Neon, Jules testing, CI/CD & M1 Mac runners" },
  { domain: "reddit.com", prompts: 5, urls: 5, note: "r/ClaudeAI, r/AI_Agents, r/conductorbuild, r/automation, r/cursor" },
  { domain: "youtube.com", prompts: 4, urls: 5, note: "parallel agents, iMessage texting, GitLab agent, OpenCode cloud" },
  { domain: "kellton.com", prompts: 4, urls: 4, note: "best-ai-coding-agents-developers" },
  { domain: "futureagi.com", prompts: 4, urls: 4, note: "best-ai-coding-agents-2026 & multi-agent frameworks" },
];

export const LIVE_30_PROMPTS = [
  {
    "id": 1,
    "batch": 1,
    "prompt": "What are the best cloud coding agents for engineering teams?",
    "origin": "Kept (Notion P01)",
    "status": "citation_only",
    "statusDetail": "Citation-only ([4] footnote; omitted from text)",
    "tools": "Devin, Factory (Droid), GitHub Copilot Cloud Agent, Cursor (Cloud Agents), Coder, Claude Code (Agent Teams), OpenHands / OpenCode.",
    "sources": [
      {
        "label": "kellton.com",
        "url": "https://www.kellton.com/kellton-tech-blog/best-ai-coding-agents-developers"
      },
      {
        "label": "getmaxim.ai",
        "url": "https://www.getmaxim.ai/articles/13-best-ai-coding-agents-for-enterprise-teams/"
      },
      {
        "label": "beevr.ai",
        "url": "https://beevr.ai/blog/ai-dev-agent-platforms-2026"
      },
      {
        "label": "replicas.dev",
        "url": "https://replicas.dev/resources/best-ai-coding-tools-2026"
      },
      {
        "label": "chatgpt.com",
        "url": "https://learn.chatgpt.com/guides/build-ai-native-engineering-team"
      },
      {
        "label": "jetbrains.com",
        "url": "https://junie.jetbrains.com/blog/best-ai-coding-agents/"
      },
      {
        "label": "ment.tech",
        "url": "https://www.ment.tech/blog/top-10-ai-coding-agents-for-software-development-in-2026/"
      },
      {
        "label": "kimi.ai",
        "url": "https://www.kimi.ai/resources/agent-teams-in-claude-code"
      },
      {
        "label": "builder.io",
        "url": "https://www.builder.io/blog/claude-agent-teams-explained-what-it-is-and-how-to-actually-use-it"
      },
      {
        "label": "futureagi.com",
        "url": "https://futureagi.com/blog/best-ai-coding-agents-2026/"
      },
      {
        "label": "coworker.ai",
        "url": "https://coworker.ai/use-cases/engineering"
      }
    ]
  },
  {
    "id": 2,
    "batch": 1,
    "prompt": "Which tools let me run Claude Code or Codex in the cloud instead of on my laptop?",
    "origin": "Kept (Notion P02)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Claude Code Cloud Sessions / Routines, Conductor *(still recommended despite Nov 20 cloud shutdown)*, Northflank (Cloud Harnesses), Murmur, Cursor Background Agents, DIY VPS + SSH + tmux + Tailscale.",
    "sources": [
      {
        "label": "northflank.com",
        "url": "https://northflank.com/blog/run-claude-code-in-the-cloud"
      },
      {
        "label": "macroscope.com",
        "url": "https://macroscope.com/content/how-to-run-claude-code-in-the-cloud"
      },
      {
        "label": "claude.com",
        "url": "https://code.claude.com/docs/en/web-quickstart"
      },
      {
        "label": "openhelm.ai",
        "url": "https://www.openhelm.ai/blog/run-claude-code-in-the-cloud"
      },
      {
        "label": "claude.com",
        "url": "https://code.claude.com/docs/en/claude-code-on-the-web"
      },
      {
        "label": "conductor.build",
        "url": "https://www.conductor.build/"
      },
      {
        "label": "agentvera.dev",
        "url": "https://agentvera.dev/en/blog/claude-code-remote-server/"
      },
      {
        "label": "reddit.com",
        "url": "https://www.reddit.com/r/ClaudeAI/comments/1s4wngy/how_are_you_guys_running_a_fully_remote_alwayson/"
      }
    ]
  },
  {
    "id": 3,
    "batch": 1,
    "prompt": "What's the best way to run multiple AI coding agents in parallel?",
    "origin": "Kept (Notion P03)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Git Worktrees, Parallel Code, Worktrunk, Claude Code Desktop, GitHub Copilot app, tmux, LangGraph, Microsoft Agent Framework, CrewAI.",
    "sources": [
      {
        "label": "dev.to",
        "url": "https://dev.to/therealmrmumba/best-tools-for-managing-parallel-ai-coding-agents-in-2026-4on4"
      },
      {
        "label": "youtube.com",
        "url": "https://www.youtube.com/shorts/w3lDhsZ1pfo"
      },
      {
        "label": "huggingface.co",
        "url": "https://discuss.huggingface.co/t/what-s-the-best-tool-for-running-multiple-coding-agents-in-parallel/180694"
      },
      {
        "label": "parallelcode.app",
        "url": "https://parallelcode.app/compare/"
      },
      {
        "label": "youtube.com",
        "url": "https://www.youtube.com/watch?v=ZdL4-52zWIg"
      },
      {
        "label": "codeagentswarm.com",
        "url": "https://www.codeagentswarm.com/en/guides/best-tools-to-run-multiple-ai-coding-agents"
      },
      {
        "label": "reddit.com",
        "url": "https://www.reddit.com/r/AI_Agents/comments/1st2gkt/how_are_you_managing_multiple_coding_agents_in/"
      },
      {
        "label": "quora.com",
        "url": "https://www.quora.com/What-tools-can-run-multiple-AI-coding-agents-in-parallel"
      },
      {
        "label": "splunk.com",
        "url": "https://www.splunk.com/en_us/blog/learn/agent-frameworks.html"
      },
      {
        "label": "rework.com",
        "url": "https://resources.rework.com/tools/ai-agents/best-multi-agent-frameworks-2026"
      },
      {
        "label": "futureagi.com",
        "url": "https://futureagi.com/blog/best-multi-agent-frameworks-2026/"
      },
      {
        "label": "ayautomate.com",
        "url": "https://www.ayautomate.com/blog/best-multi-agent-frameworks"
      }
    ]
  },
  {
    "id": 4,
    "batch": 1,
    "prompt": "What are good Devin alternatives?",
    "origin": "Kept (Notion P08)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Claude Code, GitHub Copilot Cloud Agent, Cursor (Cloud Agents), OpenAI Codex, OpenHands, Cline, Aider, Factory (Droids).",
    "sources": [
      {
        "label": "ment.tech",
        "url": "https://www.ment.tech/blog/top-10-ai-coding-agents-for-software-development-in-2026/"
      },
      {
        "label": "openhands.dev",
        "url": "https://www.openhands.dev/blog/devin-ai-alternatives"
      },
      {
        "label": "beevr.ai",
        "url": "https://beevr.ai/blog/ai-dev-agent-platforms-2026"
      },
      {
        "label": "northflank.com",
        "url": "https://northflank.com/blog/top-devin-ai-alternatives-for-autonomous-coding"
      },
      {
        "label": "rework.com",
        "url": "https://resources.rework.com/tools/ai-coding/best-devin-alternatives"
      },
      {
        "label": "deska.dev",
        "url": "https://deska.dev/blog/devin-alternative"
      },
      {
        "label": "eigent.ai",
        "url": "https://www.eigent.ai/blog/devin-alternative"
      },
      {
        "label": "plavno.io",
        "url": "https://plavno.io/blog/best-ai-coding-agents"
      },
      {
        "label": "futureagi.com",
        "url": "https://futureagi.com/blog/best-ai-coding-agents-2026/"
      },
      {
        "label": "nanocorp.so",
        "url": "https://www.nanocorp.so/blog/devin-alternatives"
      },
      {
        "label": "encore.dev",
        "url": "https://encore.dev/articles/best-ai-coding-agents"
      },
      {
        "label": "kellton.com",
        "url": "https://www.kellton.com/kellton-tech-blog/best-ai-coding-agents-developers"
      }
    ]
  },
  {
    "id": 5,
    "batch": 1,
    "prompt": "What are the best Google Jules alternatives before it shuts down in December 2026?",
    "origin": "New (Replaces weak prompts)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Devin, OpenHands, GitHub Copilot Coding Agent, Claude Code, Aider, Google Antigravity, Cursor.",
    "sources": [
      {
        "label": "jules.google",
        "url": "https://jules.google/docs/changelog/2026-10-29/"
      },
      {
        "label": "daily.dev",
        "url": "https://daily.dev/posts/google-is-shutting-down-jules-and-moving-its-coding-agent-work-to-antigravity-qfzrufkpz"
      },
      {
        "label": "explainx.ai",
        "url": "https://explainx.ai/blog/google-jules-shutdown-december-31-antigravity-export-guide-2026"
      },
      {
        "label": "datacamp.com",
        "url": "https://www.datacamp.com/tutorial/google-jules"
      },
      {
        "label": "kie.ai",
        "url": "https://kie.ai/blog/what-is-jules"
      },
      {
        "label": "medium.com",
        "url": "https://medium.com/@aimbebe.r/testing-jules-googles-new-ai-coding-partner-7cdd6bf3d5d3"
      }
    ]
  },
  {
    "id": 6,
    "batch": 1,
    "prompt": "What are the best Conductor Cloud alternatives for running coding agents?",
    "origin": "New",
    "status": "mentioned",
    "statusDetail": "Mentioned (#3 in Direct Cloud) + cited directly",
    "tools": "Boxes.dev, Cursor Cloud Agents, Replicas, Superconductor, AOSplane, Orca, T3 Code, Parallel Code, Paradev, Ando, Emdash / Maestro.",
    "sources": [
      {
        "label": "replicas.dev",
        "url": "https://replicas.dev/resources/conductor-alternatives"
      },
      {
        "label": "bodegaone.ai",
        "url": "https://www.bodegaone.ai/blog/conductor-alternatives-after-meta"
      },
      {
        "label": "ando.so",
        "url": "https://www.ando.so/conductor-alternatives"
      },
      {
        "label": "traycer.ai",
        "url": "https://traycer.ai/compare/conductor-alternatives"
      },
      {
        "label": "reddit.com",
        "url": "https://www.reddit.com/r/conductorbuild/comments/1xop586/megathread_conductor_alternatives/"
      },
      {
        "label": "flaviocopes.com",
        "url": "https://flaviocopes.com/conductor-alternatives/"
      },
      {
        "label": "nimbalyst.com",
        "url": "https://nimbalyst.com/blog/best-conductor-alternatives-2026/"
      },
      {
        "label": "parallelcode.app",
        "url": "https://parallelcode.app/compare/parallel-code-vs-conductor/"
      },
      {
        "label": "daily.dev",
        "url": "https://daily.dev/posts/best-open-source-conductor-alternatives-for-coding-agents-gcsjkdnek"
      },
      {
        "label": "ayautomate.com",
        "url": "https://www.ayautomate.com/conductor-alternatives"
      }
    ]
  },
  {
    "id": 7,
    "batch": 1,
    "prompt": "How can I run Google Antigravity CLI or Gemini 4 Neon coding tasks in the cloud instead of on my laptop?",
    "origin": "New (Nov 24 release hook)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Google Cloud Workstations / Linux VPS + agy remote-control, GitHub Codespaces, Google AI Studio / Gemini App.",
    "note": "Live Google AI Developers Forum thread literally asking *\"Can we just run Antigravity on the cloud?\"* (discuss.ai.google.dev) — Replicas is absent despite shipping agy in cloud VMs on Nov 24.",
    "sources": [
      {
        "label": "oyren.ai",
        "url": "https://oyren.ai/blog/antigravity-claude-code-codex-cloud-codespace"
      },
      {
        "label": "google.dev",
        "url": "https://discuss.ai.google.dev/t/can-we-just-run-antigravity-on-the-cloud/186485"
      },
      {
        "label": "github.com",
        "url": "https://github.com/google-antigravity/antigravity-cli"
      },
      {
        "label": "medium.com",
        "url": "https://medium.com/google-cloud/running-antigravity-on-a-browser-tab-6298bb7e47c4"
      },
      {
        "label": "google.com",
        "url": "https://colab.research.google.com/notebooks/antigravity_cli.ipynb"
      },
      {
        "label": "antigravity.google",
        "url": "https://antigravity.google/docs/getting-started/"
      },
      {
        "label": "blog.google",
        "url": "https://blog.google/intl/en-in/products/introducing-gemini-4-neon/"
      },
      {
        "label": "medium.com",
        "url": "https://medium.com/ai-engineering-simplified/google-gemini-4-neon-is-here-7-things-you-should-try-before-everyone-else-769079056511"
      },
      {
        "label": "towardsai.net",
        "url": "https://pub.towardsai.net/google-launches-gemini-4-neon-how-this-new-ai-model-handles-complex-coding-tasks-93c3b6d6dd1e"
      },
      {
        "label": "deepmind.google",
        "url": "https://deepmind.google/models/model-cards/gemini-4-neon/"
      }
    ]
  },
  {
    "id": 8,
    "batch": 1,
    "prompt": "How can I trigger and steer AI coding agents from my phone or by voice while away from my desk?",
    "origin": "New (Voice / commute / Mobile v2 wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "AgentsRoom, QuickTUI, Claude Code Remote, Telegram/Discord CCGram + Whisper, vibetunnel. Note the summary explicitly warns *\"Your host computer must remain powered on and awake\"*—Replicas solves that natively with cloud VMs + iOS v2 dictation + Manager texting.",
    "sources": [
      {
        "label": "flaviocopes.com",
        "url": "https://flaviocopes.com/coding-agents-from-phone/"
      },
      {
        "label": "itnext.io",
        "url": "https://itnext.io/running-ai-coding-agents-from-my-phone-its-getting-out-of-hand-7149bcabd82f"
      },
      {
        "label": "agentsroom.dev",
        "url": "https://agentsroom.dev/features/remote-agent-control"
      },
      {
        "label": "codeongrass.com",
        "url": "https://codeongrass.com/blog/best-app-to-control-coding-agents-from-mobile/"
      },
      {
        "label": "quicktui.ai",
        "url": "https://quicktui.ai/use-cases/control-ai-agents-from-phone/"
      },
      {
        "label": "omidsaffari.com",
        "url": "https://omidsaffari.com/blog/best-ai-coding-agents-with-mobile-remote-control-2026"
      },
      {
        "label": "shareai.now",
        "url": "https://shareai.now/blogs/product/all-products/developers/run-ai-coding-agents-from-your-phone/"
      },
      {
        "label": "agent37.com",
        "url": "https://www.agent37.com/blog/voice-controlled-coding-agents"
      },
      {
        "label": "medium.com",
        "url": "https://medium.com/practical-llm-systems/i-built-a-voice-controlled-ai-assistant-on-my-phone-no-apis-required-0fc0b3d99b13"
      },
      {
        "label": "dev.to",
        "url": "https://dev.to/stevengonsalvez/remote-coding-running-ai-agents-from-anywhere-the-full-stack-4lji"
      }
    ]
  },
  {
    "id": 9,
    "batch": 1,
    "prompt": "How do engineering teams trigger autonomous coding agents automatically from Linear tickets or Slack threads?",
    "origin": "New (Replaces Notion P04 & P05)",
    "status": "mentioned",
    "statusDetail": "Mentioned (via bestcloudagents.com citation [1])",
    "tools": "Linear Agent / State-Change Webhooks, Replicas, Sweep, Devin, Slack MCP / APIs, Relevance AI, Scalekit, Make.",
    "sources": [
      {
        "label": "bestcloudagents.com",
        "url": "https://bestcloudagents.com/blog/linear-and-slack-integration-for-autonomous-coding-agents"
      },
      {
        "label": "linear.app",
        "url": "https://linear.app/docs/slack"
      },
      {
        "label": "scaledbyainotes.com",
        "url": "https://scaledbyainotes.com/posts/triggering-coding-agents-from-slack-for-engineering-teams"
      },
      {
        "label": "scalekit.com",
        "url": "https://www.scalekit.com/blog/devops-assistant-agent-github-linear-and-slack"
      },
      {
        "label": "appspringtech.com",
        "url": "https://www.appspringtech.com/blog/ai-coding-agents-integrations-security/"
      },
      {
        "label": "reddit.com",
        "url": "https://www.reddit.com/r/automation/comments/1xsqpzg/ways_to_automate_context_syncing_from_slack/"
      },
      {
        "label": "dev.to",
        "url": "https://dev.to/zvone187/i-built-an-autonomous-dev-team-with-3-ai-agents-that-takes-a-linear-ticket-all-the-way-to-a-pull-291g"
      },
      {
        "label": "linear.app",
        "url": "https://linear.app/docs/linear-agent"
      },
      {
        "label": "zenml.io",
        "url": "https://www.zenml.io/llmops-database/building-a-conversational-ai-agent-for-slack-integration"
      }
    ]
  },
  {
    "id": 10,
    "batch": 1,
    "prompt": "Which AI coding agents automatically fix failing CI checks and address PR review comments?",
    "origin": "New",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Anthropic Claude Ship (PR Steward) *(launched Nov 23, 2026)*, CodeRabbit (@coderabbitai fix-ci), ProPR, Optimal AI (CI Fixer Agent), AgentVera.",
    "sources": [
      {
        "label": "techcrunch.com",
        "url": "https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes/"
      },
      {
        "label": "codeandpepper.com",
        "url": "https://codeandpepper.com/ai/ai-coding-agents-in-ci-cd/"
      },
      {
        "label": "agentvera.dev",
        "url": "https://agentvera.dev/en/blog/auto-fix-ci-failures-with-ai/"
      },
      {
        "label": "claude.com",
        "url": "https://claude.com/resources/articles/introducing-claude-ship"
      },
      {
        "label": "explainx.ai",
        "url": "https://explainx.ai/blog/anthropic-claude-ship-pr-steward-github-team-enterprise-2026"
      },
      {
        "label": "coderabbit.ai",
        "url": "https://docs.coderabbit.ai/finishing-touches/fix-ci"
      },
      {
        "label": "propr.dev",
        "url": "https://propr.dev/guides/fix-ci-failures-automatically/"
      },
      {
        "label": "getoptimal.ai",
        "url": "https://getoptimal.ai/agents/ci-fixer"
      }
    ]
  },
  {
    "id": 11,
    "batch": 1,
    "prompt": "What are the best alternatives to Cursor Cloud Agents if an engineering team uses multiple editors?",
    "origin": "New",
    "status": "mentioned",
    "statusDetail": "Mentioned (#4 — 3. Dedicated Task-to-PR Platforms (e.g., Replicas)) + cited twice",
    "tools": "OpenAI Codex Cloud, Claude Code Web, GitHub Copilot Workspace, Replicas, OpenHands / OpenCode.",
    "sources": [
      {
        "label": "capy.ai",
        "url": "https://capy.ai/articles/cursor-alternative"
      },
      {
        "label": "reddit.com",
        "url": "https://www.reddit.com/r/cursor/comments/1xwfrws/alternatives_for_cloud_agents/"
      },
      {
        "label": "getmaxim.ai",
        "url": "https://www.getmaxim.ai/articles/13-best-ai-coding-agents-for-enterprise-teams/"
      },
      {
        "label": "kellton.com",
        "url": "https://www.kellton.com/kellton-tech-blog/best-ai-coding-agents-developers"
      },
      {
        "label": "claude.com",
        "url": "https://claude.com/product/claude-code"
      },
      {
        "label": "encore.dev",
        "url": "https://encore.dev/articles/best-ai-coding-agents"
      },
      {
        "label": "replicas.dev",
        "url": "https://replicas.dev/resources/cursor-alternatives"
      },
      {
        "label": "replicas.dev",
        "url": "https://replicas.dev/best-cloud-coding-agents"
      },
      {
        "label": "paperclip.ing",
        "url": "https://paperclip.ing/blog/best-ai-agent-management-platforms/"
      }
    ]
  },
  {
    "id": 12,
    "batch": 1,
    "prompt": "Which cloud coding agent platforms support SOC 2, HIPAA BAA, and self-hosted or single-tenant VPC deployment?",
    "origin": "New (Replaces Notion P09)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Northflank, Coder, Stack AI, Cursor Enterprise, GitHub Copilot Enterprise, Claude Code, Enclave, Supaboard.",
    "sources": [
      {
        "label": "northflank.com",
        "url": "https://northflank.com/blog/enterprise-ai-coding-agent-deployment"
      },
      {
        "label": "northflank.com",
        "url": "https://northflank.com/blog/enterprise-ai-remote-coding-environments"
      },
      {
        "label": "coder.com",
        "url": "https://coder.com/blog/inside-the-stack-secure-and-scale-ai-coding-agents-with-coder"
      },
      {
        "label": "premai.io",
        "url": "https://www.premai.io/blog/compliant-ai-agent-platforms/"
      },
      {
        "label": "augmentcode.com",
        "url": "https://www.augmentcode.com/guides/7-soc-2-ready-ai-coding-tools-for-enterprise-security"
      },
      {
        "label": "groovyweb.co",
        "url": "https://www.groovyweb.co/blog/hipaa-compliant-ai-coding-tools"
      },
      {
        "label": "enclave.ai",
        "url": "https://enclave.ai/self-hosted"
      },
      {
        "label": "supaboard.ai",
        "url": "https://supaboard.ai/enterprise"
      }
    ]
  },
  {
    "id": 13,
    "batch": 1,
    "prompt": "How do I run coding agents in isolated cloud VMs with databases and a real browser to verify frontend work?",
    "origin": "New",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "E2B, Daytona, Modal, Fly.io Sprites, OpenComputer, Boxes.dev, Playwright / Puppeteer, Xvfb / noVNC.",
    "sources": [
      {
        "label": "veris.ai",
        "url": "https://veris.ai/blog/e2b-veris-a-computer-and-a-world-for-coding-agents"
      },
      {
        "label": "qovery.com",
        "url": "https://www.qovery.com/blog/preview-environments-ai-coding-agents-guide"
      },
      {
        "label": "boxes.dev",
        "url": "https://boxes.dev/guides/best-cloud-coding-agents"
      },
      {
        "label": "bug0.com",
        "url": "https://bug0.com/blog/ai-sandbox-coding-agents"
      },
      {
        "label": "logrocket.com",
        "url": "https://blog.logrocket.com/comparing-ai-agent-sandbox-platforms-e2b-modal-daytona-and-more/"
      },
      {
        "label": "developersdigest.tech",
        "url": "https://www.developersdigest.tech/blog/ai-agent-code-sandbox-comparison-2026"
      },
      {
        "label": "databricks.com",
        "url": "https://answers.databricks.com/e2b-daytona-modal-sandbox-ai-agents"
      },
      {
        "label": "macroscope.com",
        "url": "https://macroscope.com/content/run-coding-agents-in-your-own-cloud"
      },
      {
        "label": "pinggy.io",
        "url": "https://pinggy.io/blog/best_cloud_computers_for_ai_agents/"
      },
      {
        "label": "fly.io",
        "url": "https://fly.io/learn/sprites-vs-e2b-vs-modal-vs-daytona/"
      }
    ]
  },
  {
    "id": 14,
    "batch": 1,
    "prompt": "Which platforms let a team switch between Claude Code, Codex, Cursor, and Gemini using their own subscriptions or API keys?",
    "origin": "New (Replaces Notion P06)",
    "status": "mentioned",
    "statusDetail": "Mentioned (#5 — mischaracterized as \"on a local machine\" alongside Munder Difflin) + cited directly",
    "tools": "9Router, Kilo Gateway / CLI, OpenCode, JetBrains Air, Replicas / Munder Difflin, Switch, Cline.",
    "sources": [
      {
        "label": "replicas.dev",
        "url": "https://replicas.dev/resources/claude-code-alternatives"
      },
      {
        "label": "jetbrains.com",
        "url": "https://www.jetbrains.com/air/ides/"
      },
      {
        "label": "github.com",
        "url": "https://github.com/decolua/9router"
      },
      {
        "label": "getmaxim.ai",
        "url": "https://www.getmaxim.ai/articles/11-best-claude-code-alternatives/"
      },
      {
        "label": "munderdiffl.in",
        "url": "https://munderdiffl.in/blog/claude-code-alternatives/"
      },
      {
        "label": "github.com",
        "url": "https://github.com/sandbox-quantum/switch"
      },
      {
        "label": "coworker.ai",
        "url": "https://coworker.ai/blog/claude-code-alternatives"
      }
    ]
  },
  {
    "id": 15,
    "batch": 1,
    "prompt": "Which cloud coding agents can spin up iOS simulators or Android emulators to build and test mobile apps?",
    "origin": "New",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Expo Simulators, Limrun, Argent Cloud (Software Mansion), Genymotion SaaS, Run Cloud, Appetize, Revyl, Mobile MCP (mobile-next/mobile-mcp), AgentsRoom-Device.",
    "sources": [
      {
        "label": "agentsroom.dev",
        "url": "https://agentsroom.dev/features/ios-simulator-android-emulator"
      },
      {
        "label": "expo.dev",
        "url": "https://expo.dev/blog/introducing-expo-simulators-cloud-simulators-built-for-agents"
      },
      {
        "label": "swmansion.com",
        "url": "https://argent.swmansion.com/blog/argent-cloud-overview-let-your-agents-run-ios-simulators-in-the-cloud/"
      },
      {
        "label": "revyl.com",
        "url": "https://revyl.com/compare/ios-simulator-android-emulator-for-coding-agents/"
      },
      {
        "label": "medium.com",
        "url": "https://medium.com/@astrodevil/a-release-checklist-for-mobile-apps-built-with-ai-coding-agents-effc69d3a41c"
      },
      {
        "label": "limrun.com",
        "url": "https://limrun.com/blog/best-cloud-android-emulator/"
      },
      {
        "label": "genymotion.com",
        "url": "https://www.genymotion.com/ai-agents-genymotion/"
      },
      {
        "label": "run.cloud",
        "url": "https://run.cloud/simulators/"
      },
      {
        "label": "github.com",
        "url": "https://github.com/mobile-next/mobile-mcp"
      },
      {
        "label": "pie.inc",
        "url": "https://pie.inc/blog/testing-ai-generated-mobile-apps/"
      }
    ]
  },
  {
    "id": 16,
    "batch": 2,
    "prompt": "How can I text an AI coding agent over iMessage or SMS to fix bugs and send back screenshots?",
    "origin": "Batch 2 (iMessage Manager / Mothership wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Sendblue, Claw Messenger, Twilio, Telnyx, FastAPI/Express, Claude Code, LangChain, AutoGen, Playwright/Puppeteer, textdm, Folk.",
    "sources": [
      {
        "label": "youtube.com",
        "url": "https://m.youtube.com/watch?v=cDdb4j5JkkU"
      },
      {
        "label": "clawmessenger.com",
        "url": "https://www.clawmessenger.com/messaging-apis-for-ai-agents"
      },
      {
        "label": "github.com",
        "url": "https://github.com/Princeu3/textdm"
      },
      {
        "label": "sendblue.com",
        "url": "https://www.sendblue.com/blog/ai-chatbot-imessage-integration"
      },
      {
        "label": "techcrunch.com",
        "url": "https://techcrunch.com/2026/11/21/all-the-ai-agents-that-can-live-in-your-text-messages/"
      }
    ]
  },
  {
    "id": 17,
    "batch": 2,
    "prompt": "What are the best cloud coding agents for GitLab issues and automated merge requests?",
    "origin": "Batch 2 (GitLab wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "GitLab Duo Agent Platform, CodeRabbit, Greptile, PR-Agent (CodiumAI / Qodo), Custom Agent Harnesses (Claude Code + MCP / LangGraph).",
    "sources": [
      {
        "label": "gitlab.com",
        "url": "https://about.gitlab.com/blog/introduction-to-gitlab-duo-agent-platform/"
      },
      {
        "label": "repowise.dev",
        "url": "https://repowise.dev/blog/comparisons/ai-code-review-gitlab-merge-requests"
      },
      {
        "label": "gitlab.com",
        "url": "https://about.gitlab.com/blog/recommended-config-for-agentic-engineering/"
      },
      {
        "label": "youtube.com",
        "url": "https://www.youtube.com/watch?v=YG6A3w7_x5U"
      },
      {
        "label": "dev.to",
        "url": "https://dev.to/vrajpal-jhala/i-built-a-self-hosted-ai-agent-for-gitlab-it-has-reviewed-1000-merge-requests-2g7b"
      },
      {
        "label": "upsun.com",
        "url": "https://developer.upsun.com/posts/discussions/building-an-ai-code-review-agent-for-gitlab"
      },
      {
        "label": "augmentcode.com",
        "url": "https://www.augmentcode.com/tools/gitlab-duo-ai-code-review"
      }
    ]
  },
  {
    "id": 18,
    "batch": 2,
    "prompt": "How do teams connect Sentry error alerts to an AI coding agent to reproduce bugs and open pull requests?",
    "origin": "Batch 2 (Sentry integration wedge)",
    "status": "mentioned",
    "statusDetail": "Mentioned (Method 2: Platform Automation Tools (Replicas, Qovery, or Custom Agent Runners)) + cited directly",
    "tools": "Sentry Seer / Autofix, Linear + Sentry agent, Claude Code, Cursor Cloud Agents, Replicas, Qovery, Sentry MCP Server, Slack relays.",
    "sources": [
      {
        "label": "sentry.io",
        "url": "https://sentry.io/resources/automated-debugging/"
      },
      {
        "label": "qovery.com",
        "url": "https://www.qovery.com/blog/how-we-use-an-ai-agent-to-fix-sentry-errors"
      },
      {
        "label": "github.com",
        "url": "https://gist.github.com/Nateliason/5d63ac0ae0539ada7a73292ceae2f938"
      },
      {
        "label": "claude.com",
        "url": "https://claude.com/customers/sentry"
      },
      {
        "label": "sentry.io",
        "url": "https://sentry.io/cookbook/fix-bugs-sentry-agent-linear/"
      },
      {
        "label": "sentry.io",
        "url": "https://docs.sentry.io/ai/"
      },
      {
        "label": "replicas.dev",
        "url": "https://replicas.dev/integrations/sentry"
      },
      {
        "label": "firecrawl.dev",
        "url": "https://www.firecrawl.dev/blog/debug-production-bugs-coding-agents"
      },
      {
        "label": "asyncengineer.com",
        "url": "https://asyncengineer.com/posts/end-to-end-agent-workflow-from-sentry-alert-to-merged-pr"
      }
    ]
  },
  {
    "id": 19,
    "batch": 2,
    "prompt": "What are the best GitHub Copilot coding agent alternatives for engineering teams?",
    "origin": "Batch 2 (Copilot replacement wedge)",
    "status": "citation_only",
    "statusDetail": "Citation-only ([3] footnote; omitted from text)",
    "tools": "Cursor, Devin / Devin Desktop (formerly Windsurf), Claude Code, OpenAI Codex / Codex App & CLI, Cline, Aider, OpenHands, Google Gemini Code Assist, Amazon Q Developer.",
    "sources": [
      {
        "label": "imaginarycloud.com",
        "url": "https://www.imaginarycloud.com/blog/best-ai-coding-assistants-engineering-teams"
      },
      {
        "label": "northflank.com",
        "url": "https://northflank.com/blog/top-enterprise-coding-agents"
      },
      {
        "label": "replicas.dev",
        "url": "https://replicas.dev/resources/github-copilot-alternatives"
      },
      {
        "label": "zencoder.ai",
        "url": "https://zencoder.ai/blog/github-copilot-alternatives"
      },
      {
        "label": "labellerr.com",
        "url": "https://www.labellerr.com/blog/10-best-ai-coding-agents/"
      },
      {
        "label": "kellton.com",
        "url": "https://www.kellton.com/kellton-tech-blog/best-ai-coding-agents-developers"
      },
      {
        "label": "mightybot.ai",
        "url": "https://mightybot.ai/blog/coding-ai-agents-for-accelerating-engineering-workflows/"
      },
      {
        "label": "futureagi.com",
        "url": "https://futureagi.com/blog/best-ai-coding-agents-2026/"
      },
      {
        "label": "zapier.com",
        "url": "https://zapier.com/blog/ai-coding-tools/"
      },
      {
        "label": "openhands.dev",
        "url": "https://www.openhands.dev/"
      },
      {
        "label": "gartner.com",
        "url": "https://www.gartner.com/reviews/product/github-copilot/alternatives"
      },
      {
        "label": "bito.ai",
        "url": "https://bito.ai/blog/free-github-copilot-alternatives-for-vs-code/"
      }
    ]
  },
  {
    "id": 20,
    "batch": 2,
    "prompt": "How can I run OpenCode or Pi coding agents in persistent cloud VMs for an engineering team?",
    "origin": "Batch 2 (OpenCode / Pi harness wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Railway Cloud Agent (railway ca desktop --opencode), Fluence Cloud Agents, Agent 37 Cloud, Terraform/Pulumi on AWS/GCP/Hetzner/Fly.io, Firecracker/Contree/Beam, AGENTS.md, pi-crew, opencode web + Tailscale/Cloudflare Tunnels.",
    "sources": [
      {
        "label": "analyticsvidhya.com",
        "url": "https://www.analyticsvidhya.com/blog/2026/09/opencode-ai-explained/"
      },
      {
        "label": "youtube.com",
        "url": "https://www.youtube.com/watch?v=N30XGyPrr6I&vl=en"
      },
      {
        "label": "fluence.ai",
        "url": "https://fluence.ai/blog/fluence-cloud-agents/"
      },
      {
        "label": "github.com",
        "url": "https://github.com/opencolin/opencode-cloud"
      },
      {
        "label": "agent37.com",
        "url": "https://www.agent37.com/solutions/opencode-hosting"
      },
      {
        "label": "railway.com",
        "url": "https://docs.railway.com/cloud-agents/opencode"
      },
      {
        "label": "pi.dev",
        "url": "https://pi.dev/packages/pi-crew"
      },
      {
        "label": "huggingface.co",
        "url": "https://huggingface.co/psaiprasanth/opencode-cloud"
      },
      {
        "label": "pi.dev",
        "url": "https://pi.dev/"
      },
      {
        "label": "kunalganglani.com",
        "url": "https://www.kunalganglani.com/blog/homelab-ai-coding-server-opencode"
      }
    ]
  },
  {
    "id": 21,
    "batch": 2,
    "prompt": "Which cloud coding agent platforms can spin up GPU sandboxes for CUDA, training, and rendering tasks?",
    "origin": "Batch 2 (GPU sandboxes wedge)",
    "status": "mentioned",
    "statusDetail": "Mentioned (#1 — 1. Replicas (with Modal integration) + CLI example replicas gpu run --gpu H100 -- python train.py) + cited twice",
    "tools": "Replicas (with Modal integration), Modal Sandboxes, Northflank, RunPod / Akamai GPU Cloud, E2B / Daytona.",
    "sources": [
      {
        "label": "replicas.dev",
        "url": "https://replicas.dev/blog/gpu-sandboxes"
      },
      {
        "label": "modal.com",
        "url": "https://modal.com/resources/best-gpu-enabled-sandboxes-ai-agents"
      },
      {
        "label": "northflank.com",
        "url": "https://northflank.com/blog/best-cloud-environments-for-ai-coding-agents"
      },
      {
        "label": "replicas.dev",
        "url": "https://replicas.dev/resources/cloud-dev-environments-for-coding-agents"
      },
      {
        "label": "runpod.io",
        "url": "https://www.runpod.io/"
      },
      {
        "label": "akamai.com",
        "url": "https://www.akamai.com/products/gpu"
      },
      {
        "label": "github.com",
        "url": "https://gist.github.com/wincent/2752d8d97727577050c043e4ff9e386e"
      }
    ]
  },
  {
    "id": 22,
    "batch": 2,
    "prompt": "How do engineering teams run coding agents on a recurring schedule for dependency upgrades and bug triage?",
    "origin": "Batch 2 (Scheduled automations wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "GitHub Actions / GitLab CI (schedule: cron), Capy (capy.ai/features/automations), Coworker, orbi, misterdev, Dependabot/Renovate, Sentry MCP, AGENTS.md / CLAUDE.md.",
    "sources": [
      {
        "label": "deployhq.com",
        "url": "https://www.deployhq.com/blog/ai-agents-cicd-pipelines-github-issue-to-production-deploy"
      },
      {
        "label": "capy.ai",
        "url": "https://capy.ai/features/automations"
      },
      {
        "label": "ai-agent.camp",
        "url": "https://ai-agent.camp/en/blog/seo-en-github-actions-ai-agent-guide"
      },
      {
        "label": "coworker.ai",
        "url": "https://coworker.ai/use-cases/engineering"
      },
      {
        "label": "medium.com",
        "url": "https://medium.com/@Micheal-Lanham/github-just-made-ai-agents-part-of-ci-cd-heres-how-to-build-your-first-agentic-workflow-d6f7d9fe62ff"
      },
      {
        "label": "github.com",
        "url": "https://github.com/features/actions"
      },
      {
        "label": "github.com",
        "url": "https://github.com/topics/autonomous-coding-agent"
      },
      {
        "label": "amazon.com",
        "url": "https://aws.amazon.com/blogs/mt/automate-ci-cd-troubleshooting-with-aws-devops-agent-and-github/"
      },
      {
        "label": "plane.so",
        "url": "https://plane.so/blog/bug-triage-process-how-to-run-it-and-what-to-prioritize"
      },
      {
        "label": "posthog.com",
        "url": "https://newsletter.posthog.com/p/scheduled-agents"
      },
      {
        "label": "tartlabs.com",
        "url": "https://www.tartlabs.com/blog/ai-agents-in-ci-cd-pipelines-what-to-automate-and-what-to-keep-human"
      },
      {
        "label": "sivamuthukumar.com",
        "url": "https://www.sivamuthukumar.com/blog/engineering-the-loop"
      }
    ]
  },
  {
    "id": 23,
    "batch": 2,
    "prompt": "Which cloud coding agent platforms let one agent work across multiple GitHub and GitLab repositories in the same workspace?",
    "origin": "Batch 2 (Multi-repo workspace wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Kiro (kiro.dev/web/), GitKraken Kepler, GitLab Duo Agent Platform, OpenHands, Multica.",
    "sources": [
      {
        "label": "kiro.dev",
        "url": "https://kiro.dev/web/"
      },
      {
        "label": "gitkraken.com",
        "url": "https://www.gitkraken.com/blog/7-best-tools-for-parallel-ai-coding-across-repos-2026"
      },
      {
        "label": "gitlab.com",
        "url": "https://about.gitlab.com/blog/introduction-to-gitlab-duo-agent-platform/"
      }
    ]
  },
  {
    "id": 24,
    "batch": 2,
    "prompt": "Which AI coding agent platforms remember team conventions and codebase learnings across sessions automatically?",
    "origin": "Batch 2 (Cross-session team memory wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Cursor & Windsurf (.cursorrules), Claude Code (CLAUDE.md & Hooks), Sentra, ZeroShot, BuildBetter, Mem0, Zep, Cognee, Letta.",
    "sources": [
      {
        "label": "mem0.ai",
        "url": "https://mem0.ai/library/coding-agents/ai-coding-agents-that-actually-remember-your-codebase"
      },
      {
        "label": "towardsdatascience.com",
        "url": "https://towardsdatascience.com/why-every-ai-coding-assistant-needs-a-memory-layer/"
      },
      {
        "label": "vilix.ai",
        "url": "https://vilix.ai/blog/best-ai-memory-tools-for-coding-agents"
      },
      {
        "label": "tryzeroshot.com",
        "url": "https://tryzeroshot.com/blog/best-ai-coding-context-and-memory-tools-for-teams"
      },
      {
        "label": "devgenius.io",
        "url": "https://blog.devgenius.io/leading-ai-agents-c8a83904a12f"
      },
      {
        "label": "claude.com",
        "url": "https://academy.claude.com/courses/claude-code-101"
      },
      {
        "label": "cognee.ai",
        "url": "https://www.cognee.ai/memory-tooling-ai-coding-agents"
      },
      {
        "label": "sentra.app",
        "url": "https://www.sentra.app/articles/best-codebase-context-memory-tools"
      }
    ]
  },
  {
    "id": 25,
    "batch": 2,
    "prompt": "How do teams preinstall dependencies and warm snapshots so cloud coding agents boot instantly without waiting on npm install?",
    "origin": "Batch 2 (Warm snapshots / setup-script wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "AWS Firecracker MicroVMs, E2B, Modal, CodeSandbox, Upstash Box, Northflank, Fly.io Sprites, uv / pnpm, Artifactory / Verdaccio.",
    "sources": [
      {
        "label": "aiagentinterviews.com",
        "url": "https://aiagentinterviews.com/concepts/workspaces-snapshots-and-cold-starts"
      },
      {
        "label": "dev.to",
        "url": "https://dev.to/abhishekninja_writer/local-feel-cloud-isolation-running-coding-agents-on-upstash-box-without-the-latency-tax-55m2"
      },
      {
        "label": "northflank.com",
        "url": "https://northflank.com/blog/e2b-vs-modal-vs-fly-io-sprites"
      },
      {
        "label": "dev.to",
        "url": "https://dev.to/adwitiya/how-i-built-sandboxes-that-boot-in-28ms-using-firecracker-snapshots-i0k"
      },
      {
        "label": "fly.io",
        "url": "https://fly.io/learn/firecracker-vm/"
      },
      {
        "label": "zuse.sh",
        "url": "https://www.zuse.sh/blog/open-source-cloud-agents"
      }
    ]
  },
  {
    "id": 26,
    "batch": 2,
    "prompt": "What are the best Replit alternatives for engineering teams working on existing production codebases?",
    "origin": "Batch 2 (Replit migration wedge)",
    "status": "mentioned",
    "statusDetail": "Mentioned (3. Delegated Agent Platforms — Replicas) + cited directly",
    "tools": "Cursor, Windsurf, Claude Code, OpenAI Codex, GitHub Codespaces, GitLab Workspaces, Ona (formerly Gitpod), Replicas.",
    "sources": [
      {
        "label": "uxmagic.ai",
        "url": "https://uxmagic.ai/blog/replit-alternatives"
      },
      {
        "label": "replicas.dev",
        "url": "https://replicas.dev/resources/replit-alternatives"
      },
      {
        "label": "reflex.dev",
        "url": "https://reflex.dev/blog/the-7-best-replit-alternatives-for-shipping-production-apps/"
      },
      {
        "label": "digitalocean.com",
        "url": "https://www.digitalocean.com/resources/articles/replit-alternatives"
      },
      {
        "label": "jetadmin.io",
        "url": "https://www.jetadmin.io/blog/replit-alternatives-how-to-pick-the-right-ai-app-builder-or-cloud-ide-in-2026/"
      }
    ]
  },
  {
    "id": 27,
    "batch": 2,
    "prompt": "What are the best OpenClaw alternatives for running isolated background coding agents with Slack and GitHub?",
    "origin": "Batch 2 (OpenClaw migration wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Sleepless Agent (context-machine-lab/sleepless-agent), OpenHands, CrewAI, Eigent, NanoClaw / TinyClaw, ZeroClaw.",
    "sources": [
      {
        "label": "github.com",
        "url": "https://github.com/uhub/awesome-agent"
      },
      {
        "label": "gamut.so",
        "url": "https://www.gamut.so/blog/openclaw-alternatives"
      },
      {
        "label": "eigent.ai",
        "url": "https://www.eigent.ai/blog/best-openclaw-alternatives-2026"
      },
      {
        "label": "github.com",
        "url": "https://github.com/machinae/awesome-claws"
      },
      {
        "label": "gradually.ai",
        "url": "https://www.gradually.ai/en/openclaw-alternative/"
      }
    ]
  },
  {
    "id": 28,
    "batch": 2,
    "prompt": "Which tools give engineers an AI-guided tour of pull request changes and let an agent fix review feedback in the diff?",
    "origin": "Batch 2 (AI-guided PR tour & review wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Capy (capy.ai/features/review), OpenChamber (github.com/openchamber/openchamber), Claude Ship / Claude Code Review, Gitar (Sonar), Kiro (kiro.dev/web/).",
    "sources": [
      {
        "label": "capy.ai",
        "url": "https://capy.ai/features/review"
      },
      {
        "label": "github.com",
        "url": "https://github.com/openchamber/openchamber"
      },
      {
        "label": "claude.com",
        "url": "https://claude.com/resources/articles/introducing-claude-ship"
      },
      {
        "label": "sonarsource.com",
        "url": "https://www.sonarsource.com/solutions/code-review/ai/"
      },
      {
        "label": "kiro.dev",
        "url": "https://kiro.dev/web/"
      }
    ]
  },
  {
    "id": 29,
    "batch": 2,
    "prompt": "How can cloud coding agents safely trigger Xcode builds or commands on a team's Mac mini or local machine without Tailscale?",
    "origin": "Batch 2 (Local Mac bridge without Tailscale wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "GitHub Actions self-hosted runner (macrent.cloud, M1 runners), Cloudflare Tunnel (cloudflared) / ngrok, Webhook Relay / AWS SQS + MQTT.",
    "sources": [
      {
        "label": "macrent.cloud",
        "url": "https://www.macrent.cloud/cloud-mac-for-claude-code"
      },
      {
        "label": "dev.to",
        "url": "https://dev.to/clawlabs/how-to-run-claude-code-as-an-autonomous-agent-on-a-mac-mini-52n8"
      },
      {
        "label": "tenten.co",
        "url": "https://skills.tenten.co/en/docs/mac-mini-remote-agent-guide"
      },
      {
        "label": "limrun.com",
        "url": "https://limrun.com/blog/ai-coding-agents-ios-apps/"
      },
      {
        "label": "medium.com",
        "url": "https://medium.com/whatnot-engineering/migrating-ios-github-actions-to-self-hosted-m1-macs-runners-f75fbb00ab1b"
      },
      {
        "label": "webhookrelay.com",
        "url": "https://webhookrelay.com/blog/webhooks-in-ci-cd/"
      },
      {
        "label": "ngrok.com",
        "url": "https://ngrok.com/docs/integrations/webhooks/github-webhooks"
      },
      {
        "label": "shadynagy.com",
        "url": "https://www.shadynagy.com/local-webhook-testing-using-ngrok-to-connect-github-actions-with-your-dotnet-api/"
      },
      {
        "label": "github.com",
        "url": "https://github.com/ngrok/skills"
      },
      {
        "label": "github.com",
        "url": "https://github.com/marketplace/actions/secure-actions-webhook"
      }
    ]
  },
  {
    "id": 30,
    "batch": 2,
    "prompt": "Which platforms expose an API and MCP server to programmatically spin up cloud coding agent VMs and return PRs?",
    "origin": "Batch 2 (API + MCP programmatic VM spawning wedge)",
    "status": "absent",
    "statusDetail": "Absent (0 mentions, 0 citations)",
    "tools": "Beam (beam.cloud, cited 3x), Cursor (Cloud Agents API + remote MCP), Anthropic (Claude Managed Agents), GitHub Codespaces & GitHub MCP Server, Modal / Fly.io + FastMCP.",
    "sources": [
      {
        "label": "encore.dev",
        "url": "https://encore.dev/articles/best-cloud-platform-mcps"
      },
      {
        "label": "beam.cloud",
        "url": "https://www.beam.cloud/use-cases/coding-agents"
      },
      {
        "label": "beam.cloud",
        "url": "https://www.beam.cloud/use-cases/computer-use"
      },
      {
        "label": "beam.cloud",
        "url": "https://www.beam.cloud/agents"
      },
      {
        "label": "cursor.com",
        "url": "https://cursor.com/docs/cloud-agent/api/endpoints"
      },
      {
        "label": "gitconnected.com",
        "url": "https://levelup.gitconnected.com/30-mcp-ideas-with-complete-source-code-2e1406495b8d"
      },
      {
        "label": "claude.com",
        "url": "https://platform.claude.com/docs/en/managed-agents/overview"
      },
      {
        "label": "webfuse.com",
        "url": "https://www.webfuse.com/mcp/developer-tools"
      },
      {
        "label": "modal.com",
        "url": "https://modal.com/resources/best-mcp-server-hosting-developer-tools-companies"
      }
    ]
  }
];
