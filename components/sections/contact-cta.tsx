"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "@/components/lightswind/magnetic-button";
import { LiquidGlassButton } from "@/components/lightswind/liquid-glass-button";
import Link from "next/link";
import { CalendarCheck, ArrowRight } from "@/lib/custom-phosphor";

export function ContactCTA() {
  return (
    <section aria-label="Call to Action" className="py-20 sm:py-28 lg:py-32 px-5 sm:px-6 bg-[var(--background)]">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--surface-elevated)] to-[var(--surface)] border border-[var(--border-subtle)] p-6 sm:p-12 md:p-20 text-center"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--accent)/10_0%,_transparent_70%)] pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-6xl font-heading font-semibold text-white leading-[1.15] mb-5 sm:mb-6"
            >
              Let&apos;s Eliminate Manual Work &amp;{" "}
              <span className="text-[var(--accent)] italic">Scale Your Business.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[var(--ice)]/80 font-sans text-lg mb-10 max-w-xl mx-auto"
            >
              Book a consultation today. We&apos;ll map out exactly how to automate your business operations, improve your systems, and scale with powerful CRM automation.
            </motion.p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <MagneticButton variant="primary" size="md" className="h-11 sm:h-12 px-6 sm:px-7 font-bold">
                  <CalendarCheck size={18} weight="bold" />
                  <span>Book Complimentary Call</span>
                </MagneticButton>
              </Link>
              <Link href="/services">
                <LiquidGlassButton variant="outline" className="h-11 sm:h-12 px-6 sm:px-7 text-xs sm:text-sm font-medium">
                  <span>View My Services</span>
                  <ArrowRight size={14} />
                </LiquidGlassButton>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}