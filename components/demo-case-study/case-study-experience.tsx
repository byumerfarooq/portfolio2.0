"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowSquareOut,
  ArrowsOutSimple,
  Check,
  GitBranch,
  ImageSquare,
  Lightning,
  ShieldCheck,
  X,
} from "@phosphor-icons/react";
import { MagneticButton } from "@/components/lightswind/magnetic-button";
import {
  CASE_STUDIES,
  type CaseStudyDetail,
  type ScreenshotSlot,
} from "@/lib/case-studies-data";

interface CaseStudyExperienceProps {
  initialCase?: CaseStudyDetail;
  mode?: "case-study" | "demo";
}

export function CaseStudyExperience({
  initialCase,
  mode = "case-study",
}: CaseStudyExperienceProps) {
  const defaultCase = initialCase ?? CASE_STUDIES[0];
  const [selectedCaseId, setSelectedCaseId] = useState<string>(defaultCase.id);
  const [activeNodeId, setActiveNodeId] = useState<string>(defaultCase.nodes[0].id);
  const [activeScreenshotIdx, setActiveScreenshotIdx] = useState<number>(0);
  const [lightboxShot, setLightboxShot] = useState<ScreenshotSlot | null>(null);

  const activeCase =
    mode === "case-study" && initialCase
      ? initialCase
      : CASE_STUDIES.find((c) => c.id === selectedCaseId) ?? defaultCase;

  const activeNode =
    activeCase.nodes.find((n) => n.id === activeNodeId) ?? activeCase.nodes[0];
  const featuredShot =
    activeCase.screenshots[activeScreenshotIdx] ?? activeCase.screenshots[0];
  const secondaryShots = activeCase.screenshots.slice(1);

  const handleSelectDemoCase = (id: string) => {
    const next = CASE_STUDIES.find((c) => c.id === id) ?? CASE_STUDIES[0];
    setSelectedCaseId(id);
    setActiveNodeId(next.nodes[0].id);
    setActiveScreenshotIdx(0);
    setLightboxShot(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!lightboxShot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxShot(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxShot]);

  const jumpToNode = (nodeId: string) => {
    setActiveNodeId(nodeId);
    const el = document.getElementById("architecture-flow");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--background)] text-white pt-24 sm:pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Minimal Back Link — No Nested Navbar */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans text-[var(--ice)]/75 hover:text-white transition-colors whitespace-nowrap"
          >
            <ArrowLeft size={15} />
            <span>Back to Case Studies</span>
          </Link>
        </div>

        {/* Split-Screen Editorial Hero */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-10 sm:mb-12">
          {/* Left Typographic Impact */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-[var(--accent)] font-sans text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold mb-4">
                {activeCase.category}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-display font-bold text-white tracking-tight leading-[1.04] [text-wrap:balance] mb-6">
                {activeCase.title}
              </h1>
              <p className="text-[var(--ice)]/90 font-sans text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mb-8">
                {activeCase.subtitle}
              </p>
            </div>

            <div className="space-y-6">
              {/* Unboxed typographic metadata line */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-sans text-[var(--ice)]/75 pt-4 border-t border-[var(--border-subtle)]">
                <span>
                  <strong className="text-white font-medium">Client:</strong> {activeCase.client.name}
                </span>
                <span className="text-[var(--ice)]/30">·</span>
                <span>{activeCase.client.location}</span>
                <span className="text-[var(--ice)]/30">·</span>
                <span>{activeCase.timeline}</span>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/contact">
                  <MagneticButton
                    variant="primary"
                    size="md"
                    strength={0}
                    className="h-11 px-6 font-bold whitespace-nowrap shrink-0"
                  >
                    <span>Book Architecture Call</span>
                    <ArrowRight size={16} className="ml-2" />
                  </MagneticButton>
                </Link>
                {activeCase.client.website && (
                  <a
                    href={activeCase.client.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-semibold text-[var(--ice)] hover:text-[var(--accent)] transition-colors py-2.5 px-1 whitespace-nowrap shrink-0"
                  >
                    <span>
                      Live Site: {activeCase.client.websiteLabel ?? activeCase.client.website}
                    </span>
                    <ArrowSquareOut size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Blueprint Telemetry Specimen Container */}
          <div className="lg:col-span-5">
            <div className="card-radial-glow h-full rounded-2xl bg-[var(--surface)] border border-[var(--border-subtle)] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #B8DBD9 1px, transparent 1px), linear-gradient(to bottom, #B8DBD9 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5 mb-5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--ice)]/70">
                    System Topology
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400 tabular-nums">
                    Production Active
                  </span>
                </div>

                {/* Clickable Node Chain */}
                <div className="space-y-2.5">
                  {activeCase.nodes.map((node, index) => {
                    const isFocused = node.id === activeNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => jumpToNode(node.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isFocused
                            ? "bg-[var(--surface-elevated)] border-[var(--accent)] text-white"
                            : "bg-[var(--background)]/55 border-[var(--border-subtle)] text-[var(--ice)]/80 hover:border-[var(--ice)]/45 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`font-mono text-xs tabular-nums shrink-0 ${
                              isFocused ? "text-[var(--accent)] font-bold" : "text-[var(--ice)]/50"
                            }`}
                          >
                            {node.step}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-sans font-semibold truncate">
                              {node.label}
                            </p>
                            <p className="text-[11px] font-sans text-[var(--ice)]/60 truncate">
                              {node.tool}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[11px] tabular-nums text-[var(--accent)] shrink-0">
                          {index < activeCase.nodes.length - 1 ? `${node.sla} ↓` : node.sla}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative z-10 mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-sans text-[var(--ice)]/65">
                <span>Click any stage to explore below</span>
                <span className="font-mono text-[var(--accent)] tabular-nums">
                  {activeCase.nodes.length} Stages
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Full-Width Key Metrics Strip */}
        <section
          aria-label="Key project metrics"
          className="border-y border-[var(--border-subtle)] bg-[var(--surface)]/55 rounded-2xl mb-20 sm:mb-24"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-subtle)]">
            {activeCase.metrics.map((metric, idx) => (
              <div key={idx} className="p-5 sm:p-7">
                <p className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white tabular-nums tracking-tight mb-1">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm font-sans font-semibold text-[var(--accent)] mb-0.5">
                  {metric.label}
                </p>
                <p className="text-xs font-sans text-[var(--ice)]/65">{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* BAND 1 · Studio Screenshot Stage (Interactive Placeholder Showcase) */}
        <section aria-label="Featured system screenshot" className="mb-24 sm:mb-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
                System Showcase
              </p>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight">
                Inside the Live Architecture
              </h2>
            </div>

            {/* Capture Switcher */}
            <div className="flex flex-wrap gap-2">
              {activeCase.screenshots.map((shot, idx) => {
                const isActive = idx === activeScreenshotIdx;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setActiveScreenshotIdx(idx)}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-sans font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? "bg-[var(--surface-elevated)] border-[var(--accent)] text-white"
                        : "bg-[var(--surface)] border-[var(--border-subtle)] text-[var(--ice)]/70 hover:text-white hover:border-[var(--ice)]/40"
                    }`}
                  >
                    <span className="font-mono text-[11px] text-[var(--accent)] mr-1.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    {shot.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Large Hero Screenshot Placeholder Frame */}
          <div className="card-radial-glow rounded-3xl bg-[var(--surface)] border border-[var(--border-subtle)] overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--surface-elevated)]/70 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-[var(--accent)] tabular-nums shrink-0">
                  {featuredShot.label}
                </span>
                <span className="text-[var(--ice)]/30 hidden sm:inline">/</span>
                <span className="text-xs font-sans text-[var(--ice)]/80 truncate hidden sm:inline">
                  {featuredShot.suggestedPath}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxShot(featuredShot)}
                className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-[var(--ice)]/80 hover:text-[var(--accent)] transition-colors cursor-pointer shrink-0"
              >
                <span>Expand ({featuredShot.resolution})</span>
                <ArrowsOutSimple size={14} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setLightboxShot(featuredShot)}
              className="relative w-full aspect-[16/9] bg-[var(--background)]/75 flex flex-col items-center justify-center p-8 sm:p-12 text-center cursor-pointer group"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #B8DBD9 1px, transparent 1px), linear-gradient(to bottom, #B8DBD9 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <div className="relative z-10 max-w-xl space-y-3">
                <div className="w-14 h-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] flex items-center justify-center mx-auto text-[var(--accent)] group-hover:border-[var(--accent)]/60 transition-colors">
                  <ImageSquare size={28} weight="duotone" />
                </div>
                <p className="text-lg sm:text-2xl font-display font-bold text-white">
                  {featuredShot.title}
                </p>
                <p className="text-xs sm:text-sm font-sans text-[var(--ice)]/75 leading-relaxed">
                  {featuredShot.caption}
                </p>
                <p className="font-mono text-xs text-[var(--accent)] pt-1">
                  Drop screenshot at {featuredShot.suggestedPath}
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* BAND 2 · Context & Before / After Contrast */}
        <section aria-label="Problem and solution contrast" className="mb-24 sm:mb-28 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                The Challenge &amp; Opportunity
              </p>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight [text-wrap:balance]">
                Turning Manual Friction Into Predictable Flow
              </h2>
              <p className="text-xs sm:text-sm font-sans text-[var(--ice)]/65 pt-2">
                {activeCase.stack.join(" · ")}
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base sm:text-lg font-sans text-[var(--ice)]/90 leading-relaxed">
                {activeCase.overview}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Before Card */}
            <div className="card-radial-glow rounded-3xl bg-[var(--surface)] border border-[var(--border-subtle)] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--coral)] mb-2">
                  Before Automation
                </p>
                <h3 className="text-xl font-bold text-white mb-6">
                  Where Leads &amp; Time Were Lost
                </h3>
                <ul className="space-y-4">
                  {activeCase.beforePoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm font-sans text-[var(--ice)]/80 leading-relaxed"
                    >
                      <X size={16} className="text-[var(--coral)] shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* After Card */}
            <div className="card-radial-glow rounded-3xl bg-[var(--surface-elevated)] border border-[var(--accent)]/35 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-emerald-400 mb-2">
                  After Deployment
                </p>
                <h3 className="text-xl font-bold text-white mb-6">
                  Structured Growth Infrastructure
                </h3>
                <ul className="space-y-4">
                  {activeCase.afterPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm font-sans text-white/95 leading-relaxed"
                    >
                      <Check size={16} className="text-emerald-400 shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* BAND 3 · 4-Stage Connected Architecture Journey */}
        <section id="architecture-flow" aria-label="Architecture workflow" className="scroll-mt-28 mb-24 sm:mb-28">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
              How It Runs
            </p>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight [text-wrap:balance]">
              Four Automated Stages From Inquiry to Booking
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            {activeCase.nodes.map((node) => {
              const isActive = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  className={`card-radial-glow rounded-2xl border p-5 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[156px] ${
                    isActive
                      ? "bg-[var(--surface-elevated)] border-[var(--accent)] shadow-lg"
                      : "bg-[var(--surface)] border-[var(--border-subtle)] hover:border-[var(--accent)]/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
                      Stage {node.step}
                    </span>
                    <span className="font-mono text-[11px] text-emerald-400 tabular-nums">
                      {node.sla}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">{node.label}</h3>
                    <p className="text-xs font-sans text-[var(--ice)]/70">{node.tool}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Focused Stage Explanation Card */}
          <div className="card-radial-glow rounded-2xl bg-[var(--surface)] border border-[var(--border-subtle)] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs font-sans font-semibold text-white flex items-center gap-2 mb-2">
                <Lightning size={15} className="text-[var(--accent)]" />
                <span>What Triggers It</span>
              </p>
              <p className="text-sm font-sans text-[var(--ice)]/80 leading-relaxed">
                {activeNode.trigger}
              </p>
            </div>
            <div>
              <p className="text-xs font-sans font-semibold text-white flex items-center gap-2 mb-2">
                <GitBranch size={15} className="text-[var(--accent)]" />
                <span>Decision &amp; Action</span>
              </p>
              <p className="text-sm font-sans text-[var(--ice)]/80 leading-relaxed">
                {activeNode.logic}
              </p>
            </div>
            <div>
              <p className="text-xs font-sans font-semibold text-white flex items-center gap-2 mb-2">
                <ShieldCheck size={15} className="text-emerald-400" />
                <span>Built-In Safeguard</span>
              </p>
              <p className="text-sm font-sans text-[var(--ice)]/80 leading-relaxed">
                {activeNode.safeguard}
              </p>
            </div>
          </div>
        </section>

        {/* BAND 4 · Deliverables + Secondary Visual Capture Pair */}
        <section aria-label="Deliverables and visual gallery" className="mb-24 sm:mb-28 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 card-radial-glow rounded-3xl bg-[var(--surface)] border border-[var(--border-subtle)] p-6 sm:p-8">
            <p className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
              Scope Delivered
            </p>
            <h2 className="text-2xl font-display font-bold text-white mb-6">
              Everything Engineered
            </h2>
            <ul className="space-y-3.5">
              {activeCase.deliverables.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm font-sans text-[var(--ice)]/90 leading-relaxed"
                >
                  <span className="font-mono text-xs text-[var(--accent)] tabular-nums mt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {secondaryShots.map((shot) => (
              <button
                key={shot.id}
                type="button"
                onClick={() => setLightboxShot(shot)}
                className="card-radial-glow group text-left rounded-2xl bg-[var(--surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)]/50 transition-colors cursor-pointer overflow-hidden flex flex-col"
              >
                <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--surface-elevated)]/60 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--accent)] truncate">
                    {shot.label}
                  </span>
                  <ArrowsOutSimple
                    size={13}
                    className="text-[var(--ice)]/60 group-hover:text-white shrink-0"
                  />
                </div>
                <div className="relative aspect-[16/10] w-full bg-[var(--background)]/70 flex flex-col items-center justify-center p-5 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #B8DBD9 1px, transparent 1px), linear-gradient(to bottom, #B8DBD9 1px, transparent 1px)",
                      backgroundSize: "22px 22px",
                    }}
                  />
                  <div className="relative z-10 space-y-2">
                    <div className="w-10 h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] flex items-center justify-center mx-auto text-[var(--accent)]">
                      <ImageSquare size={20} weight="duotone" />
                    </div>
                    <p className="text-sm font-sans font-semibold text-white">
                      {shot.title}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--accent)]/85">
                      {shot.resolution} · Drop Screenshot
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* BAND 5 · Client Testimonial (or Service Cross-Link) & Verified Outcomes */}
        <section aria-label="Results and client feedback" className="mb-20 sm:mb-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {activeCase.testimonial ? (
            <div className="lg:col-span-7 card-radial-glow rounded-3xl bg-gradient-to-br from-[var(--surface-elevated)] to-[var(--surface)] border border-[var(--accent)]/30 p-7 sm:p-10 flex flex-col justify-between shadow-xl">
              <div>
                <p className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-5">
                  Client Voice
                </p>
                <blockquote className="text-lg sm:text-xl font-sans text-white/95 leading-relaxed mb-8">
                  &ldquo;{activeCase.testimonial.quote}&rdquo;
                </blockquote>
              </div>
              <div className="pt-4 border-t border-[var(--border-subtle)]">
                <p className="font-sans font-bold text-[var(--accent)] text-sm sm:text-base">
                  {activeCase.testimonial.author}
                </p>
                <p className="font-sans text-xs sm:text-sm text-[var(--ice)]/70 mt-0.5">
                  {activeCase.testimonial.role}
                </p>
              </div>
            </div>
          ) : (
            <div className="lg:col-span-7 card-radial-glow rounded-3xl bg-gradient-to-br from-[var(--surface-elevated)] to-[var(--surface)] border border-[var(--border-subtle)] p-7 sm:p-10 flex flex-col justify-between shadow-xl">
              <div>
                <p className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
                  Architecture Spotlight
                </p>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight [text-wrap:balance] mb-4">
                  Built on {activeCase.role} Standards
                </h2>
                <p className="text-sm sm:text-base font-sans text-[var(--ice)]/85 leading-relaxed max-w-xl">
                  Every workflow in this engagement is documented, webhook-guarded, and structured for zero-touch team execution across {activeCase.stack.slice(0, 3).join(", ")}.
                </p>
              </div>
              <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 mt-8">
                <span className="text-xs font-sans text-[var(--ice)]/70">
                  Industry: {activeCase.client.industry}
                </span>
                <Link
                  href={activeCase.relatedService.href}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-bold text-[var(--accent)] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{activeCase.relatedService.label}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          )}

          <div className="lg:col-span-5 card-radial-glow rounded-3xl bg-[var(--surface)] border border-[var(--border-subtle)] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-emerald-400 mb-2">
                Verified Outcomes
              </p>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white mb-6">
                Measurable Impact
              </h2>
              <ul className="space-y-4">
                {activeCase.outcomes.map((outcome, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm font-sans text-[var(--ice)]/90 leading-relaxed"
                  >
                    <Check size={17} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="card-radial-glow rounded-3xl bg-gradient-to-br from-[var(--surface-elevated)] to-[var(--surface)] border border-[var(--border-subtle)] p-8 sm:p-12 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
              Next Step
            </p>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight [text-wrap:balance] mb-3">
              Want this level of reliability inside your CRM?
            </h2>
            <p className="text-sm sm:text-base font-sans text-[var(--ice)]/75 leading-relaxed">
              We audit your lead flow, eliminate manual touchpoints, and build a custom GoHighLevel + n8n architecture tailored to your operations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link href="/contact">
              <MagneticButton
                variant="primary"
                size="md"
                strength={0}
                className="h-12 px-7 font-bold whitespace-nowrap shrink-0"
              >
                <span>Book Architecture Audit</span>
                <ArrowRight size={16} className="ml-2" />
              </MagneticButton>
            </Link>
            <Link
              href={activeCase.relatedService.href}
              className="text-xs sm:text-sm font-sans font-medium text-[var(--ice)]/75 hover:text-white transition-colors underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {activeCase.relatedService.label}
            </Link>
          </div>
        </section>

        {/* Bottom Case Study Switcher */}
        <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <span className="text-xs font-sans uppercase tracking-[0.18em] text-[var(--ice)]/60 shrink-0">
            {mode === "demo" ? "Preview Another Demo Case" : "Explore All Case Studies"}
          </span>
          <div className="flex flex-wrap gap-2.5">
            {CASE_STUDIES.map((item, idx) => {
              const isSelected = item.id === activeCase.id;
              const classes = `px-3.5 py-2 rounded-xl border text-xs font-sans transition-colors whitespace-nowrap shrink-0 ${
                isSelected
                  ? "bg-[var(--surface-elevated)] border-[var(--accent)] text-white font-semibold"
                  : "bg-[var(--surface)] border-[var(--border-subtle)] text-[var(--ice)]/75 hover:text-white hover:border-[var(--ice)]/40"
              }`;

              if (mode === "demo") {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectDemoCase(item.id)}
                    className={`${classes} cursor-pointer`}
                  >
                    <span className="font-mono text-[var(--accent)] mr-1.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    {item.tabLabel}
                  </button>
                );
              }

              return (
                <Link key={item.id} href={`/projects/${item.slug}`} className={classes}>
                  <span className="font-mono text-[var(--accent)] mr-1.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  {item.tabLabel}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Screenshot Lightbox Modal */}
      {lightboxShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.title}
          onClick={() => setLightboxShot(null)}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="no-card-glow relative w-full max-w-5xl rounded-2xl bg-[var(--surface)] border border-[var(--border-subtle)] overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[var(--accent)]">{lightboxShot.label}</p>
                <p className="text-sm sm:text-base font-sans font-semibold text-white truncate">
                  {lightboxShot.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxShot(null)}
                aria-label="Close screenshot preview"
                className="w-9 h-9 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--accent)] flex items-center justify-center text-white cursor-pointer shrink-0 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative aspect-[16/9] w-full bg-[var(--background)] flex flex-col items-center justify-center p-8 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #B8DBD9 1px, transparent 1px), linear-gradient(to bottom, #B8DBD9 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <div className="relative z-10 max-w-lg space-y-3">
                <div className="w-14 h-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] flex items-center justify-center mx-auto text-[var(--accent)]">
                  <ImageSquare size={28} weight="duotone" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white">{lightboxShot.title}</h3>
                <p className="text-sm font-sans text-[var(--ice)]/80 leading-relaxed">
                  {lightboxShot.caption}
                </p>
                <p className="font-mono text-xs text-[var(--accent)]">
                  Recommended Asset: {lightboxShot.suggestedPath} · {lightboxShot.resolution}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
