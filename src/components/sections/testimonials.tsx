"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { testimonials } from "@/data";
import { FiStar } from "react-icons/fi";
import Image from "next/image";

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({
    container: containerRef,
  });

  // Duplicate testimonials for infinite scroll effect
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-[#000011] to-[#0a0a1a] pointer-events-none" />

      <div className="relative container mx-auto max-w-7xl">
        <SectionTitle
          badge="Testimonials"
          title="Client Reviews"
          subtitle="What people say about working with me"
        />

        {/* Testimonials Carousel */}
        <div className="mt-16 relative">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a1a] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a1a] to-transparent z-10 pointer-events-none" />

          {/* Scrollable container */}
          <div
            ref={containerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-8"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {duplicatedTestimonials.map((testimonial, i) => (
              <motion.div
                key={`${testimonial.id}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex-shrink-0 w-[350px] md:w-[400px] snap-center"
                style={{ scrollSnapAlign: "center" }}
              >
                <div className="h-full p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
                  {/* Quote */}
                  <div className="mb-6">
                    <svg
                      className="w-8 h-8 text-[#00F5FF] opacity-50"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  {/* Content */}
                  <p className="text-gray-300 leading-relaxed mb-8">
                    {testimonial.content}
                  </p>

                  {/* Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, idx) => (
                      <FiStar
                        key={idx}
                        className={`w-4 h-4 ${
                          idx < testimonial.rating
                            ? "text-[#00F5FF] fill-[#00F5FF]"
                            : "text-gray-600"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20 flex items-center justify-center">
                      <span className="text-lg font-bold text-[#00F5FF]">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">
                        {testimonial.position} at {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: "4.9", label: "Average Rating" },
            { value: "15+", label: "Happy Clients" },
            { value: "100%", label: "Satisfaction" },
            { value: "5", label: "Star Reviews" },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
