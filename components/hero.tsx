"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { SparklesCore } from "@/components/ui/sparkles"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

const titles = [
  "Full Stack Software Engineer",
  "React Native Developer",
  "Application Support",
  "Production Operations",
  "AI Integrations",
  "Docker & CI/CD",
]

const stats = [
  { value: "1M+", label: "Users on an app I worked on" },
  { value: "Live", label: "App on Google Play" },
  { value: "3", label: "Companies" },
  { value: "Gold", label: "Medalist, University of Karachi" },
]

function TypewriterTitle() {
  const [displayText, setDisplayText] = useState("")
  const [titleIndex, setTitleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentTitle = titles[titleIndex]
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentTitle.length) {
          setDisplayText(currentTitle.substring(0, charIndex + 1))
          setCharIndex(charIndex + 1)
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (charIndex > 0) {
          setDisplayText(currentTitle.substring(0, charIndex - 1))
          setCharIndex(charIndex - 1)
        } else {
          setIsDeleting(false)
          setTitleIndex((prev) => (prev + 1) % titles.length)
        }
      }
    }, isDeleting ? 50 : 80)

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, titleIndex])

  return (
    <div className="text-2xl md:text-3xl lg:text-4xl font-medium text-primary h-10 md:h-12 lg:h-14">
      {displayText}
      <motion.span
        className="inline-block w-1 h-8 md:h-10 lg:h-12 bg-primary ml-2 align-middle"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      />
    </div>
  )
}

export function Hero() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  return (
    <section className="min-h-screen flex flex-col justify-center pt-28 pb-16 lg:pt-32 lg:pb-20 relative overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <SparklesCore
          id="tsparticles-hero"
          background="transparent"
          minSize={0.4}
          maxSize={1.2}
          particleDensity={35}
          className="w-full h-full"
          particleColor="#9fc9ff"
          speed={2}
        />
      </div>
      <motion.div
        className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="lg:order-last">
            <motion.div
              className="relative w-36 h-36 md:w-48 md:h-48 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-primary/30 transition-all duration-300 ease-out"
              variants={itemVariants}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Image
                src="/profile.jpg"
                alt="Profile photo"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
        </div>
        <div className="space-y-7">
        <motion.div variants={itemVariants}>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Open to opportunities · Karachi / Remote
          </span>
        </motion.div>
        <motion.h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground text-balance leading-tight" variants={itemVariants}>
          Ashhad Ahmed Siddiqi
        </motion.h1>
        <div className="text-2xl md:text-3xl lg:text-4xl">
          <TypewriterTitle />
        </div>
        <motion.p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed" variants={itemVariants}>
          I build web and mobile apps end to end, then deploy and run them in production: Docker and Nginx on Linux servers, AWS and GCP for cloud, and CI/CD with GitHub Actions. When something breaks, I trace it from the logs and APIs down to the database. One of my apps is live on the Play Store, and I&apos;ve shipped fixes to an app with 1M+ users.
        </motion.p>

        <motion.div className="flex flex-wrap items-center gap-4 pt-2" variants={itemVariants}>
          <a
            href="/resume.pdf"
            download="Ashhad_Ahmed_Siddiqi_CV.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Download className="h-5 w-5" />
            Download CV
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            Contact Me
            <ArrowRight className="h-5 w-5" />
          </a>
          <div className="flex items-center gap-5 sm:ml-4">
            <a
              href="https://github.com/ashhad-ahmed"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://linkedin.com/in/ashhad-ahmed-siddiqi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:ashhad.as10@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </motion.div>

        <motion.dl
          className="grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-xl border border-border bg-border max-w-3xl"
          variants={itemVariants}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-background/80 backdrop-blur px-5 py-4">
              <dt className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</dt>
              <dd className="text-xs md:text-sm text-muted-foreground mt-1">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
        </div>
      </motion.div>
    </section>
  )
}
