"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { GlassCard } from "@/components/ui/glass-card";
import { achievements, education } from "@/data";
import {
  FiAward,
  FiBriefcase,
  FiBook,
  FiTrendingUp,
  FiExternalLink,
} from "react-icons/fi";
import Image from "next/image";

export function About() {
  const timelineItems = [
    {
      year: "2022",
      title: "Started Full Stack Journey",
      description: "Began professional career as a Full Stack Developer",
    },
    {
      year: "2023",
      title: "Senior Developer Role",
      description: "Promoted to Senior Full Stack Developer at Promethean software soluations",
    },
    {
      year: "2024",
      title: "Tech Lead",
      description: "Leading development teams on enterprise projects",
    },
  ];

  return (
    <section id="about" className="relative py-32 px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#000011] via-[#0a0a1a] to-[#000011] pointer-events-none" />

      <div className="relative container mx-auto max-w-7xl">
        <SectionTitle
          badge="About Me"
          title="My Journey"
          subtitle="From passionate coder to professional developer building impactful solutions"
        />

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-12 mt-16">
          {/* Left - Image/Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Animated border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#00F5FF] via-[#7B61FF] to-[#6EE7B7] p-[3px]"
              >
                <div className="w-full h-full rounded-3xl bg-[#0a0a1a]" />
              </motion.div>
              {/* Profile image placeholder */}
              <div className="absolute inset-4 rounded-2xl overflow-hidden bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20 backdrop-blur-xl">
                <Image
                  src="https://res.cloudinary.com/dyhe8bh7q/image/upload/v1782222164/WhatsApp_Image_2026-06-23_at_19.12.17_ceva95.jpg"
                  alt="Sharan Kumar"
                  fill
                  className="object-cover"
                  priority
                />

                {/* Optional dark overlay */}
                <div className="absolute inset-0 bg-black/20" />
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-4 top-10 px-4 py-2 rounded-xl bg-[#00F5FF]/10 border border-[#00F5FF]/30 text-[#00F5FF] text-sm"
              >
                2+ Years Exp
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -left-4 bottom-20 px-4 py-2 rounded-xl bg-[#7B61FF]/10 border border-[#7B61FF]/30 text-[#7B61FF] text-sm"
              >
                30+ Projects
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                I&apos;m a passionate Full Stack Developer with over 2 years of
                professional experience in building modern web applications. I
                specialize in React, Next.js, NestJS, and TypeScript.
              </p>
              <p>
                My journey in tech started when I wrote my first line of code at
                16. Since then, I&apos;ve worked with startups and enterprises,
                delivering scalable solutions that handle millions of requests.
              </p>
              <p>
                When I&apos;m not coding, you can find me contributing to open
                source, writing technical blogs, or exploring new technologies.
              </p>
            </div>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: FiBriefcase, label: "Work", value: "2+ Years" },
                { icon: FiBook, label: "Education", value: "MCA" },
                { icon: FiAward, label: "Projects", value: "10+" },
                { icon: FiTrendingUp, label: "Focus", value: "Full Stack" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <item.icon className="w-5 h-5 text-[#00F5FF] mb-2" />
                  <div className="text-sm text-gray-400">{item.label}</div>
                  <div className="font-semibold text-white">{item.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="mt-24">
          <h3 className="text-2xl font-bold text-white mb-12 text-center">
            Career Timeline
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#00F5FF] via-[#7B61FF] to-[#6EE7B7]" />

            {timelineItems.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className={`relative flex items-center mb-12 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                <div
                  className={`w-1/2 ${i % 2 === 0 ? "pr-12 text-right" : "pl-12 text-left"}`}
                >
                  <GlassCard
                    className="p-6"
                    glow={i % 2 === 0 ? "cyan" : "purple"}
                  >
                    <span className="text-[#00F5FF] font-medium">
                      {item.year}
                    </span>
                    <h4 className="text-lg font-bold text-white mt-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 mt-2">{item.description}</p>
                  </GlassCard>
                </div>
                {/* Timeline dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] shadow-[0_0_20px_rgba(0,245,255,0.5)]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-24">
          <h3 className="text-2xl font-bold text-white mb-12 text-center">
            Achievements & Certifications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, i) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-6 h-full" glow="green">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#00F5FF]/20 to-[#7B61FF]/20 flex items-center justify-center">
                      <FiAward className="w-6 h-6 text-[#00F5FF]" />
                    </div>
                    {achievement.link && (
                      <a
                        href={achievement.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#00F5FF] transition-colors"
                      >
                        <FiExternalLink />
                      </a>
                    )}
                  </div>
                  <h4 className="font-bold text-white mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-gray-400">
                    {achievement.description}
                  </p>
                  <div className="mt-4 text-xs text-[#00F5FF]">
                    {achievement.date}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-24">
          <h3 className="text-2xl font-bold text-white mb-12 text-center">
            Education
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-8 h-full" glow="cyan">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20 flex items-center justify-center flex-shrink-0">
                      <FiBook className="w-8 h-8 text-[#00F5FF]" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">
                        {edu.institution}
                      </h4>
                      <p className="text-[#00F5FF] mt-1">
                        {edu.degree} in {edu.field}
                      </p>
                      <p className="text-gray-400 mt-2">
                        {edu.startDate} - {edu.endDate}
                      </p>
                      {edu.grade && (
                        <p className="text-sm text-gray-400 mt-2">
                          Grade: {edu.grade}
                        </p>
                      )}
                      {edu.achievements && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {edu.achievements.map((a, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 text-xs rounded-md bg-[#00F5FF]/10 text-[#00F5FF]"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
