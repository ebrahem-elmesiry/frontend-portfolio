"use client";

import { motion } from "motion/react";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  const socialLinks = [
    {
      icon: Github,
      url: "https://github.com/ebrahem-elmesiry",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      url: "https://www.linkedin.com/in/ebrahem-elmesiry-4505a8394/",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      url: "mailto:ebrahemelmesiry2016@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="bg-[#0b1220] border-t border-[#ff6a3d]/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-8"
        >
          {/* Social Icons */}
          <div className="flex items-center gap-6">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    scale: 1.2,
                    color: "#ff6a3d",
                    rotate: 5,
                  }}
                  className="w-12 h-12 rounded-full bg-[#111827] border border-[#ff6a3d]/20 hover:border-[#ff6a3d] flex items-center justify-center text-gray-400 transition-all duration-300"
                >
                  <Icon size={20} />
                </motion.a>
              );
            })}
          </div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-center"
          >
            <p className="flex items-center gap-2 flex-wrap justify-center">
              <span>© 2026 Ebrahem Elmesiry. Built with</span>
              <Heart
                size={16}
                className="text-[#ff6a3d] inline"
                fill="#ff6a3d"
              />
              <span>and Next.js</span>
            </p>
          </motion.div>

          {/* Back to Top Button */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{
              scale: 1.1,
              boxShadow: "0 0 20px rgba(255, 106, 61, 0.5)",
            }}
            whileTap={{ scale: 0.9 }}
            className="text-[#ff6a3d] border-2 border-[#ff6a3d] px-6 py-2 rounded-full hover:bg-[#ff6a3d]/10 transition-all"
          >
            Back to Top ↑
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
}
