'use client';

import { motion } from "framer-motion"
import {
  Smartphone,
  Server,
  LifeBuoy,
  Terminal,
  Database,
  Brain,
  Cloud,
  GitBranch,
  Code2,
  type LucideIcon,
} from "lucide-react"

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiFirebase,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiPython,
  SiFastapi,
  SiDjango,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiJsonwebtokens,
  SiOpenai,
  SiClaude,
  SiGooglegemini,
  SiLangchain,
  SiDocker,
  SiGooglecloud,
  SiLinux,
  SiNginx,
  SiGithubactions,
  SiVercel,
  SiGit,
  SiGithub,
  SiPostman,
  SiHostinger,
  SiChartdotjs,
} from "react-icons/si"
import { FaAws } from "react-icons/fa"
import { IoNavigate, IoNotifications, IoShieldCheckmark, IoScan, IoLayers } from "react-icons/io5"
import { MdApi, MdSearch, MdBugReport, MdManageSearch, MdRocketLaunch, MdHttp, MdDns, MdLan } from "react-icons/md"
import { TbTargetArrow, TbSql, TbTerminal2, TbStatusChange } from "react-icons/tb"
import type { IconType } from "react-icons"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Production Support",
    icon: LifeBuoy,
    skills: [
      { name: "Application Troubleshooting", icon: MdBugReport, color: "#FF6B6B" },
      { name: "Log Analysis", icon: MdManageSearch, color: "#00D9FF" },
      { name: "Root-Cause Analysis", icon: TbTargetArrow, color: "#FFD93D" },
      { name: "API Debugging (Postman)", icon: SiPostman, color: "#FF6C37" },
      { name: "SQL Queries & JOINs", icon: TbSql, color: "#4479A1" },
      { name: "Production Deployments", icon: MdRocketLaunch, color: "#28C840" },
    ],
  },
  {
    title: "Linux & Networking",
    icon: Terminal,
    skills: [
      { name: "Linux CLI (logs, processes, services)", icon: TbTerminal2, color: "#FCC624" },
      { name: "Nginx", icon: SiNginx, color: "#009639" },
      { name: "HTTP / HTTPS", icon: MdHttp, color: "#9FC9FF" },
      { name: "DNS", icon: MdDns, color: "#00D9FF" },
      { name: "Ports", icon: MdLan, color: "#A78BFA" },
      { name: "HTTP Status Codes", icon: TbStatusChange, color: "#FB923C" },
    ],
  },
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript (ES6+)", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Chart.js", icon: SiChartdotjs, color: "#FF6384" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "Django", icon: SiDjango, color: "#44B78B" },
      { name: "REST APIs", icon: MdApi, color: "#00D9FF" },
      { name: "JWT & RBAC", icon: SiJsonwebtokens, color: "#FB015B" },
      { name: "OAuth 2.0", icon: IoShieldCheckmark, color: "#4285F4" },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    title: "Mobile",
    icon: Smartphone,
    skills: [
      { name: "React Native", icon: SiReact, color: "#61DAFB" },
      { name: "React Navigation", icon: IoNavigate, color: "#61DAFB" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "Push Notifications", icon: IoNotifications, color: "#FF6B6B" },
      { name: "Play Store Publishing", icon: IoLayers, color: "#3DDC84" },
    ],
  },
  {
    title: "AI Integrations",
    icon: Brain,
    skills: [
      { name: "OpenAI", icon: SiOpenai, color: "#FFFFFF" },
      { name: "Claude", icon: SiClaude, color: "#D97757" },
      { name: "Gemini", icon: SiGooglegemini, color: "#8E75B2" },
      { name: "LangChain", icon: SiLangchain, color: "#2EBD85" },
      { name: "RAG & Vector Search", icon: MdSearch, color: "#00D9FF" },
      { name: "OCR Pipelines", icon: IoScan, color: "#FFD93D" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "AWS", icon: FaAws, color: "#FF9900" },
      { name: "Google Cloud", icon: SiGooglecloud, color: "#4285F4" },
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
      { name: "Nginx", icon: SiNginx, color: "#009639" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
    ],
  },
  {
    title: "Tools",
    icon: GitBranch,
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Hostinger", icon: SiHostinger, color: "#673DE6" },
    ],
  },
]

export function Skills() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  return (
    <section id="skills" className="py-24">
      <motion.h2
        className="text-sm font-semibold uppercase tracking-widest text-primary mb-8"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Skills
      </motion.h2>

      <motion.div
        className="grid gap-6 sm:grid-cols-2"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skillCategories.map((category) => (
          <motion.div
            key={category.title}
            className="group p-5 rounded-lg bg-secondary/30 border border-border hover:border-primary/30 transition-all duration-300 ease-out"
            variants={itemVariants}
            whileHover={{ borderColor: "rgba(255, 255, 255, 0.4)" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                {category.icon && <category.icon className="w-5 h-5" />}
              </div>
              <h3 className="text-lg font-semibold text-foreground tracking-tight">{category.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="text-sm px-3 py-1.5 rounded-full bg-muted text-muted-foreground flex items-center gap-2 font-medium"
                >
                  <skill.icon className="w-4 h-4" style={{ color: skill.color }} />
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
