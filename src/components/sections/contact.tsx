"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FiMail, FiMapPin, FiPhone, FiSend, FiCheck, FiAlertCircle } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Globe } from "@/components/3d/globe";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      // Simulate email sending
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Form data:", data);
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      setIsError(true);
      setTimeout(() => setIsError(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { name: "GitHub", icon: FaGithub, url: "https://github.com/Sharankumar19", color: "#fff" },
    { name: "LinkedIn", icon: FaLinkedin, url: "www.linkedin.com/in/sharan-kumar-3295b9211", color: "#0A66C2" },
    { name: "Twitter", icon: FaTwitter, url: "https://twitter.com/sharan", color: "#1DA1F2" },
    { name: "Instagram", icon: FaInstagram, url: "https://instagram.com/devbysharan", color: "#E4405F" },
    { name: "WhatsApp", icon: FaWhatsapp, url: "https://wa.me/8807172561", color: "#25D366" },
  ];

  const contactInfo = [
    { icon: FiMail, label: "Email", value: "sharankarunakaran19@gmail.com", href: "mailto:sharankarunakaran19@gmail.com" },
    { icon: FiPhone, label: "Phone", value: "+91 8807172561", href: "tel:+918807172561" },
    { icon: FiMapPin, label: "Location", value: "Pondycherry, India", href: "#map" },
  ];

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-[#000011] to-[#0a0a1a] pointer-events-none" />

      <div className="relative container mx-auto max-w-7xl">
        <SectionTitle
          badge="Contact"
          title="Get In Touch"
          subtitle="Let's discuss your project and create something amazing together"
        />

        <div className="grid lg:grid-cols-2 gap-12 mt-16">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00F5FF]/50 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00F5FF]/20 to-[#7B61FF]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <info.icon className="w-6 h-6 text-[#00F5FF]" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">{info.label}</div>
                    <div className="text-white font-semibold">{info.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Connect with me</h3>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#00F5FF] hover:bg-[#00F5FF]/10 transition-all duration-300"
                    title={link.name}
                  >
                    <link.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Globe */}
            <div className="hidden lg:block">
              <Globe />
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-8" glow="cyan">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    {...register("name")}
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF] transition-colors"
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                      <FiAlertCircle /> {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF] transition-colors"
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                      <FiAlertCircle /> {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    {...register("subject")}
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF] transition-colors"
                    placeholder="Project Inquiry"
                  />
                  {errors.subject && (
                    <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                      <FiAlertCircle /> {errors.subject.message}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    {...register("message")}
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-[#00F5FF] focus:outline-none focus:ring-1 focus:ring-[#00F5FF] transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && (
                    <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                      <FiAlertCircle /> {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                      />
                      Sending...
                    </span>
                  ) : isSuccess ? (
                    <span className="flex items-center gap-2">
                      <FiCheck /> Message Sent!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <FiSend /> Send Message
                    </span>
                  )}
                </Button>

                {isError && (
                  <p className="text-center text-sm text-red-400 flex items-center justify-center gap-2">
                    <FiAlertCircle /> Something went wrong. Please try again.
                  </p>
                )}
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
