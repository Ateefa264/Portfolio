"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  X,
  ZoomIn,
  Smartphone,
  Wrench,
  Hammer,
  CheckCircle2,
  Calendar,
  MapPin,
  Trophy,
  Activity,
  Video,
  History,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaGooglePlay } from "react-icons/fa";
import {
  GalleryKey,
  khiladiGalleryImages,
  quickfixGalleryImages,
  diagnoskinApks,
  diagnoskinLinks,
  getDiagnoskinApkHref,
  ponchoLinks,
  quickfixLinks,
  GalleryImageItem,
} from "@/lib/data";

const GALLERY_TABS: { key: GalleryKey; label: string; tag: string }[] = [
  { key: "khiladi", label: "Khiladi", tag: "14 Screens" },
  { key: "poncho", label: "poncho.pk", tag: "Play Store" },
  { key: "diagnoskin", label: "DiagnoSkin", tag: "4 APKs" },
  { key: "quickfix", label: "QuickFix", tag: "GitHub + UI" },
];

export default function ProjectGallery({
  activeTab,
  onTabChange,
}: {
  activeTab: GalleryKey;
  onTabChange: (tab: GalleryKey) => void;
}) {
  const [lightboxList, setLightboxList] = useState<GalleryImageItem[] | null>(
    null
  );
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (list: GalleryImageItem[], index: number) => {
    setLightboxList(list);
    setLightboxIndex(index);
  };

  useEffect(() => {
    if (!lightboxList) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxList(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % lightboxList.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) => (prev - 1 + lightboxList.length) % lightboxList.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxList]);

  return (
    <div
      id="project-gallery"
      className="mt-14 scroll-mt-24 rounded-3xl editorialBorder bg-linen-200/80 dark:bg-espresso-900 p-5 sm:p-8 shadow-sm"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DDD1C2] dark:border-white/10">
        <div className="text-left">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-terracotta-600 dark:text-[#D99B7E]">
            Interactive Showcase
          </p>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-espresso-800 dark:text-linen-100 mt-1">
            Project Galleries &amp; Releases
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Project galleries"
          className="flex flex-wrap gap-2"
        >
          {GALLERY_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isActive
                    ? "bg-espresso-800 text-linen-50 shadow-sm dark:bg-[#C97A57] dark:text-espresso-950"
                    : "bg-linen-50 editorialBorder text-espresso-700 hover:border-terracotta-500/50 dark:bg-espresso-950 dark:text-linen-200"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                    isActive
                      ? "bg-white/20 text-white dark:bg-black/20 dark:text-espresso-950"
                      : "bg-linen-200 text-terracotta-700 dark:bg-espresso-800 dark:text-[#E2A587]"
                  }`}
                >
                  {tab.tag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        {activeTab === "khiladi" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 text-left">
              <div>
                <h4 className="font-serif text-lg font-semibold text-espresso-800 dark:text-linen-100">
                  Khiladi — Cricket App Screenshots ({khiladiGalleryImages.length})
                </h4>
                <p className="text-xs sm:text-sm text-espresso-600 dark:text-linen-300/75">
                  Click any screen to view full-size in the interactive lightbox.
                </p>
              </div>
              <span className="rounded-full bg-linen-50 editorialBorder text-terracotta-700 dark:bg-espresso-950 dark:text-[#E2A587] px-3 py-1 text-xs font-mono">
                Flutter • Dart • Supabase • Urdu RTL
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {khiladiGalleryImages.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => openLightbox(khiladiGalleryImages, idx)}
                  className="group rounded-2xl editorialBorder bg-linen-50 dark:bg-espresso-950 p-2.5 text-left shadow-sm hover:-translate-y-1 hover:border-terracotta-500/60 transition"
                >
                  <div className="relative aspect-[9/19] w-full overflow-hidden rounded-xl bg-black/95 flex items-center justify-center">
                    <img
                      src={img.src}
                      alt={img.title}
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-espresso-950/0 group-hover:bg-espresso-950/25 transition flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition rounded-full bg-linen-50/95 p-2 text-espresso-800 shadow">
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-espresso-800 dark:text-linen-100 truncate">
                    {img.title}
                  </p>
                  <p className="text-[11px] text-espresso-600 dark:text-linen-300/70 line-clamp-2 mt-0.5">
                    {img.caption}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "poncho" && (
          <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl editorialBorder bg-linen-50 dark:bg-espresso-950 p-5">
              <div>
                <h4 className="font-serif text-lg font-semibold text-espresso-800 dark:text-linen-100">
                  poncho.pk — Sports Booking App (Telerelations)
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-espresso-600 dark:text-linen-300/75">
                  Production-scale Flutter app with court discovery, real-time
                  slot availability, matches &amp; tournaments, and Provider REST
                  API integration.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a
                  href={ponchoLinks.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-espresso-700 hover:bg-terracotta-600 text-linen-50 px-4 py-2 text-xs font-semibold shadow-sm transition dark:bg-[#C97A57] dark:text-espresso-950"
                >
                  <FaGooglePlay className="w-3.5 h-3.5" />
                  <span>Google Play (Android)</span>
                </a>
                <a
                  href={ponchoLinks.generic}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full editorialBorder bg-linen-100 dark:bg-espresso-900 px-4 py-2 text-xs font-semibold text-espresso-800 dark:text-linen-100 hover:border-terracotta-500/60 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Poncho App</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: MapPin,
                  title: "Court Discovery",
                  desc: "Location-aware venue search, pitch types, pricing & facility filters.",
                  pill: "Search & Filter",
                },
                {
                  icon: Calendar,
                  title: "Real-Time Slot Selection",
                  desc: "Live slot availability calendar synced via REST APIs and Provider.",
                  pill: "Live Sync",
                },
                {
                  icon: Trophy,
                  title: "Matches & Tournaments",
                  desc: "Join scheduled fixtures, team brackets, and community sports events.",
                  pill: "Community",
                },
                {
                  icon: Smartphone,
                  title: "Responsive Rendering",
                  desc: "Optimized widget trees and low-latency navigation across Android devices.",
                  pill: "60fps Flutter",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl editorialBorder bg-linen-50 dark:bg-espresso-950 p-5 flex flex-col justify-between"
                  >
                    <div className="rounded-xl bg-linen-200/80 dark:bg-espresso-900 p-4 border border-[#DDD1C2] dark:border-white/10">
                      <div className="flex items-center justify-between">
                        <Icon className="w-5 h-5 text-terracotta-600 dark:text-[#D99B7E]" />
                        <span className="rounded-full bg-linen-50 dark:bg-espresso-950 px-2.5 py-0.5 text-[10px] font-mono text-espresso-700 dark:text-linen-200">
                          {card.pill}
                        </span>
                      </div>
                      <div className="mt-4 space-y-1.5">
                        <div className="h-2 w-3/4 rounded-full bg-espresso-800/15 dark:bg-white/15" />
                        <div className="h-2 w-1/2 rounded-full bg-espresso-800/10 dark:bg-white/10" />
                      </div>
                    </div>
                    <div className="mt-4">
                      <h5 className="font-serif text-base font-semibold text-espresso-800 dark:text-linen-100">
                        {card.title}
                      </h5>
                      <p className="mt-1 text-xs text-espresso-600 dark:text-linen-300/75 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "diagnoskin" && (
          <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl editorialBorder bg-linen-50 dark:bg-espresso-950 p-5">
              <div className="flex items-center gap-4">
                <img
                  src="/projects/diagnoskin/app-icon.png"
                  alt="DiagnoSkin app icon"
                  className="w-14 h-14 rounded-2xl shadow-sm editorialBorder bg-white p-1 shrink-0"
                />
                <div>
                  <h4 className="font-serif text-lg font-semibold text-espresso-800 dark:text-linen-100">
                    DiagnoSkin — AI Skin Disease Detection (FYP)
                  </h4>
                  <p className="text-xs sm:text-sm text-espresso-600 dark:text-linen-300/75 mt-0.5">
                    Hierarchical MobileNetV2 CNN (10 classes, 32 subclasses •
                    93% accuracy on 32.7k images) with Flutter diagnostic UI,
                    doctor consultation &amp; in-app video calls.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
                <a
                  href={diagnoskinLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-espresso-700 hover:bg-terracotta-600 text-linen-50 px-3.5 py-1.5 text-xs font-semibold transition dark:bg-[#C97A57] dark:text-espresso-950"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                  <span>GitHub Repo</span>
                </a>
                <span className="rounded-full bg-linen-200 dark:bg-espresso-800 text-terracotta-700 dark:text-[#E2A587] px-3.5 py-1.5 text-xs font-mono">
                  4 Release APKs
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Sparkles,
                  title: "AI Skin Scan",
                  badge: "Camera / Upload",
                  desc: "PNG/JPG lesion capture & upload with real-time MobileNetV2 inference.",
                },
                {
                  icon: Activity,
                  title: "Hierarchical Results",
                  badge: "93% Accuracy",
                  desc: "Two-tier L1 disease category & L2 specific condition confidence breakdown.",
                },
                {
                  icon: Video,
                  title: "Doctor Consultation",
                  badge: "Agora Video Call",
                  desc: "Nearest dermatologist discovery, appointment booking & in-app video calls.",
                },
                {
                  icon: History,
                  title: "Scan History & Journal",
                  badge: "Supabase Sync",
                  desc: "Longitudinal skin scan logs, treatment reminders, and care journal.",
                },
              ].map((screen) => {
                const Icon = screen.icon;
                return (
                  <div
                    key={screen.title}
                    className="rounded-2xl editorialBorder bg-linen-50 dark:bg-espresso-950 p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl bg-linen-200 dark:bg-espresso-800 flex items-center justify-center text-terracotta-600 dark:text-[#D99B7E]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="rounded-full bg-linen-200 dark:bg-espresso-800 px-2.5 py-0.5 text-[10px] font-mono text-espresso-700 dark:text-linen-200">
                        {screen.badge}
                      </span>
                    </div>
                    <h5 className="font-serif text-base font-semibold text-espresso-800 dark:text-linen-100">
                      {screen.title}
                    </h5>
                    <p className="mt-1 text-xs text-espresso-600 dark:text-linen-300/75 leading-relaxed">
                      {screen.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl editorialBorder bg-linen-50 dark:bg-espresso-950 p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h5 className="font-serif text-base font-semibold text-espresso-800 dark:text-linen-100">
                    Android APK Releases (4 Builds)
                  </h5>
                  <p className="text-xs text-espresso-600 dark:text-linen-300/75">
                    {process.env.NEXT_PUBLIC_DIAGNOSKIN_APK_BASE_URL
                      ? "Served directly via external CDN release links."
                      : "Served locally in dev; configure NEXT_PUBLIC_DIAGNOSKIN_APK_BASE_URL for GitHub Releases CDN."}
                  </p>
                </div>
                <a
                  href={diagnoskinLinks.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-terracotta-600 hover:underline dark:text-[#D99B7E]"
                >
                  <span>All Releases</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {diagnoskinApks.map((apk) => (
                  <a
                    key={apk.file}
                    href={getDiagnoskinApkHref(apk.file)}
                    download={apk.file}
                    className="group flex items-center justify-between gap-3 rounded-xl editorialBorder bg-linen-100/75 dark:bg-espresso-900 px-4 py-3 hover:border-terracotta-500/60 transition"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-espresso-800 dark:text-linen-100 truncate">
                          {apk.label}
                        </span>
                        {apk.recommended && (
                          <span className="rounded-full bg-terracotta-600 text-linen-50 px-2 py-0.5 text-[10px] font-medium">
                            Recommended
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-espresso-600 dark:text-linen-300/75 mt-0.5">
                        {apk.arch} • {apk.size}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-linen-200 dark:bg-espresso-800 text-terracotta-700 dark:text-[#D99B7E] group-hover:bg-terracotta-600 group-hover:text-linen-50 transition flex items-center justify-center shrink-0">
                      <Download className="w-4 h-4" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "quickfix" && (
          <div className="space-y-6 text-left">
            <div className="rounded-2xl editorialBorder bg-gradient-to-br from-[#EFE3CE] via-[#F5EDE0] to-[#EAE0D2] dark:from-[#2B211B] dark:via-[#221A15] dark:to-[#1B1410] p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2.5 rounded-xl bg-[#0B2D48] text-[#E6C78B] px-3.5 py-2 shadow-sm">
                    <span className="font-mono font-bold tracking-[0.2em] text-sm">
                      QUICKFIX
                    </span>
                    <span className="inline-flex items-center -space-x-1">
                      <Wrench className="w-4 h-4 rotate-45" />
                      <Hammer className="w-4 h-4 -rotate-12" />
                    </span>
                  </div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-terracotta-700 dark:text-[#D99B7E] mt-2">
                    Your Instant Solution • MERN + Socket.io
                  </p>
                  <h4 className="font-serif text-lg sm:text-xl font-semibold text-espresso-800 dark:text-linen-100 mt-2">
                    Dual-Marketplace for Instant Home &amp; Tech Services
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-espresso-600 dark:text-linen-200/80 leading-relaxed">
                    Clients post requests with urgency &amp; budget (&ldquo;Your
                    Wish, Their Skills!&rdquo;) while technicians place real-time
                    Socket.io bids (&ldquo;Bid Smart, Earn Big!&rdquo;)—boosting
                    completed bookings by 40%.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={quickfixLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-espresso-700 hover:bg-terracotta-600 text-linen-50 px-4 py-2 text-xs font-semibold shadow-sm transition dark:bg-[#C97A57] dark:text-espresso-950"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>View GitHub Repo</span>
                    </a>
                    <span className="inline-flex items-center gap-1.5 rounded-full editorialBorder bg-linen-50/90 dark:bg-espresso-950 px-3.5 py-2 text-xs font-medium text-espresso-800 dark:text-linen-100">
                      <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-600 dark:text-[#D99B7E]" />
                      +40% Booking Lift
                    </span>
                  </div>
                </div>

                <div className="w-full lg:w-[22rem] rounded-2xl editorialBorder bg-linen-50/95 dark:bg-espresso-950 p-4 shadow-md shrink-0">
                  <div className="flex items-center justify-between pb-3 border-b border-[#DDD1C2] dark:border-white/10">
                    <span className="text-xs font-bold text-espresso-800 dark:text-linen-100">
                      Live Socket.io Bidding
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-700 dark:text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Real-Time
                    </span>
                  </div>
                  <div className="mt-3 space-y-2.5 text-xs">
                    <div className="rounded-xl bg-linen-100 dark:bg-espresso-900 p-3 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-espresso-800 dark:text-linen-100">
                          AC &amp; Electrical Repair
                        </p>
                        <p className="text-[11px] text-espresso-600 dark:text-linen-300/75">
                          Urgent • Client Budget
                        </p>
                      </div>
                      <span className="font-mono font-bold text-terracotta-600 dark:text-[#D99B7E]">
                        Bid Open
                      </span>
                    </div>
                    <div className="rounded-xl bg-linen-200/80 dark:bg-espresso-800 border border-terracotta-500/25 p-3 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-espresso-800 dark:text-linen-100">
                          Top Technician Offer
                        </p>
                        <p className="text-[11px] text-espresso-600 dark:text-linen-300/80">
                          5★ Rated • 4 yrs exp
                        </p>
                      </div>
                      <span className="rounded-full bg-espresso-800 text-linen-50 dark:bg-[#C97A57] dark:text-espresso-950 px-2.5 py-1 text-[10px] font-semibold">
                        Accepted ✓
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-espresso-600 dark:text-linen-300/75 mb-3">
                UI Design Screens ({quickfixGalleryImages.length}) — Click to
                expand
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {quickfixGalleryImages.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => openLightbox(quickfixGalleryImages, idx)}
                    className="group rounded-2xl editorialBorder bg-linen-50 dark:bg-espresso-950 p-3 text-left shadow-sm hover:-translate-y-1 hover:border-terracotta-500/60 transition"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F3E9D2]">
                      <img
                        src={img.src}
                        alt={img.title}
                        className="w-full h-full object-contain group-hover:scale-[1.02] transition"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-espresso-950/0 group-hover:bg-espresso-950/20 transition flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition rounded-full bg-linen-50/95 p-2 text-espresso-800 shadow">
                          <ZoomIn className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-espresso-800 dark:text-linen-100 truncate">
                      {img.title}
                    </p>
                    <p className="text-[11px] text-espresso-600 dark:text-linen-300/70 line-clamp-2 mt-0.5">
                      {img.caption}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxList && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image gallery lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxList(null)}
          >
            <motion.div
              className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-espresso-950 text-linen-100 p-4 sm:p-6 shadow-2xl"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                <div className="text-left min-w-0">
                  <p className="text-sm font-bold truncate">
                    {lightboxList[lightboxIndex].title}
                  </p>
                  <p className="text-xs text-linen-300/80 truncate">
                    {lightboxList[lightboxIndex].caption}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-mono text-[#E2A587]">
                    {lightboxIndex + 1} / {lightboxList.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxList(null)}
                    aria-label="Close gallery lightbox"
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative mt-4 flex items-center justify-center h-[65vh]">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (prev) =>
                        (prev - 1 + lightboxList.length) % lightboxList.length
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-1 sm:left-3 z-10 p-2.5 rounded-full bg-black/60 hover:bg-terracotta-600 transition border border-white/15"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <img
                  src={lightboxList[lightboxIndex].src}
                  alt={lightboxList[lightboxIndex].title}
                  className="max-h-full max-w-full object-contain rounded-xl"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev + 1) % lightboxList.length)
                  }
                  aria-label="Next image"
                  className="absolute right-1 sm:right-3 z-10 p-2.5 rounded-full bg-black/60 hover:bg-terracotta-600 transition border border-white/15"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
