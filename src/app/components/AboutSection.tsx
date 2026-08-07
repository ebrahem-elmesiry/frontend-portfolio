"use client";

import { motion } from "motion/react";

export function AboutSection() {
  return (
    <section id="about" className="bg-[#0b1220] py-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Right Side - About Text */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-1 h-16 bg-[#ff6a3d]" />
            <h2 className="text-white text-4xl md:text-5xl font-bold">
              About Me
            </h2>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed">
            I'm a Frontend Developer based in Borg Elarab, Alexandria, Egypt,
            specializing in building modern web applications using React,
            Next.js, and TypeScript.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed">
            I focus on creating responsive interfaces, scalable frontend
            architectures, and smooth user experiences — while integrating
            practical backend solutions like Supabase and PostgreSQL when
            needed.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed">
            I've built projects like a full SaaS task management platform and a
            complete e-commerce store, covering everything from UI architecture
            and authentication to database design and performance optimization.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
