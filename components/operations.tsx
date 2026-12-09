"use client"

import { motion } from "framer-motion"
import { Rocket, Search, Database, Wrench, type LucideIcon } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

interface Step {
  title: string
  icon: LucideIcon
  text: string
}

const steps: Step[] = [
  {
    title: "Deploy",
    icon: Rocket,
    text: "Containerize apps with Docker, run them behind Nginx on Linux servers, and ship through GitHub Actions on every push, on AWS and GCP.",
  },
  {
    title: "Investigate",
    icon: Search,
    text: "When something breaks, start with the evidence: server and container logs, running processes and services, and the API response and status code.",
  },
  {
    title: "Trace",
    icon: Database,
    text: "Follow the request into the backend and the database, and query the records with SQL to compare what the API returned with what was stored.",
  },
  {
    title: "Fix & verify",
    icon: Wrench,
    text: "Fix the root cause rather than the symptom, redeploy, and confirm in the logs that the issue is gone.",
  },
]

interface Incident {
  label: string
  issue: string
  action: string
  outcome: string
}

const incidents: Incident[] = [
  {
    label: "Urdu Text to Speech · Proxima AI",
    issue: "The app crashed during audio playback in production.",
    action: "Traced it across the app and the backend, then reworked how audio is generated on the server and played on the device.",
    outcome: "Crash resolved. The app is live on Google Play.",
  },
  {
    label: "Deen App · 1M+ users",
    issue: "Layout bugs on certain devices, including Quranic text being cut off.",
    action: "Reproduced the issues across devices, fixed the UI and upgraded the app to the latest React Native version.",
    outcome: "A more stable app for a large live user base on iOS and Android.",
  },
  {
    label: "Deployments · Proxima AI",
    issue: "Releases depended on manual build and deploy steps.",
    action: "Set up GitHub Actions pipelines that build the Docker images and deploy them on every push.",
    outcome: "Repeatable deployments to Linux servers behind Nginx.",
  },
]

const terminalLines: { kind: "cmd" | "out" | "note"; text: string }[] = [
  { kind: "note", text: "# a typical first look at a live issue" },
  { kind: "cmd", text: "docker ps --format '{{.Names}}  {{.Status}}'" },
  { kind: "cmd", text: "docker logs --tail 200 api | grep -i error" },
  { kind: "cmd", text: "tail -f /var/log/nginx/error.log" },
  { kind: "cmd", text: "systemctl status nginx" },
  { kind: "cmd", text: "curl -i https://api.example.com/health" },
  { kind: "out", text: "HTTP/1.1 200 OK" },
  { kind: "note", text: "# then check what was actually stored" },
  { kind: "cmd", text: "SELECT id, status, updated_at FROM payments" },
  { kind: "cmd", text: "  WHERE status = 'pending' ORDER BY updated_at DESC;" },
]

export function Operations() {
  return (
    <section id="operations" className="py-24 scroll-mt-20">
      <motion.h2
        className="text-sm uppercase tracking-widest text-primary mb-8 flex items-center gap-4"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="w-8 h-px bg-primary" />
        Production &amp; Operations
      </motion.h2>

      <motion.p
        className="text-muted-foreground leading-relaxed max-w-3xl mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Shipping a feature is half the job. The other half is keeping it running: deploying to{" "}
        <span className="text-foreground font-medium">Linux servers</span>, reading{" "}
        <span className="text-foreground font-medium">logs</span> when something fails, and tracing an issue from the{" "}
        <span className="text-foreground font-medium">API response</span> down to the{" "}
        <span className="text-foreground font-medium">database record</span> until the root cause is fixed.
      </motion.p>

      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
        <motion.ol
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              variants={itemVariants}
              className="flex gap-4 rounded-lg border border-border bg-secondary/30 p-5 transition-colors hover:border-primary/30"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                  <step.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-muted-foreground">0{i + 1}</span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>

        <motion.div
          className="rounded-xl border border-border bg-[#0b0f14] overflow-hidden shadow-lg lg:sticky lg:top-28"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          aria-label="Example troubleshooting commands"
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 text-xs font-mono text-white/50">prod-server: ~</span>
          </div>
          <pre className="overflow-x-auto p-5 text-[13px] leading-7 font-mono">
            {terminalLines.map((line, i) => (
              <div key={i} className="whitespace-pre">
                {line.kind === "cmd" && (
                  <>
                    <span className="text-[#28c840]">$ </span>
                    <span className="text-white/90">{line.text}</span>
                  </>
                )}
                {line.kind === "out" && <span className="text-[#9fc9ff]">{line.text}</span>}
                {line.kind === "note" && <span className="text-white/40">{line.text}</span>}
              </div>
            ))}
            <motion.span
              className="inline-block h-4 w-2 bg-white/70 align-middle"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </pre>
        </motion.div>
      </div>

      <motion.h3
        className="mt-16 mb-6 text-lg font-semibold text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        From production
      </motion.h3>

      <motion.div
        className="grid gap-6 md:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {incidents.map((incident) => (
          <motion.article
            key={incident.label}
            variants={itemVariants}
            className="flex flex-col rounded-lg border border-border bg-secondary/30 p-5 transition-colors hover:border-primary/30"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-primary mb-4">{incident.label}</p>
            <dl className="space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="font-semibold text-foreground">Issue</dt>
                <dd className="text-muted-foreground">{incident.issue}</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">What I did</dt>
                <dd className="text-muted-foreground">{incident.action}</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Outcome</dt>
                <dd className="text-muted-foreground">{incident.outcome}</dd>
              </div>
            </dl>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}
