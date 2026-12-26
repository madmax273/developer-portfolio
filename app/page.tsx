import type React from "react"
import type { Metadata } from "next"
import { Instrument_Serif, Geist, Geist_Mono } from "next/font/google"
import { Github, Linkedin, Mail } from "lucide-react"
import PreviewThemeToggle from "@/components/preview-theme-toggle"
import PreviewSpotlight from "@/components/preview-spotlight"
import PreviewCursor from "@/components/preview-cursor"
import "./preview.css"

const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display" })
const sans = Geist({ subsets: ["latin"], variable: "--font-sans-preview" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono-preview" })

export const metadata: Metadata = {
  title: "Punit Yadav | Forward Deployed Engineer (AI Agents)",
  description: "Forward deployed engineer building production AI agents. Open to freelance projects in AI agents, voice AI, RAG and LLM evaluation.",
}

const projects = [
  {
    name: "Aura Operations Triage",
    summary:
      "Autonomous request triage pipeline for banking operations. Scrubs PII, detects attacks, routes requests through a LangGraph workflow, and auto-drafts replies for general enquiries with RAG over ChromaDB.",
    stack: ["LangGraph", "FastAPI", "ChromaDB", "Presidio", "Streamlit"],
    repo: "https://github.com/madmax273/operations-automation-workflow-agent",
  },
  {
    name: "Voice AI Agent",
    summary:
      "Spoken agent that listens continuously, handles barge-in, calls tools (document search, web search, time), keeps conversation memory, and hangs up on request.",
    stack: ["Python", "Whisper", "RAG", "Tool calling"],
    repo: "https://github.com/madmax273/Voice-AI-Agent",
  },
  {
    name: "Blog AI Agent",
    summary:
      "Multi-agent blog generator with web research and a human-in-the-loop step, so the draft is revised with feedback until it is ready to publish.",
    stack: ["LangGraph", "FastAPI", "Next.js", "Docker"],
    repo: "https://github.com/madmax273/Blog-AI-Agent",
  },
  {
    name: "Production RAG Pipeline",
    summary:
      "LangChain RAG system with MMR retrieval and recursive summarization, so long conversations keep a constant token footprint.",
    stack: ["LangChain", "Groq", "Gemini", "MMR"],
    repo: "https://github.com/madmax273/RAG",
  },
  {
    name: "PDFier",
    summary: "PDF management suite with an integrated AI assistant, from basic editing to RAG-powered document queries.",
    stack: ["Next.js", "FastAPI", "LLM", "Vector DB"],
    repo: "https://github.com/madmax273/PDFier_frontend",
    api: "https://github.com/madmax273/PDFier_backend",
  },
]

const earlierBuilds = [
  { name: "Celebratr", repo: "https://github.com/CELEBRATR/CELEBRATR-FE" },
  { name: "ToorGuide", repo: "https://github.com/madmax273/campProject" },
  { name: "Doglelo", repo: "https://github.com/madmax273/Doglelo" },
]

const experience = [
  {
    role: "Forward Deployed Engineer (AI Agents)",
    company: "Firstsource",
    period: "Jul 2026 — Present",
    points: [
      "Build and deploy production voice and chat agents for enterprise customers, integrated with CRMs and APIs.",
      "Own the eval pipeline: every prompt, model, or toolset change is measured before it reaches production.",
    ],
  },
  {
    role: "Backend AI Engineer",
    company: "FlyRank AI",
    period: "Jul 2026 — Aug 2026",
    points: [
      "Built FastAPI backend services for AI features, with Redis caching and queues for background work.",
      "Implemented RAG pipelines with MMR retrieval and summarized conversation memory.",
      "Designed LangGraph agent workflows with routing, tool calls, and guardrails, measured with evals.",
    ],
  },
  {
    role: "Freelance (AI evaluation and RLHF)",
    company: "Outlier",
    period: "Feb 2026 — May 2026 · Remote",
    points: [
      "Evaluated code-generation pipelines and optimized complex LLM logic through reinforcement learning from human feedback.",
      "Designed adversarial edge-case prompts to test LLM reasoning, code synthesis, and multi-step execution graphs.",
    ],
  },
  {
    role: "AI Code Reviewer and Contributor",
    company: "Handshake",
    period: "Apr 2026 — Present · Remote",
    points: [
      "Analyze, refactor, and evaluate complex Python codebases for design patterns, algorithmic efficiency, and secure API integrations.",
      "Perform code reviews for technical correctness, runtime complexity, and asynchronous process handling.",
    ],
  },
  {
    role: "Software Development Engineer",
    company: "Decimal Point Analytics",
    period: "Oct 2024 — Dec 2025",
    points: [
      "Engineered a news aggregation backend processing 5,000+ articles daily, with async OpenAI pipelines across 10K+ sources.",
      "Cut API response times from 800ms to 200ms with a Docker and Redis Queue microservices design handling 1,000+ concurrent background tasks.",
      "Reduced production query load by 40% with a MySQL and MongoDB data layer and a custom Redis cache.",
      "Built a 10-tier RBAC system with OAuth 2.0 and OIDC, and automated high-throughput email and messaging with Microsoft Graph and Amazon SES.",
      "Deployed Python multiprocess workers on AWS ECS, with infrastructure delivery automated through GitHub Actions CI/CD.",
      "Shipped an LLM-driven HR evaluation engine that parses transcripts, extracts insights, and matches candidates to job descriptions.",
    ],
  },
  {
    role: "Software Development Engineer Intern",
    company: "Decimal Point Analytics",
    period: "May 2023 — Jul 2023",
    points: [
      "Built an enterprise timesheet portal with FastAPI REST APIs and a React.js interface.",
      "Containerized applications with Docker and set up Jenkins CI/CD pipelines.",
    ],
  },
]

const engagements = [
  {
    title: "Fixed-scope build",
    body: "One agent or RAG system, from scoping to production, with an eval set and a handover your team can run.",
  },
  {
    title: "Embedded FDE",
    body: "I work inside your customer or operations team for an agreed period, owning the integration from prototype to live system.",
  },
  {
    title: "Eval and audit",
    body: "Review an existing agent, build the eval pipeline, and fix the failure modes that matter most.",
  },
]

const processSteps = [
  { name: "Discovery", body: "Map the workflow, the systems it touches, and how it fails today, with the people who run it." },
  { name: "Prototype", body: "A first working agent against real conversations early, so decisions rest on behaviour, not slides." },
  { name: "Evals", body: "Build the test set and metrics before tuning. Every prompt, model, or tool change is measured." },
  { name: "Deploy", body: "Integrate with CRMs and APIs, handle barge-in, latency, and failure recovery, then ship." },
  { name: "Handover", body: "Runbooks, dashboards, and an eval pipeline your team can run without me." },
]

const toolkit = [
  {
    group: "Agents & AI",
    items: ["LangGraph", "LangChain", "MCP", "RAG", "Evals", "OpenAI API", "Google Gemini", "Meta Llama", "ChromaDB", "Pinecone", "Presidio"],
  },
  {
    group: "Voice & contact centre",
    items: ["Amazon Connect", "Five9", "Twilio", "Deepgram STT", "Cartesia TTS", "Whisper"],
  },
  {
    group: "Backend & cloud",
    items: ["Python", "FastAPI", "Django", "Flask", "Node.js", "Redis", "Redis Queue", "PostgreSQL", "MySQL", "MongoDB", "OAuth 2.0", "OIDC", "Microsoft Graph", "Amazon SES", "AWS ECS", "Docker", "GitHub Actions", "Jenkins"],
  },
  {
    group: "Evals & delivery",
    items: ["Eval design", "Prompt engineering", "RLHF", "Guardrails", "PII handling", "System design", "API orchestration", "Requirements discovery", "Stakeholder communication", "Production debugging"],
  },
  {
    group: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Streamlit"],
  },
]

const marqueeItems = toolkit.flatMap((t) => t.items).slice(0, 14)

const paper = "bg-[color:var(--p-paper)]"
const ink = "text-[color:var(--p-ink)]"
const muted = "text-[color:var(--p-muted)]"
const rule = "border-[color:var(--p-rule)]"
const accent = "#FF5A1F"

function Label({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className={`flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] ${muted}`}>
      <span>{index}</span>
      <span className={`h-px flex-1 ${rule} border-t`} />
      <span>{children}</span>
    </div>
  )
}

function PreviewNav() {
  const links = [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Toolkit", href: "#toolkit" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b ${rule} backdrop-blur-md`}
      style={{ backgroundColor: "color-mix(in srgb, var(--p-paper) 82%, transparent)" }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <a href="#" className={`font-[family-name:var(--font-display)] text-2xl ${ink}`}>
          PY<span style={{ color: accent }}>.</span>
        </a>
        <nav className={`hidden items-center gap-8 font-mono text-xs uppercase tracking-[0.16em] md:flex ${muted}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-[#FF5A1F]">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <PreviewThemeToggle />
          <a
            href="#contact"
            className="rounded-full bg-[color:var(--p-ink)] px-4 py-2 text-xs font-medium text-[color:var(--p-paper)] transition hover:bg-[#FF5A1F]"
          >
            Let&apos;s talk
          </a>
        </div>
      </div>
      <span aria-hidden className="p-progress" />
    </header>
  )
}

export default function PreviewPage() {
  return (
    <div className={`preview-root p-grain ${display.variable} ${sans.variable} ${mono.variable} ${paper} ${ink} min-h-screen font-[family-name:var(--font-sans-preview)] selection:bg-[#FF5A1F] selection:text-white`}>
      <div aria-hidden className="p-glow">
        <span className="p-orb p-orb-a" />
        <span className="p-orb p-orb-b" />
      </div>
      <div
        aria-hidden
        className="p-dots pointer-events-none fixed inset-0 opacity-[0.09]"
        style={{ backgroundImage: "radial-gradient(var(--p-dot) 0.7px, transparent 0.7px)", backgroundSize: "22px 22px" }}
      />
      <PreviewSpotlight />
      <PreviewNav />
      <PreviewCursor />

      <main className="relative mx-auto max-w-6xl px-6 md:px-10">
        {/* Hero */}
        <section className="grid min-h-[820px] grid-rows-[auto_1fr_auto] pb-10 pt-28">
          <div className={`flex flex-wrap items-center justify-between gap-4 font-mono text-xs ${muted}`}>
            <span className={`${ink} font-semibold tracking-tight`}>PY / 2026</span>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A1F] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF5A1F]" />
                </span>
                Forward deployed engineer · Open to freelance AI agent projects
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center py-16">
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(3.5rem,11vw,9.5rem)] leading-[0.92] tracking-[-0.02em]">
              <span className="p-rise block" style={{ animationDelay: "0.1s" }}>I build AI agents</span>
              <span className="p-rise block" style={{ animationDelay: "0.25s" }}>
                that <em className="italic" style={{ color: accent }}>ship</em> and
              </span>
              <span className="p-rise block" style={{ animationDelay: "0.4s" }}>get measured.</span>
            </h1>
            <p className={`p-rise mt-10 max-w-xl text-lg leading-relaxed md:text-xl ${muted}`} style={{ animationDelay: "0.6s" }}>
              Forward deployed engineer at Firstsource, building voice and chat agents that complete real workflows:
              integrated with CRMs and APIs, measured with evals, and tuned until they&apos;re reliable. Backend roots in
              Python, FastAPI, Redis, and AWS.
            </p>
          </div>

          <div className={`grid gap-6 border-t ${rule} pt-6 md:grid-cols-[1fr_auto] md:items-end`}>
            <div className="flex flex-wrap gap-3">
              <a href="#work" className={`rounded-full bg-[color:var(--p-ink)] px-6 py-3 text-sm font-medium text-[color:var(--p-paper)] transition hover:bg-[#FF5A1F]`}>
                See the work ↓
              </a>
              <a href="mailto:punitay273@gmail.com" className={`rounded-full border ${rule} px-6 py-3 text-sm font-medium transition hover:border-[#FF5A1F] hover:text-[#FF5A1F]`}>
                Start a project
              </a>
            </div>
            <div className={`font-mono text-xs ${muted} md:text-right`}>Scroll · 01 — 04</div>
          </div>
        </section>

        <div className={`overflow-hidden border-y ${rule} py-5`}>
          <div className="p-marquee flex w-max gap-10 font-[family-name:var(--font-display)] text-3xl md:text-4xl">
            {[...marqueeItems, ...marqueeItems].map((s, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                {s}
                <span aria-hidden style={{ color: accent }}>✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* About */}
        <section className={`border-t ${rule} py-16 md:py-24 p-reveal scroll-mt-24`}>
          <Label index="00">About</Label>
          <div className="mt-12 grid gap-8 md:grid-cols-[1fr_1fr]">
            <p className={`text-lg leading-relaxed md:text-xl ${muted}`}>
              I build and deploy production AI agents for enterprise customers, from the first prototype to a live system
              that handles real conversations. My current focus is voice AI on contact-centre platforms: Amazon Connect,
              Five9, Twilio, Deepgram STT, and Cartesia TTS, with the hard parts handled: barge-in, turn-taking, latency,
              and failure recovery.
            </p>
            <div className="space-y-6">
              <p className={`leading-relaxed ${muted}`}>
                My foundation is backend systems: 2+ years in Python, FastAPI, Redis, and AWS, including an API layer cut
                from 800ms to 200ms. Today I apply the same discipline to AI with LangGraph for stateful multi-agent
                workflows, RAG pipelines, and MCP servers. Every change goes through an eval pipeline before production.
              </p>
            </div>
          </div>
        </section>

        {/* Engagements */}
        <section className={`border-t ${rule} py-16 md:py-24 p-reveal scroll-mt-24`}>
          <Label index="01">Engagements</Label>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {engagements.map((e) => (
              <article key={e.title} className={`flex flex-col gap-4 rounded-2xl border ${rule} p-7`}>
                <h3 className="font-[family-name:var(--font-display)] text-3xl leading-tight">{e.title}</h3>
                <p className={`leading-relaxed ${muted}`}>{e.body}</p>
                <a href="#contact" className="mt-auto font-mono text-xs underline-offset-4 hover:underline">
                  Request a quote →
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className={`border-t ${rule} py-16 md:py-24 p-reveal scroll-mt-24`}>
          <Label index="02">How I work</Label>
          <ol className="mt-12 grid gap-10 md:grid-cols-5">
            {processSteps.map((s, i) => (
              <li key={s.name} className="space-y-3">
                <p className="font-mono text-xs" style={{ color: accent }}>0{i + 1}</p>
                <h3 className="font-[family-name:var(--font-display)] text-3xl">{s.name}</h3>
                <p className={`text-sm leading-relaxed ${muted}`}>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Work */}
        <section id="work" className={`border-t ${rule} py-16 md:py-24 p-reveal scroll-mt-24`}>
          <Label index="03">Selected deployments</Label>
          <ul className="mt-12">
            {projects.map((p, i) => (
              <li key={p.name} className={`group flex flex-col gap-4 border-t ${rule} py-8 transition lg:grid lg:grid-cols-[4rem_1fr_1.4fr_auto] lg:items-start lg:gap-6`}>
                <span className={`font-mono text-xs ${muted} lg:pt-3`}>0{i + 1}</span>
                <h3 className="font-[family-name:var(--font-display)] text-5xl leading-none transition group-hover:italic group-hover:text-[#FF5A1F] md:text-6xl">
                  {p.name}
                </h3>
                <div className="space-y-4">
                  <p className={`leading-relaxed ${muted}`}>{p.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className={`rounded-full border ${rule} px-3 py-1 font-mono text-[11px] ${muted}`}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4 font-mono text-xs lg:flex-col lg:items-end">
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    Frontend ↗
                  </a>
                  {p.api && (
                    <a href={p.api} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                      Backend ↗
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className={`mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t ${rule} pt-6 font-mono text-xs ${muted}`}>
            <span>Earlier builds</span>
            {earlierBuilds.map((b) => (
              <a key={b.name} href={b.repo} target="_blank" rel="noopener noreferrer" className={`${ink} underline-offset-4 hover:underline`}>
                {b.name} ↗
              </a>
            ))}
          </div>
        </section>

        {/* Case study */}
        <section className={`border-t ${rule} py-16 md:py-24 p-reveal scroll-mt-24`}>
          <Label index="04">Case study</Label>
          <div className="mt-12 grid gap-10 md:grid-cols-[1fr_2fr]">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest" style={{ color: accent }}>Aura Operations Triage</p>
              <h3 className="font-[family-name:var(--font-display)] text-4xl leading-tight">Banking requests, triaged and routed without a human in the first pass.</h3>
            </div>
            <dl className="grid gap-8 text-base leading-relaxed">
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest">Problem</dt>
                <dd className={`mt-2 ${muted}`}>Incoming banking and financial requests need PII removed, attacks screened out, and each request sent to the right queue within its SLA.</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest">Approach</dt>
                <dd className={`mt-2 ${muted}`}>PII scrubbing and attack detection run in parallel, then a decider routes each request: general enquiries get a RAG-drafted reply, service requests get an SLA and a database record, complaints escalate with high priority. Built on LangGraph, FastAPI, and ChromaDB.</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-widest">Result</dt>
                <dd className={`mt-2 ${muted}`}>[Add the measured result, e.g. share of requests auto-resolved or routing accuracy on the eval set.]</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className={`border-t ${rule} py-16 md:py-24 p-reveal scroll-mt-24`}>
          <Label index="05">Experience</Label>
          <ol className="mt-12 space-y-12">
            {experience.map((e) => (
              <li key={e.role + e.period} className="grid gap-4 md:grid-cols-[14rem_1fr]">
                <p className={`font-mono text-xs ${muted} pt-2`}>{e.period}</p>
                <div className="space-y-3">
                  <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl">{e.role}</h3>
                  <p className="font-mono text-xs uppercase tracking-widest" style={{ color: accent }}>{e.company}</p>
                  {e.points.map((pt) => (
                    <p key={pt} className={`max-w-2xl leading-relaxed ${muted}`}>{pt}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Stack */}
        <section id="toolkit" className={`border-t ${rule} py-16 md:py-24 p-reveal scroll-mt-24`}>
          <Label index="06">Toolkit</Label>
          <div className="mt-12 grid gap-10">
            {toolkit.map((t) => (
              <div key={t.group} className="grid gap-4 md:grid-cols-[12rem_1fr]">
                <p className={`pt-2 font-mono text-xs uppercase tracking-widest ${muted}`}>{t.group}</p>
                <div className="flex flex-wrap gap-2">
                  {t.items.map((s) => (
                    <span key={s} className={`rounded-full border ${rule} px-4 py-2 text-sm transition hover:border-[#FF5A1F] hover:text-[#FF5A1F]`}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className={`border-t ${rule} py-16 md:py-24 p-reveal scroll-mt-24`}>
          <Label index="07">Contact</Label>
          <a
            href="mailto:punitay273@gmail.com"
            className="mt-12 block font-[family-name:var(--font-display)] text-[clamp(2.5rem,8vw,7rem)] leading-none tracking-[-0.02em] transition hover:italic hover:text-[#FF5A1F]"
          >
            Let&apos;s build something.
          </a>
          <p className={`mt-10 max-w-xl leading-relaxed ${muted}`}>
            Send a short brief: the workflow you want automated, the systems it touches (CRM, telephony, APIs), and your
            timeline. I reply within two working days.
          </p>
          <div className={`mt-8 flex flex-wrap gap-6 font-mono text-xs ${muted}`}>
            <a href="mailto:punitay273@gmail.com" className="inline-flex items-center gap-2 transition hover:text-[#FF5A1F]"><Mail size={14} />punitay273@gmail.com</a>
            <a href="https://github.com/madmax273" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-[#FF5A1F]"><Github size={14} />GitHub</a>
            <a href="https://linkedin.com/in/punit-yadav-6012a4232/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-[#FF5A1F]"><Linkedin size={14} />LinkedIn</a>
          </div>
        </section>
      </main>
    </div>
  )
}
