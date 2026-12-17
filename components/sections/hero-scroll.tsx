"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { MagneticButton } from "@/components/lightswind/magnetic-button";
import { LiquidGlassButton } from "@/components/lightswind/liquid-glass-button";
import HeroShutterText from "@/components/ui/hero-shutter-text";
import { DotGrid } from "@/components/ui/DotGrid";
import { ArrowRight, CalendarCheck, CheckCircle, SpeakerHigh, SpeakerSimpleSlash } from "@phosphor-icons/react";
import { SlantedGlassMarquee } from "@/components/ui/slanted-glass-marquee";
import { TOOLS_DATA } from "@/lib/marquee-tools";

export function HeroScroll() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const isInView = useInView(containerRef, { amount: 0.05 });

  // Standard polite video initialization: autoplay muted
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    setIsMuted(true);
    video.play().catch(() => {
      // Browser autoplay fallback
    });
  }, []);

  // Viewport playback control: pause when out of view, resume when scrolled back in
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      video.play().catch(() => { });
    } else {
      video.pause();
    }
  }, [isInView]);

  const toggleSound = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.muted) {
      video.muted = false;
      video.volume = 1.0;
      video
        .play()
        .then(() => setIsMuted(false))
        .catch(() => { });
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      aria-label="Hero: Muhammad Umer Farooq CRM Automation Expert"
      className="relative min-h-[100dvh] bg-[var(--background)] text-white overflow-visible flex flex-col justify-between"
    >
      {/* Interactive DotGrid background (ambient layer) */}
      <div className="absolute inset-0 z-0 pointer-events-auto opacity-45">
        <DotGrid
          dotSize={5}
          gap={26}
          baseColor="rgba(184, 219, 217, 0.18)"
          activeColor="#ECB365"
          proximity={135}
          shockRadius={240}
          shockStrength={3.5}
        />
      </div>

      {/* Smooth full-bleed ambient radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_75%_at_50%_0%,rgba(236,179,101,0.1),transparent_80%),radial-gradient(ellipse_70%_50%_at_20%_40%,rgba(32,71,108,0.4),transparent_90%)] pointer-events-none z-0" />

      {/* Main hero content */}
      <div className="relative z-10 flex-1 flex items-center mt-2 sm:mt-8 pt-24 sm:pt-28 lg:pt-24 pb-6 sm:pb-8">
        <div className="max-w-6xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center ">

            {/* Left: Text Content (7 cols) */}
            <div className="lg:col-span-7">
              {/* H1 Headline: Explicit Specialist Positioning */}
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-2"
              >
                GoHighLevel &amp; n8n Automation Expert
              </motion.h1>

              {/* Primary Value Proposition: GPU-Accelerated Shutter Text */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.65rem] font-heading font-semibold text-white tracking-tight leading-[1.18] mb-3"
              >
                <HeroShutterText
                  text="Leads coming in but follow-up falling behind?"
                  accentWords={["Leads", "follow-up", "behind?"]}
                  textClassName="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.65rem] font-heading font-semibold"
                />
              </motion.div>

              {/* Sub-headline / Supporting paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-xs sm:text-sm lg:text-base font-sans text-[var(--ice)]/80 leading-relaxed mb-5 max-w-xl"
              >
                I build practical CRM and automation systems that respond to new inquiries, organize every conversation, and help your team move prospects toward a booked appointment—without relying on manual chasing.
              </motion.p>

              {/* Vertical Trust Checklist */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="space-y-2.5 mb-6"
              >
                {["GoHighLevel • n8n Implementation", "Structured Follow-Up & Human Handoff", "Forms, Calendars, CRM & Messaging Synced"].map((bullet) => (
                  <div key={bullet} className="flex items-center gap-2.5">
                    <CheckCircle size={16} className="text-[var(--accent)] shrink-0" />
                    <span className="text-xs sm:text-sm font-sans text-[var(--ice)]/90 font-medium">{bullet}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <Link href="/contact">
                  <MagneticButton variant="primary" size="md" className="h-11 sm:h-12 px-6 sm:px-7 font-bold">
                    <CalendarCheck size={18} weight="bold" />
                    <span>Book Complimentary Call</span>
                  </MagneticButton>
                </Link>

                <Link href="/contact">
                  <LiquidGlassButton variant="outline" className="h-11 sm:h-12 px-6 sm:px-7 text-xs sm:text-sm font-medium">
                    <span>Discuss Your Project</span>
                    <ArrowRight size={14} />
                  </LiquidGlassButton>
                </Link>
              </motion.div>
            </div>

            {/* Right: Clean Intro Video Frame (5 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 relative max-w-[360px] lg:max-w-full mx-auto w-full"
            >
              {/* Portrait video card */}
              <div className="no-card-glow relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface)] shadow-2xl max-h-[380px] xl:max-h-[420px] group">
                {/* Hero video with poster thumbnail: NO LOOP */}
                <div
                  className="relative aspect-[4/4.5] w-full max-h-[380px] xl:max-h-[420px] overflow-hidden cursor-pointer"
                  onClick={toggleSound}
                >
                  <video
                    ref={videoRef}
                    src="/intro.mp4"
                    poster="/hero-portrait.webp"
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover object-center [transform:translateZ(0)]"
                  />

                  {/* Minimal Sound Toggle */}
                  <button
                    type="button"
                    onClick={toggleSound}
                    className="absolute bottom-3.5 right-3.5 z-20 flex items-center gap-1.5 bg-[var(--background)]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[var(--border-subtle)] hover:border-[var(--accent)] text-white text-xs font-sans font-medium transition-colors shadow-lg cursor-pointer whitespace-nowrap"
                    aria-label={isMuted ? "Unmute video audio" : "Mute video audio"}
                  >
                    {isMuted ? (
                      <>
                        <SpeakerSimpleSlash size={15} className="text-[var(--accent)]" />
                        <span className="text-[11px] text-white/95 font-sans font-medium">Unmute</span>
                      </>
                    ) : (
                      <>
                        <SpeakerHigh size={15} className="text-emerald-400" />
                        <span className="text-[11px] text-emerald-400 font-sans font-medium">Sound On</span>
                      </>
                    )}
                  </button>

                  {/* Soft bottom edge vignette */}
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--background)]/65 to-transparent pointer-events-none" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full-Width Slanted Glassmorphic Marquee (-3deg) embedded in Hero */}
      <div className="w-full relative z-20 pb-6 pt-2 overflow-hidden pointer-events-auto">
        <SlantedGlassMarquee
          items={TOOLS_DATA}
          angle={-3}
          speed={1}
          pauseOnHover={true}
        />
      </div>
    </section>
  );
}

export default HeroScroll;