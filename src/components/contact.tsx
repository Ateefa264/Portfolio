"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2, MapPin, Phone, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import SectionHeading from "./section-heading";
import { profile } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

export default function Contact() {
  useSectionInView("Contact", 0.35);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus("sending");
    setFeedback("");

    try {
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const apiData = await apiRes.json().catch(() => ({}));

      if (!apiRes.ok) {
        setStatus("error");
        setFeedback(
          apiData?.error ||
            `Could not send right now. You can email ${profile.email} directly.`
        );
        return;
      }

      if (apiData?.useClientFormSubmit) {
        const fsRes = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              _subject: subject.trim() || `Portfolio Inquiry from ${name.trim()}`,
              _replyto: email.trim(),
              _template: "table",
              message: message.trim(),
            }),
          }
        );

        const fsData = await fsRes.json().catch(() => ({}));
        const msg = String(fsData?.message ?? "");

        if (msg.toLowerCase().includes("activation")) {
          setStatus("sent");
          setFeedback(
            `One-time setup: FormSubmit sent an "Activate Form" link to ${profile.email}. Click it once, then resend.`
          );
          return;
        }

        if (!fsRes.ok || fsData?.success === false || fsData?.success === "false") {
          setStatus("error");
          setFeedback(
            msg ||
              `Could not deliver message right now. Please email ${profile.email} directly.`
          );
          return;
        }
      }

      setStatus("sent");
      setFeedback("Message sent! Thank you — Ateefa will receive it shortly.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending. Please email ${profile.email} directly.`
      );
    }
  };

  return (
    <motion.section
      id="contact"
      className="mb-20 w-full max-w-6xl mx-auto scroll-mt-24 px-4 sm:px-8"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
    >
      <SectionHeading eyebrow="Get In Touch">
        Let&apos;s Stay Connected
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Direct Info Column (inspired by editorial reference) */}
        <div className="lg:col-span-4 rounded-2xl editorialBorder bg-linen-100/90 dark:bg-espresso-900 p-6 sm:p-7 text-left flex flex-col justify-between">
          <div className="space-y-5">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-terracotta-600 dark:text-[#D99B7E]">
                Email Address
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-espresso-800 dark:text-linen-100 hover:text-terracotta-600 transition break-all"
              >
                <Mail className="w-4 h-4 shrink-0 text-terracotta-600 dark:text-[#D99B7E]" />
                <span>{profile.email}</span>
              </a>
            </div>

            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-terracotta-600 dark:text-[#D99B7E]">
                Location
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-espresso-800 dark:text-linen-100">
                <MapPin className="w-4 h-4 shrink-0 text-terracotta-600 dark:text-[#D99B7E]" />
                <span>{profile.location}</span>
              </p>
            </div>

            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-terracotta-600 dark:text-[#D99B7E]">
                Phone Number
              </p>
              <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-espresso-800 dark:text-linen-100 hover:text-terracotta-600 transition"
              >
                <Phone className="w-4 h-4 shrink-0 text-terracotta-600 dark:text-[#D99B7E]" />
                <span>{profile.phone}</span>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#DDD1C2] dark:border-white/10">
            <p className="text-[11px] font-mono uppercase tracking-wider text-espresso-600 dark:text-linen-300/75 mb-3">
              Social Media
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full editorialBorder bg-linen-50 dark:bg-espresso-950 flex items-center justify-center text-espresso-800 dark:text-linen-100 hover:bg-espresso-800 hover:text-linen-50 transition"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full editorialBorder bg-linen-50 dark:bg-espresso-950 flex items-center justify-center text-espresso-800 dark:text-linen-100 hover:bg-espresso-800 hover:text-linen-50 transition"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Editorial Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 rounded-2xl editorialBorder bg-white/85 dark:bg-espresso-900 p-6 sm:p-8 text-left flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-espresso-800 dark:text-linen-100">
                Full Name <span className="text-terracotta-600">*</span>
              </span>
              <input
                type="text"
                name="name"
                required
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="h-11 px-4 rounded-xl editorialBorder bg-linen-50/70 text-sm text-espresso-800 placeholder:text-espresso-600/50 outline-none focus:border-terracotta-600 dark:bg-espresso-950 dark:text-white dark:placeholder:text-linen-300/40 transition"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-espresso-800 dark:text-linen-100">
                Email Address <span className="text-terracotta-600">*</span>
              </span>
              <input
                type="email"
                name="email"
                required
                maxLength={200}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 px-4 rounded-xl editorialBorder bg-linen-50/70 text-sm text-espresso-800 placeholder:text-espresso-600/50 outline-none focus:border-terracotta-600 dark:bg-espresso-950 dark:text-white dark:placeholder:text-linen-300/40 transition"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-espresso-800 dark:text-linen-100">
              Subject
            </span>
            <input
              type="text"
              name="subject"
              maxLength={160}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Project collaboration, role, or inquiry"
              className="h-11 px-4 rounded-xl editorialBorder bg-linen-50/70 text-sm text-espresso-800 placeholder:text-espresso-600/50 outline-none focus:border-terracotta-600 dark:bg-espresso-950 dark:text-white dark:placeholder:text-linen-300/40 transition"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-espresso-800 dark:text-linen-100">
              Message <span className="text-terracotta-600">*</span>
            </span>
            <textarea
              name="message"
              required
              maxLength={5000}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className="p-4 rounded-xl editorialBorder bg-linen-50/70 text-sm text-espresso-800 placeholder:text-espresso-600/50 outline-none focus:border-terracotta-600 dark:bg-espresso-950 dark:text-white dark:placeholder:text-linen-300/40 transition resize-y"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            {status === "sent" ? (
              <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{feedback}</span>
              </p>
            ) : status === "error" ? (
              <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-rose-700 dark:text-rose-400">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{feedback}</span>
              </p>
            ) : (
              <span />
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-espresso-700 hover:bg-terracotta-600 disabled:opacity-60 text-linen-50 text-xs font-semibold uppercase tracking-wider transition dark:bg-[#C97A57] dark:text-espresso-950 dark:hover:bg-[#DFA083]"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Get In Touch</span>
                  <Send className="w-3.5 h-3.5 opacity-90 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.section>
  );
}
