"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Check, Copy, Download, Linkedin, Mail, MapPin } from "lucide-react"

const EMAIL = "ashhad.as10@gmail.com"

export function Footer() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <footer id="contact" className="py-24 border-t border-border scroll-mt-20">
      <div className="space-y-16">
        <motion.div
          className="max-w-2xl mx-auto text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-widest text-primary">Contact</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">Let&apos;s work together</h2>
            <p className="text-muted-foreground text-lg">
              I&apos;m open to full stack, application support / production operations, mobile and AI engineering roles. The quickest way to reach me is email.
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              Karachi, Pakistan · Open to remote
            </p>
          </div>

          <div className="mx-auto flex max-w-md items-center justify-between gap-3 rounded-xl border border-border bg-secondary/30 py-2 pl-5 pr-2">
            <span className="truncate font-medium text-foreground">{EMAIL}</span>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              aria-label="Copy email address"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Mail className="w-5 h-5" />
              Email Me
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/ashhad-ahmed-siddiqi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a
              href="/resume.pdf"
              download="Ashhad_Ahmed_Siddiqi_CV.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="w-5 h-5" />
              CV
            </a>
          </div>
        </motion.div>

        <div className="h-px bg-border" />

        <p className="text-center text-muted-foreground text-xs">
          © {new Date().getFullYear()} Ashhad Ahmed Siddiqi
        </p>
      </div>
    </footer>
  )
}
