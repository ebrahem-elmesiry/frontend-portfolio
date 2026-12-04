"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { useState } from "react";

type Project = {
  title: string;
  description: string;
  image: string;
  stack: string[];
  contribution: string;
  liveUrl: string;
  githubUrl: string;
};

export function ProjectsSection() {
  const projects: Project[] = [
    {
      title: "SaaS Task Management Platform",
      description:
        "A full-featured task management platform that helps teams organize projects, manage tasks, collaborate efficiently, and track progress through a modern SaaS experience.",
      image: "/images/projects/saas-task-manager.png",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn UI",
        "Supabase",
        "PostgreSQL",
        "TanStack Query",
        "dnd-kit",
      ],
      contribution:
        "Designed and developed the complete application, including UI architecture, authentication, database integration, user roles, real-time features, and performance optimization.",
      liveUrl: "https://saas-task-manager-rho.vercel.app/auth/Login",
      githubUrl: "https://github.com/ebrahem-elmesiry/SaaS-Task-Manager",
    },
    {
      title: "Exclusive Store",
      description:
        "A modern e-commerce store with a full customer experience — search and filters, persistent cart, wishlist, and secure checkout — plus a data-driven admin dashboard for products, orders, coupons, and analytics.",
      image: "/images/projects/ecommerce.png",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Shadcn UI",
        "Resend",
        "Supabase",
      ],
      contribution:
        "Developed the frontend architecture, implemented reusable UI components, integrated backend services, and optimized the overall user experience.",
      liveUrl: "https://e-commerce-store-with-admin-dashboa.vercel.app/",
      githubUrl:
        "https://github.com/ebrahem-elmesiry/E-commerce-Store-with-Admin-Dashboard",
    },
  ];

  return (
    <section id="projects" className="bg-[#0b1220] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-1 bg-[#ff6a3d]" />
            <h2 className="text-white text-4xl md:text-5xl font-bold">
              Projects
            </h2>
            <div className="w-16 h-1 bg-[#ff6a3d]" />
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my recent work and creative solutions
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-[#111827] rounded-xl overflow-hidden border border-[#ff6a3d]/20 hover:border-[#ff6a3d] transition-all duration-300 group"
    >
      {/* Project Image */}
      <div className="relative h-64 overflow-hidden">
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.4 }}
          className="relative w-full h-full"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>

        {/* Desktop-only hover overlay (hidden on mobile, no pointer events when not hovered) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.9 : 0 }}
          transition={{ duration: 0.3 }}
          className={`absolute inset-0 bg-[#0b1220] hidden md:flex items-center justify-center gap-4 ${
            isHovered ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#ff6a3d] text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:shadow-lg hover:shadow-[#ff6a3d]/50 transition-all"
          >
            <ExternalLink size={18} />
            Live Demo
          </motion.a>
          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ delay: 0.2 }}
            className="border-2 border-[#ff6a3d] text-[#ff6a3d] px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-[#ff6a3d]/10 transition-all"
          >
            <Github size={18} />
            GitHub
          </motion.a>
        </motion.div>
      </div>

      {/* Mobile actions outside image container so they are not clipped by overflow-hidden */}
      <div className="flex md:hidden items-center gap-3 p-4 border-b border-[#ff6a3d]/10">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-[#ff6a3d] text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium"
        >
          <ExternalLink size={16} />
          Live Demo
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 border border-[#ff6a3d] text-[#ff6a3d] px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium"
        >
          <Github size={16} />
          GitHub
        </a>
      </div>

      {/* Project Info */}
      <div className="p-6">
        <h3 className="text-white text-xl font-bold mb-2 group-hover:text-[#ff6a3d] transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1 rounded-full bg-[#ff6a3d]/10 border border-[#ff6a3d]/30 text-[#ff6a3d]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Contribution */}
        <p className="text-gray-400 text-sm leading-relaxed mt-4">
          <span className="text-[#ff6a3d] font-semibold">
            My contribution:{" "}
          </span>
          {project.contribution}
        </p>
      </div>
    </motion.div>
  );
}
