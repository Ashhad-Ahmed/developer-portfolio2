'use client';

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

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
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
}

interface ExperienceItem {
  period: string
  title: string
  company: string
  companyUrl?: string
  logo?: string
  logoBg?: string
  description: string
  technologies: string[]
}

const experiences: ExperienceItem[] = [
  {
    period: "Jan 2026 — Present",
    title: "Full Stack Developer",
    company: "Proxima AI",
    logo: "/logos-proxima.jpg",
    logoBg: "#FFFFFF",
    description:
      "Containerize Next.js and NestJS applications with Docker and deploy them on Linux servers behind Nginx, with GitHub Actions CI/CD on every push, on AWS and GCP. Troubleshoot live issues by checking server and container logs, API responses and database records, then fixing the root cause. Worked on and published an Urdu Text-to-Speech app on Google Play across the app and the backend (OCR, audio generation, synced word highlighting), and fixed a production crash during audio playback. Developed a trading and learning (LMS) platform with Next.js and NestJS, including wallet payment integration.",
    technologies: ["Linux", "Docker", "Nginx", "AWS", "GCP", "GitHub Actions", "Log Analysis", "NestJS", "Next.js", "MySQL"],
  },
  {
    period: "Apr 2025 — Nov 2025",
    title: "Frontend Developer (Intern)",
    company: "Fortify",
    logo: "/logos-fortify.jpg",
    logoBg: "#FFFFFF",
    description:
      "Integrated the Google Ads API with OAuth 2.0 for ad account access and campaign management, including token exchange, token refresh and webhook subscriptions. Built and maintained the Node.js/Express REST APIs behind frontend features with JWT authentication and role-based access control. Developed mobile UI screens and fixed bugs to improve app stability.",
    technologies: ["React Native", "Node.js", "Express.js", "Google Ads API", "OAuth 2.0", "Webhooks", "JWT"],
  },
  {
    period: "Jun 2024 — Dec 2024",
    title: "React Native Developer (Intern)",
    company: "360XpertSolutions",
    logo: "/logos-360xpert.jpg",
    logoBg: "#181816",
    description:
      "Debugged and stabilized Deen App, a React Native app with 1M+ users: resolved critical bugs, fixed UI issues across devices, built the home screen and upgraded it to the latest React Native version. Built the E-Invoice app screens and invoice generation flow for iOS and Android.",
    technologies: ["React Native", "Firebase", "Redux", "React Navigation"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <motion.h2
        className="text-sm uppercase tracking-widest text-primary mb-12 flex items-center gap-4"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="w-8 h-px bg-primary" />
        Experience
      </motion.h2>

      <motion.div
        className="space-y-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="group grid md:grid-cols-[140px_1fr] gap-4 md:gap-8"
            variants={itemVariants}
          >
            <div className="text-sm text-muted-foreground">{exp.period}</div>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                {exp.logo && (
                  <span
                    className="relative shrink-0 w-28 h-12 rounded-lg overflow-hidden border border-border"
                    style={{ backgroundColor: exp.logoBg ?? "#FFFFFF" }}
                  >
                    <Image
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      fill
                      sizes="112px"
                      className="object-contain p-1"
                    />
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="text-foreground font-medium text-base sm:text-lg leading-snug">
                    {exp.title}
                  </h3>
                  {exp.companyUrl ? (
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1 text-sm sm:text-base font-semibold"
                    >
                      {exp.company}
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>
                  ) : (
                    <p className="text-primary text-sm sm:text-base font-semibold">{exp.company}</p>
                  )}
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {exp.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="text-xs bg-primary/10 text-primary border-0 hover:bg-primary/20"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
