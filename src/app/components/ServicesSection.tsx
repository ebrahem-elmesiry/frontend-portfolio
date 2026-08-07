"use client";

import { motion } from 'motion/react';
import { Code2, MonitorSmartphone, Plug, Zap } from 'lucide-react';

export function ServicesSection() {
  const services = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description:
        'I create responsive and interactive user interfaces with clean architecture, reusable components, and maintainable code using modern frontend technologies.',
    },
    {
      icon: MonitorSmartphone,
      title: 'UI Implementation',
      description:
        'I transform designs into functional, responsive interfaces with attention to detail, usability, and consistent user experiences.',
    },
    {
      icon: Plug,
      title: 'Backend Integration',
      description:
        'I connect frontend applications with backend services, including authentication, databases, storage, and security features using modern solutions like Supabase.',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description:
        'I improve application speed and user experience through techniques such as bundle optimization, lazy loading, caching strategies, and Core Web Vitals improvements.',
    },
  ];

  return (
    <section id="services" className="bg-[#111827] py-24 px-6">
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
              Services
            </h2>
            <div className="w-16 h-1 bg-[#ff6a3d]" />
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Specialized services tailored to bring your digital vision to life
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{
                  y: -10,
                  boxShadow: '0 20px 40px rgba(255, 106, 61, 0.3)',
                  borderColor: '#ff6a3d',
                }}
                className="bg-[#0b1220] p-8 rounded-xl border border-[#ff6a3d]/20 hover:border-[#ff6a3d] transition-all duration-300 group"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 rounded-lg bg-[#ff6a3d]/10 flex items-center justify-center mb-6 border border-[#ff6a3d]/30 group-hover:bg-[#ff6a3d]/20"
                >
                  <Icon className="w-8 h-8 text-[#ff6a3d]" />
                </motion.div>

                <h3 className="text-white text-2xl font-bold mb-4 group-hover:text-[#ff6a3d] transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
