"use client";

import { useState, forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { GlassCard } from "@/components/ui/glass-card";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data";
import { FiGithub, FiExternalLink, FiX, FiArrowRight, FiPlay } from "react-icons/fi";

const categories = [
  { key: "all", label: "All Projects" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "fullstack", label: "Full Stack" },
];

export function Projects() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-[#000011] to-[#0a0a1a] pointer-events-none" />

      <div className="relative container mx-auto max-w-7xl">
        <SectionTitle
          badge="Portfolio"
          title="Featured Projects"
          subtitle="A showcase of my best work and technical expertise"
        />

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mt-12 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                filter === cat.key
                  ? "bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] text-black"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <GlassCard
                  className="group cursor-pointer overflow-hidden"
                  glow={project.category === "fullstack" ? "cyan" : project.category === "frontend" ? "purple" : "green"}
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Project Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-4xl font-bold bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] bg-clip-text text-transparent">
                        {project.title.charAt(0)}
                      </div>
                    </div>
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-[#00F5FF] hover:text-black transition-colors"
                      >
                        <FiPlay className="w-5 h-5 ml-1" />
                      </motion.button>
                    </div>
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge variant="gradient" size="sm">
                        {project.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-[#00F5FF] transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-sm text-gray-400">{project.year}</span>
                    </div>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded-md bg-white/5 text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="px-2 py-1 text-xs rounded-md bg-white/5 text-gray-400">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="px-6 pb-6">
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="flex gap-3">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                        >
                          <FiGithub />
                        </a>
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#00F5FF] hover:bg-[#00F5FF]/10 transition-colors"
                        >
                          <FiExternalLink />
                        </a>
                      </div>
                      <motion.div
                        initial={{ x: -10, opacity: 0 }}
                        whileHover={{ x: 0, opacity: 1 }}
                        className="flex items-center gap-2 text-[#00F5FF] text-sm"
                      >
                        View Details
                        <FiArrowRight />
                      </motion.div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <Modal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)}>
          {selectedProject && (
            <div className="space-y-8">
              {/* Header */}
              <div>
                <Badge variant="gradient" className="mb-4">
                  {selectedProject.category}
                </Badge>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {selectedProject.title}
                </h2>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span>{selectedProject.year}</span>
                  <span>•</span>
                  <span>View Project</span>
                </div>
              </div>

              {/* Preview Image */}
              <div className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20 flex items-center justify-center">
                <div className="text-6xl font-bold bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] bg-clip-text text-transparent">
                  {selectedProject.title}
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">About this project</h3>
                <p className="text-gray-300 leading-relaxed">
                  {selectedProject.longDescription}
                </p>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Key Features</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {selectedProject.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 p-3 rounded-lg bg-white/5 text-gray-300"
                    >
                      <div className="w-2 h-2 rounded-full bg-[#00F5FF]" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <Badge key={tech} variant="outline" size="md">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
                <Button variant="primary">
                  <FiExternalLink className="mr-2" />
                  Live Demo
                </Button>
                <Button variant="secondary">
                  <FiGithub className="mr-2" />
                  View Code
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}
