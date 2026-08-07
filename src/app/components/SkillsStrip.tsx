"use client";

import { motion } from "motion/react";
import {
  Code,
  FileCode2,
  Atom,
  Globe,
  Palette,
  Layers,
  Search,
  Database,
  Server,
  Triangle,
  Github,
  Figma,
} from "lucide-react";

export function SkillsStrip() {
  const skills = [
    { name: "JavaScript", icon: Code },
    { name: "TypeScript", icon: FileCode2 },
    { name: "React", icon: Atom },
    { name: "Next.js", icon: Globe },
    { name: "Tailwind CSS", icon: Palette },
    { name: "Shadcn UI", icon: Layers },
    { name: "React Query", icon: Search },
    { name: "Supabase", icon: Database },
    { name: "PostgreSQL", icon: Server },
    { name: "Vercel", icon: Triangle },
    { name: "Git & GitHub", icon: Github },
    // { name: 'Figma', icon: Figma },
  ];

  return (
    <section className="bg-[#111827] py-12 px-6 border-y border-[#ff6a3d]/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                whileHover={{ y: -5, color: "#ff6a3d" }}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <Icon className="w-8 h-8 text-gray-400 group-hover:text-[#ff6a3d] transition-colors duration-300" />
                <span className="text-gray-400 font-medium group-hover:text-[#ff6a3d] transition-colors duration-300">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
