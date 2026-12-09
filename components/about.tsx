"use client"

import { motion } from "framer-motion"
import { Download } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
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

export function About() {
  return (
    <section id="about" className="py-24">
      <motion.h2
        className="text-sm uppercase tracking-widest text-primary mb-8 flex items-center gap-4"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="w-8 h-px bg-primary" />
        About
      </motion.h2>

      <motion.div
        className="space-y-6 text-muted-foreground leading-relaxed"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.p variants={itemVariants}>
          I&apos;m a{" "}
          <span className="text-foreground font-medium">Full Stack Software Engineer</span>, currently working as a Full Stack Developer at{" "}
          <span className="text-foreground font-medium">Proxima AI</span>. I&apos;m also a BS Computer Science student at the University of Karachi (UBIT), where I&apos;m a Gold Medalist.
        </motion.p>
        <motion.p variants={itemVariants}>
          I work across the whole product: interfaces in{" "}
          <span className="text-foreground font-medium">React</span>,{" "}
          <span className="text-foreground font-medium">Next.js</span> and{" "}
          <span className="text-foreground font-medium">React Native</span>, APIs in{" "}
          <span className="text-foreground font-medium">Node.js</span>,{" "}
          <span className="text-foreground font-medium">NestJS</span> and{" "}
          <span className="text-foreground font-medium">FastAPI</span>, and deployments with{" "}
          <span className="text-foreground font-medium">Docker</span> on{" "}
          <span className="text-foreground font-medium">AWS</span> and{" "}
          <span className="text-foreground font-medium">GCP</span>, using Nginx and GitHub Actions.
        </motion.p>
        <motion.p variants={itemVariants}>
          A big part of my work is{" "}
          <span className="text-foreground font-medium">production support</span>: when something breaks on a live app, I check the server and container logs, the API responses and the database records, and fix the root cause instead of patching the symptom. I also work with AI: OCR pipelines, text-to-speech, RAG and LLM integrations.
        </motion.p>

        <motion.div variants={itemVariants} className="pt-4">
          <motion.a
            href="/resume.pdf"
            download="Ashhad_Ahmed_Siddiqi_CV.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-5 h-5" />
            Download My Resume
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  )
}
