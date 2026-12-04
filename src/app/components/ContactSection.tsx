"use client";

import { motion } from "motion/react";
import { Mail, MessageCircle, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      formData.append("access_key", "b0133b20-164c-4c32-b6d9-ca3b857c2993");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      if (result.success) {
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error("Failed to send your message. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="bg-[#111827] py-24 px-6">
      <div className="max-w-4xl mx-auto">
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
              Contact
            </h2>
            <div className="w-16 h-1 bg-[#ff6a3d]" />
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Let's work together on your next project
          </p>
        </motion.div>

        <motion.h3
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-white text-2xl font-semibold text-center mb-8"
        >
          Send Me a Message
        </motion.h3>

        {/* contact info */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid sm:grid-cols-3 gap-4 mb-10"
        >
          <a
            href="mailto:ebrahemelmesiry2016@gmail.com"
            className="flex items-center gap-4 p-4 bg-[#0b1220] border border-[#ff6a3d]/20 rounded-lg hover:border-[#ff6a3d] transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-[#ff6a3d]/10 flex items-center justify-center text-[#ff6a3d]">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Email</p>
              <p className="text-white font-medium break-all">
                ebrahemelmesiry2016@gmail.com
              </p>
            </div>
          </a>

          {/* 010: main phone */}
          <a
            href="tel:+2010XXXXXXXX"
            className="flex items-center gap-4 p-4 bg-[#0b1220] border border-[#ff6a3d]/20 rounded-lg hover:border-[#ff6a3d] transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-[#ff6a3d]/10 flex items-center justify-center text-[#ff6a3d]">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Main (Phone)</p>
              <p className="text-white font-medium">01035854559</p>
            </div>
          </a>

          {/* 012: WhatsApp */}
          <a
            href="https://wa.me/201276480215"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 bg-[#0b1220] border border-[#ff6a3d]/20 rounded-lg hover:border-[#ff6a3d] transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-[#ff6a3d]/10 flex items-center justify-center text-[#ff6a3d]">
              <MessageCircle size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">WhatsApp (012)</p>
              <p className="text-white font-medium">01276480215</p>
            </div>
          </a>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Name Input */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <label
              htmlFor="name"
              className="block text-gray-400 mb-2 font-medium"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onFocus={() => setFocusedField("name")}
              onBlur={() => setFocusedField(null)}
              required
              className={`w-full px-6 py-4 bg-[#0b1220] border-2 rounded-lg text-white focus:outline-none transition-all duration-300 ${
                focusedField === "name"
                  ? "border-[#ff6a3d] shadow-lg shadow-[#ff6a3d]/20"
                  : "border-[#ff6a3d]/20"
              }`}
              placeholder="Your name"
            />
          </motion.div>

          {/* Email Input */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <label
              htmlFor="email"
              className="block text-gray-400 mb-2 font-medium"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              required
              className={`w-full px-6 py-4 bg-[#0b1220] border-2 rounded-lg text-white focus:outline-none transition-all duration-300 ${
                focusedField === "email"
                  ? "border-[#ff6a3d] shadow-lg shadow-[#ff6a3d]/20"
                  : "border-[#ff6a3d]/20"
              }`}
              placeholder="your.email@example.com"
            />
          </motion.div>

          {/* Message Textarea */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <label
              htmlFor="message"
              className="block text-gray-400 mb-2 font-medium"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              onFocus={() => setFocusedField("message")}
              onBlur={() => setFocusedField(null)}
              required
              rows={6}
              className={`w-full px-6 py-4 bg-[#0b1220] border-2 rounded-lg text-white focus:outline-none transition-all duration-300 resize-none ${
                focusedField === "message"
                  ? "border-[#ff6a3d] shadow-lg shadow-[#ff6a3d]/20"
                  : "border-[#ff6a3d]/20"
              }`}
              placeholder="Tell me about your project..."
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={
                isSubmitting
                  ? undefined
                  : {
                      scale: 1.02,
                      boxShadow: "0 0 30px rgba(255, 106, 61, 0.5)",
                    }
              }
              whileTap={isSubmitting ? undefined : { scale: 0.98 }}
              className="w-full bg-[#ff6a3d] text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#ff6a3d]/30 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Send Message"} <Send size={20} />
            </motion.button>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
}
