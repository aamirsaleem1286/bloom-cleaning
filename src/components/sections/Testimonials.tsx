"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { motion, AnimatePresence } from "framer-motion";

const promises = [
  {
    title: "Professional from start to finish",
    text: "Our trained team arrives on time, works carefully, and treats your home or workplace with respect from the first detail to the last.",
    icon: "Trained staff",
  },
  {
    title: "Fresh, eco-friendly cleaning",
    text: "We choose effective, eco-friendly products that are gentle on your family, pets, and the environment while delivering a thorough clean.",
    icon: "Eco-friendly products",
  },
  {
    title: "No upfront payment",
    text: "We believe trust is earned through great results. You do not pay upfront — payment is due when the service is complete.",
    icon: "Pay after service",
  },
  {
    title: "Satisfaction guaranteed",
    text: "Your happiness is our priority. If something is not right, tell us and we will make it right — that is the Crystal Touch promise.",
    icon: "Care guarantee",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % promises.length);
  const prev = () => setIndex((i) => (i - 1 + promises.length) % promises.length);
  const t = promises[index];

  return (
    <section className="section-pad bg-[#f3f9f6] overflow-hidden">
      <div className="container-shell">
        <Reveal className="mb-14">
          <SectionHeading
            eyebrow="Why Customers Trust Us"
            title="The promises behind every clean"
            description="We build lasting trust with reliable service, safe products, and a genuine commitment to your satisfaction."
          />
        </Reveal>

        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl bg-white border border-line shadow-[0_10px_40px_rgba(18,32,26,0.05)] p-8 sm:p-12">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-dark">
              <Check className="h-3.5 w-3.5" /> Our Service Promise
            </div>
            <div className="min-h-[160px] sm:min-h-[130px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-display text-2xl sm:text-3xl text-foreground leading-snug">“{t.title}”</p>
                  <p className="mt-4 text-lg text-muted leading-relaxed">{t.text}</p>
                  <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-sm font-semibold text-brand-dark">
                    {t.icon}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex gap-2">
                {promises.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to promise ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-brand" : "w-2.5 bg-brand/20 hover:bg-brand/40"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={prev} aria-label="Previous promise" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-foreground hover:bg-brand-soft hover:text-brand transition-colors">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button onClick={next} aria-label="Next promise" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-foreground hover:bg-brand-soft hover:text-brand transition-colors">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
