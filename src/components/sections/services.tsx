"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { GlassCard } from "@/components/ui/glass-card";
import { services } from "@/data";
import { FiCode, FiShoppingCart, FiDatabase, FiZap, FiTrendingUp, FiCloud } from "react-icons/fi";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  code: FiCode,
  shopping: FiShoppingCart,
  api: FiDatabase,
  speed: FiZap,
  seo: FiTrendingUp,
  devops: FiCloud,
};

const glowColors: ("cyan" | "purple" | "green")[] = ["cyan", "purple", "green"];

export function Services() {
  return (
    <section id="services" className="relative py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a1a] pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00F5FF]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7B61FF]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto max-w-7xl">
        <SectionTitle
          badge="Services"
          title="What I Offer"
          subtitle="Professional services to help bring your ideas to life"
        />

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || FiCode;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-8 h-full group" glow={glowColors[i % 3]}>
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20 flex items-center justify-center mb-6"
                  >
                    <Icon className="w-8 h-8 text-[#00F5FF] group-hover:text-[#7B61FF] transition-colors duration-300" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#00F5FF] transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-gray-300 text-sm"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#00F5FF] to-[#7B61FF]" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Hover gradient border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10" />
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-flex flex-col items-center p-8 rounded-3xl bg-gradient-to-r from-[#00F5FF]/10 to-[#7B61FF]/10 border border-[#00F5FF]/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Have a project in mind?
            </h3>
            <p className="text-gray-400 mb-6 max-w-md">
              Let&apos;s discuss how I can help bring your ideas to life with modern web technologies.
            </p>
            <a
              href="#contact"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] text-black font-semibold hover:shadow-[0_0_30px_rgba(0,245,255,0.3)] transition-shadow duration-300"
            >
              Start a Conversation
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
