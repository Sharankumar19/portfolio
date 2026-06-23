"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { SkillsOrbit } from "@/components/3d/skills-orbit";
import { skills } from "@/data";
import { cn } from "@/lib/utils";

const skillCategories = [
  { key: "frontend", label: "Frontend", color: "#00F5FF" },
  { key: "backend", label: "Backend", color: "#7B61FF" },
  { key: "database", label: "Database", color: "#6EE7B7" },
  { key: "devops", label: "DevOps", color: "#FF9900" },
  { key: "tools", label: "Tools", color: "#61DAFB" },
] as const;

export function Skills() {
  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a1a] pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient from-[#00F5FF]/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative container mx-auto max-w-7xl">
        <SectionTitle
          badge="Skills"
          title="Tech Stack"
          subtitle="Technologies I work with to build amazing applications"
        />

        {/* 3D Skills Orbit */}
        <div className="mt-16">
          <SkillsOrbit />
        </div>

        {/* Skills Grid by Category */}
        <div className="mt-24 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1 }}
              className="relative"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br opacity-20 blur-xl"
                style={{ background: `linear-gradient(135deg, ${category.color}, transparent)` }}
              />
              <div className="relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                <h3
                  className="text-xl font-bold mb-6"
                  style={{ color: category.color }}
                >
                  {category.label}
                </h3>
                <div className="space-y-4">
                  {skills
                    .filter((s) => s.category === category.key)
                    .map((skill, idx) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.05 }}
                        className="group"
                      >
                        <div className="flex justify-between mb-2">
                          <span className="text-white group-hover:text-[#00F5FF] transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-gray-400 text-sm">{skill.level}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: idx * 0.05, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg, ${skill.color}, ${category.color})`,
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Icons Grid */}
        <div className="mt-24">
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Technologies I Love
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, y: -5 }}
                transition={{ delay: i * 0.02 }}
                className="group relative"
              >
                <div
                  className="px-6 py-3 rounded-xl backdrop-blur-xl border transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${skill.color}10, transparent)`,
                    borderColor: `${skill.color}30`,
                  }}
                >
                  <span className="text-white group-hover:text-white transition-colors font-medium">
                    {skill.name}
                  </span>
                </div>
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity blur-lg -z-10"
                  style={{ background: skill.color }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
