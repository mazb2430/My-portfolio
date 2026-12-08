import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { startBackground } from "@/components/background";
import { initPageInteractions } from "@/components/page-interactions";
import profileAsset from "@/assets/malek-profile.png.asset.json";
import cvAsset from "@/assets/Malek-Zbadi-CV.pdf.asset.json";

const TITLE = "Malek Zbadi - Product Owner | E-Commerce & Retail Tech";
const DESCRIPTION =
  "Malek Zbadi - Product Owner with 9+ years of experience in e-commerce platforms, digital product development, PIM, and large-scale retail technology.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    document.body.classList.add("js");
    const stopBg = canvasRef.current ? startBackground(canvasRef.current) : () => {};
    const stopPage = initPageInteractions();
    return () => {
      stopBg();
      stopPage();
    };
  }, []);

  return (
    <div className="min-h-screen font-sans text-slate-300 antialiased selection:bg-cyan-500/30 selection:text-cyan-100">
      <canvas ref={canvasRef} id="bg-canvas" className="no-print fixed inset-0 -z-10" aria-hidden="true"></canvas>
      <div className="no-print pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.08),transparent_55%)]" aria-hidden="true"></div>
      <div className="no-print pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.06),transparent_50%)]" aria-hidden="true"></div>

      <header id="navbar" className="no-print fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#050B18]/70 backdrop-blur-xl transition-all duration-300">
        <nav className="mx-auto max-w-6xl px-6 flex items-center justify-between h-16" aria-label="Main navigation">
          <a href="#top" className="flex items-center gap-3"><img src={profileAsset.url} alt="Malek Zbadi" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-cyan-400/40" /><span className="font-display text-lg font-bold tracking-tight bg-linear-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">Malek Zbadi</span></a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#expertise" className="nav-link text-sm font-medium text-slate-400 hover:text-cyan-300 transition-colors">Expertise</a>
            <a href="#experience" className="nav-link text-sm font-medium text-slate-400 hover:text-cyan-300 transition-colors">Experience</a>
            <a href="#projects" className="nav-link text-sm font-medium text-slate-400 hover:text-cyan-300 transition-colors">Projects</a>
            <a href="#about" className="nav-link text-sm font-medium text-slate-400 hover:text-cyan-300 transition-colors">About</a>
            <a href="#contact" className="nav-link text-sm font-medium text-slate-400 hover:text-cyan-300 transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden md:inline-flex items-center rounded-lg bg-linear-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-500/40 hover:brightness-110">Get in Touch</a>
            <button id="menu-btn" type="button" className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/10" aria-expanded="false" aria-controls="mobile-menu" aria-label="Toggle menu">
              <svg id="icon-open" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
              <svg id="icon-close" xmlns="http://www.w3.org/2000/svg" className="hidden h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </nav>
        <div id="mobile-menu" className="hidden md:hidden border-t border-white/10 bg-[#050B18]/95 px-6 py-4 space-y-1 backdrop-blur-xl">
          <a href="#expertise" className="mobile-link block rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5">Expertise</a>
          <a href="#experience" className="mobile-link block rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5">Experience</a>
          <a href="#projects" className="mobile-link block rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5">Projects</a>
          <a href="#about" className="mobile-link block rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5">About</a>
          <a href="#contact" className="mobile-link block rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5">Contact</a>
          <a href="#contact" className="mobile-link mt-2 block rounded-lg bg-linear-to-r from-cyan-500 to-blue-600 px-3 py-2 text-center text-sm font-semibold text-white">Get in Touch</a>
        </div>
      </header>

      <main id="top">
        {/* Full-frame center-aligned hero */}
        <section className="min-h-screen flex items-center pt-16">
          <div className="mx-auto max-w-6xl px-6 w-full">
            <div className="mx-auto max-w-3xl text-center">
              <span className="reveal inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-300 tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400"></span>
                </span>
                Product Owner · E-Commerce &amp; Retail Tech
              </span>
              <h1 className="reveal mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] bg-linear-to-r from-cyan-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent">
                Malek Zbadi
              </h1>
              <p className="reveal mt-6 text-lg md:text-xl leading-relaxed text-slate-300">
                Product Owner and former Business Analyst with <strong className="font-semibold text-white">9+ years of experience</strong> in e-commerce platforms, digital product development, PIM, and large-scale retail technology, bridging business, UX, and engineering to ship high-quality customer journeys.
              </p>
              <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-4">
                <a href={cvAsset.url} download="Malek-Zbadi-CV.pdf" className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:brightness-110 hover:-translate-y-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M6 10V6a2 2 0 012-2h8a2 2 0 012 2v4M8 14h8"/></svg>
                  Download CV
                </a>
                <a href="https://www.linkedin.com/in/malek-zbadi-ba4602148/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition-all hover:bg-white/10 hover:border-white/25 hover:-translate-y-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.55V9h3.57v11.45z"/></svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Expertise */}
        <section id="expertise" className="scroll-mt-20 py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="reveal font-display text-3xl md:text-4xl font-bold tracking-tight text-white">My Expertise</h2>
              <p className="reveal mt-3 text-lg text-slate-400">Nine years turning retail, product data, and automation needs into shipping solutions.</p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="reveal glass-card group rounded-2xl border p-7 transition-all hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/30 transition-all group-hover:bg-cyan-400 group-hover:text-[#050B18] group-hover:shadow-lg group-hover:shadow-cyan-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">Product Ownership &amp; Roadmaps</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">Driving digital product roadmaps, shaping feature definitions, prioritizing backlogs, and aligning business, UX, and engineering on high-quality releases.</p>
              </div>
              <div className="reveal glass-card group rounded-2xl border p-7 transition-all hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/30 transition-all group-hover:bg-emerald-400 group-hover:text-[#050B18] group-hover:shadow-lg group-hover:shadow-emerald-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.29 6.7a1 1 0 00.94 1.3h12.7a1 1 0 00.95-.68L21 13M9 21a1 1 0 100-2 1 1 0 000 2zm10 0a1 1 0 100-2 1 1 0 000 2z"/></svg>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">E-Commerce &amp; Retail Platforms</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">9+ years working across e-commerce platforms, SAP Hybris, checkout flows, order fulfillment, and Nordic retail operations with release and quality validation.</p>
              </div>
              <div className="reveal glass-card group rounded-2xl border p-7 transition-all hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300 ring-1 ring-blue-400/30 transition-all group-hover:bg-blue-400 group-hover:text-[#050B18] group-hover:shadow-lg group-hover:shadow-blue-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">Cloud &amp; Integrations (AWS)</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">Coordinating releases, system integrations, and performance validation across AWS, DAM, and frontend platforms as an AWS Certified Cloud Practitioner.</p>
              </div>
              <div className="reveal glass-card group rounded-2xl border p-7 transition-all hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300 ring-1 ring-amber-400/30 transition-all group-hover:bg-amber-400 group-hover:text-[#050B18] group-hover:shadow-lg group-hover:shadow-amber-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 3v-6m3 3v-2M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">Functional &amp; Integration Analysis</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">Translating business needs into clear Jira user stories, acceptance criteria, system workflows, and rollout plans across teams and markets.</p>
              </div>
              <div className="reveal glass-card group rounded-2xl border p-7 transition-all hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-400/10 text-rose-300 ring-1 ring-rose-400/30 transition-all group-hover:bg-rose-400 group-hover:text-[#050B18] group-hover:shadow-lg group-hover:shadow-rose-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/></svg>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">PIM &amp; Product Data (Censhare)</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">Shaping the Censhare PIM roadmap to scale product data quality, automating translations, descriptions, attribute population, and SEO metadata.</p>
              </div>
              <div className="reveal glass-card group rounded-2xl border p-7 transition-all hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300 ring-1 ring-teal-400/30 transition-all group-hover:bg-teal-400 group-hover:text-[#050B18] group-hover:shadow-lg group-hover:shadow-teal-500/30">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">AI &amp; Workflow Automation</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">Automating manual retail operations through AI-assisted workflows and prompt engineering, including DAM asset tooling, store reporting, and B2B workflows.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-20 border-y border-white/5 bg-white/[0.02] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="reveal font-display text-3xl md:text-4xl font-bold tracking-tight text-white">Experience</h2>
              <p className="reveal mt-3 text-lg text-slate-400">From integration analysis at Accenture to Product Ownership in retail tech.</p>
            </div>
            <div className="mt-12 relative">
              <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-linear-to-b from-cyan-400/60 via-white/10 to-transparent" aria-hidden="true"></div>
              <div className="space-y-12">
                <article className="reveal relative pl-10 md:pl-14">
                  <span className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#050B18] shadow-[0_0_12px_rgba(34,211,238,0.6)]" aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-cyan-400"></span></span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-xl font-bold text-white">Product Owner</h3>
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">Jan 2020 - Present</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-500">XXL Sport &amp; Villmark · Stockholm, Sweden</p>
                  <ul className="mt-4 space-y-2.5 text-sm md:text-base leading-relaxed text-slate-400">
                    <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"></span>Own the digital product roadmap across key e-commerce areas with business, UX, and engineering teams, driving improvements in checkout, product information, and Nordic customer journeys.</li>
                    <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"></span>Shape feature definitions, write user stories, manage backlog grooming and release cycles, and validate releases and performance across AWS and frontend platforms.</li>
                    <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"></span>Drive the Censhare PIM roadmap using AI to automate translations, descriptions, attribute population, and SEO information generation.</li>
                    <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"></span>Build workflow automations and prompt-engineered tools, including a DAM-integrated background-removal photo app, an AI store performance dashboard for area managers, and a Teamsales B2B backoffice system.</li>
                  </ul>
                </article>
                <article className="reveal relative pl-10 md:pl-14">
                  <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-slate-600 bg-[#050B18]" aria-hidden="true"></span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-xl font-bold text-white">Business &amp; Integration Arch Analyst</h3>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-400">Dec 2018 - Jan 2020</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-500">Accenture · Stockholm, Sweden</p>
                  <ul className="mt-4 space-y-2.5 text-sm md:text-base leading-relaxed text-slate-400">
                    <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600"></span>Continued with a major global e-commerce client, supporting analysis, validation, and rollout coordination on the Klarna integration project.</li>
                    <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600"></span>Created documentation, workflows, and system analyses to support product and engineering teams.</li>
                  </ul>
                </article>
                <article className="reveal relative pl-10 md:pl-14">
                  <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-slate-600 bg-[#050B18]" aria-hidden="true"></span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-xl font-bold text-white">Business &amp; Integration Arch Associate</h3>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-400">Jun 2017 - Dec 2018</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-500">Accenture · Stockholm, Sweden</p>
                  <ul className="mt-4 space-y-2.5 text-sm md:text-base leading-relaxed text-slate-400">
                    <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600"></span>Worked with a major global e-commerce client across CRM, CMS, and OMS domains.</li>
                    <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600"></span>Gathered and refined business requirements into Jira stories and acceptance criteria, and validated checkout, order-fulfillment flows, and payment integrations in SAP Hybris.</li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="reveal font-display text-3xl md:text-4xl font-bold tracking-tight text-white">Featured Projects &amp; Impact</h2>
              <p className="reveal mt-3 text-lg text-slate-400">Selected initiatives across e-commerce roadmaps, PIM, payments, and workflow automation.</p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <article className="reveal glass-card group flex flex-col rounded-2xl border p-8 transition-all hover:-translate-y-1">
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-white">Nordic E-Commerce Roadmap &amp; Checkout</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">Iteratively improved checkout, product information, and high-traffic customer journeys across Nordic markets at XXL Sport &amp; Villmark.</p>
                </div>
                <span className="mt-5 inline-flex w-fit items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">Product Ownership · SAP Hybris &amp; AWS</span>
              </article>
              <article className="reveal glass-card group flex flex-col rounded-2xl border p-8 transition-all hover:-translate-y-1">
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-white">Klarna Payment Integration &amp; Rollout</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">Supported functional analysis, validation, and rollout coordination for a Klarna payment integration on a major global e-commerce platform at Accenture.</p>
                </div>
                <span className="mt-5 inline-flex w-fit items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">Payments &amp; Rollout · Integration Analysis</span>
              </article>
              <article className="reveal glass-card group flex flex-col rounded-2xl border p-8 transition-all hover:-translate-y-1">
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-white">Censhare PIM Roadmap &amp; Content Automation</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">Shaped the Censhare PIM roadmap to scale product data enrichment with AI, automating translations, descriptions, attribute population, and SEO metadata.</p>
                </div>
                <span className="mt-5 inline-flex w-fit items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">Censhare PIM · Product Data &amp; AI</span>
              </article>
              <article className="reveal glass-card group flex flex-col rounded-2xl border p-8 transition-all hover:-translate-y-1">
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-white">Retail &amp; B2B Workflow Automation</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">Built internal automations and prompt-engineered tools to streamline operations, including a DAM-integrated background-removal photo app, an AI store performance dashboard for area managers, and a Teamsales B2B backoffice system.</p>
                </div>
                <span className="mt-5 inline-flex w-fit items-center rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-semibold text-blue-300">Workflow Automation · DAM &amp; B2B</span>
              </article>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 border-y border-white/5 bg-white/[0.02] py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="reveal font-display text-3xl md:text-4xl font-bold tracking-tight text-white">About</h2>
              <p className="reveal mt-3 text-lg text-slate-400">Background, education, certifications, and languages.</p>
            </div>
            <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-start">
              <div className="reveal space-y-5 text-base leading-relaxed text-slate-400">
                <p>I am a Product Owner and former Business Analyst based in Stockholm with <strong className="font-semibold text-white">9+ years of experience</strong> in e-commerce platforms, digital product development, PIM, and large-scale retail technology. I started at Accenture working with a major global e-commerce client across CRM, CMS, OMS, and SAP Hybris payment integrations, and moved into Product Ownership at XXL Sport &amp; Villmark.</p>
                <p>I work closely across business, UX, and engineering to turn business needs into clear user stories, evolve PIM and retail workflows, and validate releases across AWS and frontend platforms.</p>
                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.42A12 12 0 0112 21a12 12 0 01-6.16-10.42L12 14z"/></svg>
                    <p><span className="font-semibold text-white">B.Sc. in Computer and Systems Science</span>, Stockholm University (2014-2017)</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.84 4.22a12 12 0 019.32 0c1.06.44 1.84 1.42 1.84 2.56 0 6.06-3.7 10.14-7.5 11.72a1 1 0 01-1 0C6.7 16.92 3 12.84 3 6.78c0-1.14.78-2.12 1.84-2.56"/></svg>
                    <div>
                      <p className="font-semibold text-white">Certifications</p>
                      <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm text-slate-400">
                        <li>AWS Certified Cloud Practitioner</li>
                        <li>Oracle Certified Associate, Java SE 8 Programmer</li>
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mt-0.5 h-5 w-5 shrink-0 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7m-3.5-3.5L18 21m-3.5-3.5L12 15m-3 0H5.6a1 1 0 01-.9-.55L2.7 10.4a1 1 0 010-.8l2-4A1 1 0 015.6 5h6.8a1 1 0 01.9.55l2 4a1 1 0 010 .8L13.3 14.45a1 1 0 01-.9.55z"/></svg>
                    <p><span className="font-semibold text-white">Languages:</span> Swedish, English, and Arabic (Conversational)</p>
                  </div>
                </div>
                <a href="https://www.linkedin.com/in/malek-zbadi-ba4602148/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors">
                  Connect on LinkedIn
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </a>
              </div>
              <div className="reveal grid grid-cols-2 gap-4">
                <div className="glass-card rounded-2xl border p-6 text-center transition-all hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]">
                  <p className="font-display text-3xl md:text-4xl font-bold bg-linear-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">9+</p>
                  <p className="mt-2 text-xs md:text-sm font-medium text-slate-400">Years · E-Commerce &amp; Retail Tech</p>
                </div>
                <div className="glass-card rounded-2xl border p-6 text-center transition-all hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]">
                  <p className="font-display text-3xl md:text-4xl font-bold bg-linear-to-r from-emerald-300 to-teal-400 bg-clip-text text-transparent">3</p>
                  <p className="mt-2 text-xs md:text-sm font-medium text-slate-400">Markets · Nordic E-Commerce Scope</p>
                </div>
                <div className="glass-card rounded-2xl border p-6 text-center transition-all hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                  <p className="font-display text-3xl md:text-4xl font-bold bg-linear-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">B.Sc.</p>
                  <p className="mt-2 text-xs md:text-sm font-medium text-slate-400">Computer &amp; Systems Science (2017)</p>
                </div>
                <div className="glass-card rounded-2xl border p-6 text-center transition-all hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]">
                  <p className="font-display text-3xl md:text-4xl font-bold bg-linear-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">3</p>
                  <p className="mt-2 text-xs md:text-sm font-medium text-slate-400">Languages · Swedish, English, Arabic</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="reveal glass-card relative overflow-hidden rounded-3xl border p-8 md:p-14">
              <div className="no-print pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" aria-hidden="true"></div>
              <div className="no-print pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" aria-hidden="true"></div>
              <div className="relative max-w-2xl">
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">Let's Connect</h2>
                <p className="mt-3 text-lg text-slate-400">Click the button below to copy my email address, then paste it into your mail app and I will get back to you soon.</p>
              </div>
              <CopyEmailButton />
            </div>
          </div>
        </section>
      </main>

      <footer className="no-print border-t border-white/5 py-8">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">&copy; <span>{year}</span> Malek Zbadi. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#expertise" className="text-sm font-medium text-slate-500 hover:text-cyan-300 transition-colors">Expertise</a>
            <a href="#experience" className="text-sm font-medium text-slate-500 hover:text-cyan-300 transition-colors">Experience</a>
            <a href="#projects" className="text-sm font-medium text-slate-500 hover:text-cyan-300 transition-colors">Projects</a>
            <a href="#about" className="text-sm font-medium text-slate-500 hover:text-cyan-300 transition-colors">About</a>
            <a href="#contact" className="text-sm font-medium text-slate-500 hover:text-cyan-300 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
