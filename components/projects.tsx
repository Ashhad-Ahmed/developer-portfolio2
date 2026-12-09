"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, ExternalLink, Github, Smartphone } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ProjectModal } from "./project-modal"

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

interface Project {
  title: string
  description: string
  image: string
  technologies: string[]
  platform: "iOS" | "Android" | "Cross-platform" | "Web"
  appStoreUrl?: string
  playStoreUrl?: string
  githubUrl?: string
  isWeb?: boolean
  gallery?: string[]
  summary: string
  featured?: boolean
  caseStudy?: { problem: string; built: string; result: string }
}

const projects: Project[] = [
  {
    title: "Urdu Text to Speech",
    summary: "Urdu OCR and text-to-speech app on Google Play with audio-synced word highlighting.",
    featured: true,
    caseStudy: {
      problem: "Urdu books and documents are hard to consume for people who prefer, or need, to listen instead of read.",
      built: "OCR text extraction from camera, images and PDFs, the audio generation flow, word highlighting synced with playback, and Google / iOS sign-in.",
      result: "Published on Google Play, and a production crash during audio playback fixed.",
    },
    description:
      "Worked on and published an Urdu OCR and text-to-speech app on Google Play. Users capture Urdu text with the camera, pick an image or PDF, or type text, and the app reads it aloud. I worked on both the app and the backend: OCR text extraction and formatting, the audio generation flow, Google sign-in and iOS sign-up. I built word highlighting that moves through the text in sync with the audio, handled across frontend and backend, and fixed a crash that happened during audio playback in production.",
    image: "/urduTts/home.jpg",
    technologies: ["OCR", "Text-to-Speech", "Audio-Synced Highlighting", "PDF Reader", "Google Sign-In", "iOS Sign-Up", "Google Play"],
    platform: "Cross-platform",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.atuppk",
    gallery: ["/urduTts/home.jpg", "/urduTts/ocr-highlight.jpg"],
  },
  {
    title: "DocuExtract AI – Document OCR",
    summary: "Drag-and-drop document OCR with a FastAPI + PaddleOCR backend and a React UI.",
    featured: true,
    caseStudy: {
      problem: "Copying text out of scanned documents and images by hand is slow and error-prone.",
      built: "A FastAPI service running PaddleOCR, and a React UI with document preview and zoom, searchable text blocks, scan history and stats.",
      result: "Text extracted line by line and exported to TXT or JSON in one click.",
    },
    description:
      "A document text extraction tool. Users drag and drop an image, and a FastAPI backend runs PaddleOCR and returns the text line by line. The React frontend shows the document preview with zoom, the extracted text as searchable blocks or raw text, word and line stats, a scan history sidebar, and export to TXT or JSON.",
    image: "/documentOcr/1.jpg",
    technologies: ["React 19", "Vite", "Lucide Icons", "Python", "FastAPI", "Uvicorn", "PaddleOCR", "OpenCV", "Pydantic"],
    platform: "Web",
    isWeb: true,
    githubUrl: "https://github.com/Ashhad-Ahmed/Document-OCR-System",
    gallery: ["/documentOcr/1.jpg", "/documentOcr/2.jpg"],
  },
  {
    title: "Trading & Learning Platform (LMS)",
    summary: "Trading and learning platform with Next.js, NestJS and TokenPocket wallet payments.",
    description:
      "A trading and learning management platform with a Next.js frontend and a NestJS backend. I worked across both sides: building the web app screens, developing the REST APIs, integrating TokenPocket wallet payments, and containerizing and deploying the services with Docker and GitHub Actions.",
    image: "/tradingLms/1.jpg",
    technologies: ["Next.js", "NestJS", "TypeScript", "REST APIs", "TokenPocket Wallet", "Docker", "GitHub Actions"],
    platform: "Web",
    isWeb: true,
    gallery: ["/tradingLms/1.jpg"],
  },
  {
    title: "Deen App",
    summary: "Islamic app with 1M+ users: home screen, navigation, UI fixes and Qibla direction.",
    featured: true,
    caseStudy: {
      problem: "A production app with 1M+ users had layout bugs, including Quranic ayat text getting cut off on some devices.",
      built: "The home screen and navigation, UI fixes across devices, Qibla direction with rotation handling and location, and a React Native version upgrade.",
      result: "More stable UI and fewer device-specific issues for a large live user base.",
    },
    description:
      "I worked on a Deen mobile application with 1M+ users, where I developed the home screen and set up navigation between core sections of the app. I also resolved multiple UI issues, including fixing layout inconsistencies and correcting a problem where Quranic ayat text was being cut off on certain devices. In addition, I contributed to the Qibla direction feature by working on rotation handling and integrating device location support to help users accurately identify the Qibla direction. This role gave me hands-on experience working on a large-scale production app, focusing on real user issues, UI reliability, and overall app stability.",
    image: "/deenApp/1.png",
    technologies: ["React Native", "Redux", "Firebase", "React Navigation", "Device Location", "Qibla Compass"],
    platform: "Cross-platform",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.deen&hl=en&pli=1",
    gallery: [
      "/deenApp/1.png",
      "/deenApp/2.png",
      "/deenApp/3.png",
      "/deenApp/4.png",
      "/deenApp/5.png",
      "/deenApp/6.png",
    ],
  },
  {
    title: "MovieFlix",
    summary: "Netflix-style movie app using the TMDB API, custom hooks and Reanimated animations.",
    description:
      "Developed a Netflix-inspired movie streaming app from scratch using React Native with cross-platform compatibility. Integrated React Reanimated for modern animated UIs and implemented custom hooks for reusable business logic. Features multiple screens including Home, Search, Profile, and Saved Movies. The application integrates TMDB (The Movie Database) API to fetch and display latest and trending movies on the home screen in real time. Implemented API calls using custom React hooks, allowing modular data-fetching logic across different screens. This approach improved code readability, avoided repetition, and strengthened understanding of component-based architecture, custom hooks, and scalable app structure in React Native.",
    image: "/movieFlix/1.jpg",
    technologies: ["React Native", "TypeScript", "React Reanimated", "React Navigation", "Custom Hooks", "TMDB API"],
    platform: "Cross-platform",
    githubUrl: "https://github.com/Ashhad-Ahmed/MovieApp",
    gallery: [
      "/movieFlix/1.jpg",
      "/movieFlix/2.png",
      "/movieFlix/3.jpg",
      "/movieFlix/4.jpg",
    ],
  },
  {
    title: "E-Invoice",
    summary: "Invoice app with login, sign-up and an invoice generation flow.",
    description:
      "During my internship, I worked on an E-Invoice mobile application, where I was involved in both the UI implementation and application logic. I developed the app screens from scratch, including the splash screen, login screen, and sign-up screen, and set up smooth navigation between screens. The application was designed to generate digital invoices, where user details, product or service information, and pricing are processed to create a structured invoice for record-keeping and business use. As part of my role, I focused on understanding and implementing the invoice generation flow, ensuring that once the required process was completed, the invoice was generated correctly within the app. I closely worked on the logic that controlled how and when the invoice is created, making sure the data flow and output were accurate. This project helped me gain practical experience in building real-world app features, handling navigation, and understanding how business-oriented applications function at a foundational level.",
    image: "/eInvoice/1.png",
    technologies: ["React Native", "Redux Toolkit", "React Navigation", "REST APIs"],
    platform: "Cross-platform",
    gallery: ["/eInvoice/1.png"],
  },
  {
    title: "Business Directory App",
    summary: "Business listings app with Google sign-in through Clerk and data stored in Firebase Firestore.",
    description:
      "A business directory app built with Expo and Expo Router. Users sign in with Google through Clerk, and business data is loaded from Firebase Firestore. The home screen has a slider, categories and popular businesses, and each category opens a list of businesses.",
    image: "/business-directory/1.png",
    technologies: ["React Native", "Expo", "Expo Router", "Clerk Auth", "Google OAuth", "Firebase Firestore", "Reanimated"],
    platform: "Cross-platform",
    githubUrl: "https://github.com/Ashhad-Ahmed/business-directory",
    gallery: [
      "/business-directory/1.png",
      "/business-directory/2.png",
      "/business-directory/3.png",
      "/business-directory/4.png",
      "/business-directory/5.png",
      "/business-directory/6.png",
      "/business-directory/7.png",
    ],
  },
  {
    title: "Stock Management System",
    summary: "Inventory app with real-time stock updates on every sale and purchase, low-stock alerts and role-based access.",
    description:
      "I developed a Stock Management web application using React, designed for company-level usage to manage and monitor product inventory efficiently. The system handled stock entry, product availability tracking, and inventory updates through a centralized database. The application supported role-based access control, with separate Admin and User roles. Admin users could manage products, update stock quantities, and add new inventory, while users could search products and view remaining stock levels in real time. To improve efficiency, the system automated inventory handling workflows and incorporated AI-assisted logic to support stock monitoring and decision-making, reducing manual effort in tracking product availability. This project strengthened my understanding of React-based web applications, database-driven systems, role-based authentication, and inventory automation concepts.",
    image: "/stockManagement/1.png",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Role-Based Access"],
    platform: "Web",
    isWeb: true,
    gallery: ["/stockManagement/1.png", "/stockManagement/2.png"],
  },
  {
    title: "Travel App",
    summary: "Responsive travel web app with destination search and bookings.",
    description:
      "Designed a responsive travel web app with a clean, mobile-first user interface. Added destination search, trip planning, and booking features with performance optimization.",
    image: "/travelApp/1.png",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Responsive Design"],
    platform: "Web",
    isWeb: true,
    gallery: [
      "/travelApp/1.png",
      "/travelApp/2.png",
      "/travelApp/3.png",
      "/travelApp/4.png",
    ],
  },
]

function PhoneMockup({ image, title }: { image: string; title: string }) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="relative mx-auto w-[180px] h-[360px] bg-card rounded-[2.5rem] p-2 shadow-xl border border-border">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-card rounded-b-2xl" />
      <div className="w-full h-full rounded-4xl bg-secondary overflow-hidden">
        {!imageError ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center p-4">
              <Smartphone className="w-12 h-12 mx-auto text-primary/40 mb-3" />
              <p className="text-xs text-muted-foreground">{title}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function WebMockup({ image, title }: { image: string; title: string }) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="relative mx-auto w-full max-w-[400px] h-[240px] bg-card rounded-lg p-1 shadow-xl border border-border overflow-hidden">
      <div className="w-full h-6 bg-secondary border-b border-border rounded-t flex items-center gap-2 px-3">
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-destructive" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
      </div>
      <div className="w-full h-[calc(100%-28px)] bg-secondary overflow-hidden">
        {!imageError ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center p-4">
              <Smartphone className="w-12 h-12 mx-auto text-primary/40 mb-3" />
              <p className="text-xs text-muted-foreground">{title}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function PlatformBadge({ platform }: { platform: Project["platform"] }) {
  const colors = {
    iOS: "bg-blue-500/10 text-blue-400",
    Android: "bg-green-500/10 text-green-400",
    "Cross-platform": "bg-primary/10 text-primary",
    Web: "bg-purple-500/10 text-purple-400",
  }

  return (
    <span className={`text-xs px-2 py-1 rounded-full ${colors[platform]}`}>
      {platform}
    </span>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-sm"
          aria-label={`View ${project.title} on GitHub`}
        >
          <Github className="w-4 h-4" />
          Code
        </a>
      )}
      {project.playStoreUrl && (
        <a
          href={project.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-sm"
          aria-label={`View ${project.title} on Play Store`}
        >
          <ExternalLink className="w-4 h-4" />
          Play Store
        </a>
      )}
      {project.appStoreUrl && (
        <a
          href={project.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-sm"
          aria-label={`View ${project.title} on App Store`}
        >
          <ExternalLink className="w-4 h-4" />
          App Store
        </a>
      )}
    </div>
  )
}

function FeaturedProject({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const rows = project.caseStudy
    ? [
        { label: "Problem", text: project.caseStudy.problem },
        { label: "What I built", text: project.caseStudy.built },
        { label: "Result", text: project.caseStudy.result },
      ]
    : []

  return (
    <motion.article
      className="group grid lg:grid-cols-[300px_1fr] gap-8 lg:gap-12 items-center rounded-2xl border border-border bg-secondary/20 p-6 md:p-8 hover:border-primary/40 transition-colors cursor-pointer"
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      onClick={onOpen}
    >
      <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
        {project.isWeb ? (
          <WebMockup image={project.image} title={project.title} />
        ) : (
          <PhoneMockup image={project.image} title={project.title} />
        )}
      </motion.div>

      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-semibold text-foreground">{project.title}</h3>
          <PlatformBadge platform={project.platform} />
        </div>

        <dl className="space-y-3">
          {rows.map((row) => (
            <div key={row.label} className="grid sm:grid-cols-[120px_1fr] gap-1 sm:gap-4">
              <dt className="text-xs uppercase tracking-widest text-primary pt-1">{row.label}</dt>
              <dd className="text-muted-foreground leading-relaxed">{row.text}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="text-xs bg-primary/10 text-primary border-0"
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-1">
          <ProjectLinks project={project} />
          <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors inline-flex items-center gap-1">
            View details <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.article>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.article
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-secondary/20 hover:border-primary/40 transition-colors cursor-pointer"
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      onClick={onOpen}
    >
      {project.isWeb ? (
        <div className="relative h-52 overflow-hidden bg-secondary">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="relative h-52 overflow-hidden bg-gradient-to-b from-primary/15 via-secondary/40 to-secondary flex items-end justify-center pt-6">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-auto rounded-t-[1.4rem] border-[5px] border-b-0 border-neutral-800 object-cover object-top shadow-2xl transition-transform duration-500 group-hover:-translate-y-1"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-foreground leading-snug">{project.title}</h3>
          <PlatformBadge platform={project.platform} />
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">{project.summary}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="text-[11px] bg-secondary text-muted-foreground border-0"
            >
              {tech}
            </Badge>
          ))}
        </div>
        <ProjectLinks project={project} />
      </div>
    </motion.article>
  )
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const featuredOrder = ["Urdu Text to Speech", "Deen App", "DocuExtract AI – Document OCR"]
  const featured = projects
    .filter((p) => p.featured)
    .sort((a, b) => featuredOrder.indexOf(a.title) - featuredOrder.indexOf(b.title))
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-24">
      <motion.h2
        className="text-sm uppercase tracking-widest text-primary mb-4 flex items-center gap-4"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="w-8 h-px bg-primary" />
        Projects
      </motion.h2>
      <p className="text-2xl md:text-3xl font-semibold text-foreground mb-12">Featured work</p>

      <div className="space-y-8">
        {featured.map((project) => (
          <FeaturedProject
            key={project.title}
            project={project}
            onOpen={() => setSelectedProject(project)}
          />
        ))}
      </div>

      <h3 className="text-xl font-semibold text-foreground mt-20 mb-8">More projects</h3>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onOpen={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectModal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          project={selectedProject}
        />
      )}
    </section>
  )
}
