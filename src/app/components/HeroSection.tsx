"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen bg-[#0b1220] pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-12rem)]">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <motion.p
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[#ff6a3d] text-lg font-medium"
            >
              Hello.
            </motion.p>

            <div className="space-y-2">
              <motion.h1
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-white text-4xl md:text-5xl lg:text-6xl font-bold"
              >
                I'm Ebrahem Elmesiry
              </motion.h1>
              <motion.h2
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-white text-5xl md:text-6xl lg:text-7xl font-extrabold"
              >
                Frontend Developer
              </motion.h2>
            </div>

            <motion.p
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-gray-400 text-lg max-w-xl leading-relaxed"
            >
              I build modern web applications with React, Next.js, and
              TypeScript — creating responsive, fast, and user-friendly
              experiences for real-world projects.
            </motion.p>

            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(255, 106, 61, 0.5)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-[#ff6a3d] text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 shadow-lg shadow-[#ff6a3d]/30 transition-all"
              >
                Got a project? <ArrowRight size={20} />
              </motion.button>

              <motion.a
                href="/resume/Ebrahem_Ahmed_CV.pdf"
                download
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(255, 106, 61, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-[#ff6a3d] text-[#ff6a3d] px-8 py-4 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#ff6a3d]/10 transition-all"
              >
                My Resume <Download size={20} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side - Image with Circle Ring */}
          <motion.div
            initial={{ x: 100, opacity: 0, scale: 0.8 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            {/* Decorative elements */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] border-4 border-[#ff6a3d]/30 rounded-full"
            />
            <motion.div
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-[420px] h-[420px] lg:w-[520px] lg:h-[520px] border-2 border-[#ff6a3d]/20 rounded-full border-dashed"
            />

            {/* Abstract arrows/shapes */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-10 right-10 w-16 h-16 border-l-4 border-t-4 border-[#ff6a3d] rotate-45"
            />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="absolute bottom-10 left-10 w-12 h-12 border-r-4 border-b-4 border-[#ff6a3d]/60 -rotate-45"
            />

            {/* Developer Image */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative z-10 rounded-full overflow-hidden w-[350px] h-[350px] lg:w-[450px] lg:h-[450px] shadow-2xl shadow-[#ff6a3d]/20 border-4 border-[#ff6a3d]/40"
            >
              <Image
                src="/images/Graduation%20photo.jpg"
                alt="Developer"
                fill
                sizes="(max-width: 1024px) 350px, 450px"
                priority
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
