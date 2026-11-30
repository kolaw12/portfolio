"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { toast } from "sonner";
import { MAILTO_HREF, SITE_PROFILE } from "@/data/siteData";
import { ShaderSurface } from "./ShaderSurface";
import {
  ArrowUpRight,
  DrawOnView,
  LandmarkIcon,
  LiveClock,
  Magnetic,
  SlideLine,
} from "./Chrome";

export function ContactFooter({ onBackToTop }: { onBackToTop?: () => void }) {
  const footerRef = useRef<HTMLElement | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const wordmarkX = useTransform(scrollYProgress, [0.35, 1], ["18%", "0%"]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Message sent — I’ll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
      setModalOpen(false);
    } catch {
      toast.error("Could not send right now. Try emailing directly!");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <footer className="contact" id="contact" ref={footerRef} data-theme="ink">
        <ShaderSurface
          className="contact-gl"
          variant="ember"
          seed={0.42}
          focus={[0.72, 0.02]}
          strength={1}
          hoverRef={footerRef}
        />

        <div className="contact-inner">
          <h2 className="contact-title">
            <SlideLine>Have an idea?</SlideLine>
            <SlideLine from={-1}>
              <span className="tone">Let’s talk.</span>
            </SlideLine>
          </h2>

          <div className="contact-row">
            <div className="contact-actions">
              <Magnetic>
                <a className="btn btn-light btn-lg" href={MAILTO_HREF} data-cursor="Email">
                  {SITE_PROFILE.email} <ArrowUpRight />
                </a>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  className="btn btn-ghost btn-lg"
                  onClick={() => setModalOpen(true)}
                >
                  Write a note <ArrowUpRight />
                </button>
              </Magnetic>
            </div>

            <nav className="contact-links" aria-label="Elsewhere">
              {SITE_PROFILE.links.map((link) => (
                <a
                  key={link.label}
                  className="contact-link"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} <ArrowUpRight />
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Tilted dog-eared paper Resume sheet peeking from bottom-left */}
        <a
          className="footer-resume"
          href={SITE_PROFILE.resume}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open résumé PDF"
          data-cursor="Open PDF"
        >
          <span className="fr-fold" aria-hidden="true" />
          <span className="fr-title">Resume</span>
          <span className="fr-lines" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="fr-open" aria-hidden="true">
            Open <ArrowUpRight />
          </span>
        </a>

        <div className="footer-base">
          <div className="footer-legal">
            <p>© 2026 {SITE_PROFILE.name}. All rights reserved.</p>
            <p>AI &amp; ML Engineering · Full-Stack Web Systems.</p>
            <p className="footer-meta">
              <DrawOnView className="footer-place">
                <LandmarkIcon />
                <LiveClock prefix={SITE_PROFILE.city} />
              </DrawOnView>
              <a
                href="#top"
                onClick={(e) => {
                  if (onBackToTop) {
                    e.preventDefault();
                    onBackToTop();
                  }
                }}
              >
                Back to top ↑
              </a>
            </p>
          </div>

          <motion.p className="wordmark" style={{ x: wordmarkX }} aria-hidden="true">
            {SITE_PROFILE.first}
            <span className="wordmark-c">©</span>
          </motion.p>
        </div>
      </footer>

      {/* Optional quick-note modal wired to /api/contact */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="contact-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              className="contact-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.2, 0.7, 0.1, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="contact-modal-head">
                <div>
                  <p className="tag" style={{ marginBottom: 6 }}>
                    Direct message
                  </p>
                  <h3 id="contact-modal-title">Send Moses a quick note</h3>
                </div>
                <button
                  type="button"
                  className="contact-modal-close"
                  aria-label="Close dialog"
                  onClick={() => setModalOpen(false)}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="contact-field">
                  <label htmlFor="cm-name">Name</label>
                  <input
                    id="cm-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="cm-email">Email</label>
                  <input
                    id="cm-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="cm-msg">Project or idea</label>
                  <textarea
                    id="cm-msg"
                    rows={4}
                    required
                    placeholder="Tell me what you're building…"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 18 }}>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-light" disabled={sending}>
                    {sending ? "Sending…" : "Send note"} <ArrowUpRight />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
