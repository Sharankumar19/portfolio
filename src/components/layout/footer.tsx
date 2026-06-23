"use client";

import { motion } from "framer-motion";
import { navItems, socialLinks } from "@/data";
import { FiArrowUp, FiHeart, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaWhatsapp } from "react-icons/fa";

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Twitter: FaTwitter,
  Instagram: FaInstagram,
  WhatsApp: FaWhatsapp,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050510] overflow-hidden">
      {/* Animated Wave */}
      <div className="absolute top-0 left-0 right-0 h-24 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
        >
          <motion.path
            initial={{ d: "M0,0V46.29c47.79,22.2,90.11,39.18,144,44.36,109.16,10.54,174.84-28.58,294-31,118.35-2.28,187.36,33.47,309,24.74,119.49-8.55,184.51-49.87,294-42.21,55.59,4,101.76,18.15,144,36.31V0H0Z" }}
            animate={{
              d: [
                "M0,0V46.29c47.79,22.2,90.11,39.18,144,44.36,109.16,10.54,174.84-28.58,294-31,118.35-2.28,187.36,33.47,309,24.74,119.49-8.55,184.51-49.87,294-42.21,55.59,4,101.76,18.15,144,36.31V0H0Z",
                "M0,0V38.29c47.79,28.2,90.11,39.18,144,44.36,109.16,6.54,174.84-18.58,294-31,118.35-12.28,187.36,43.47,309,34.74,119.49-8.55,184.51-29.87,294-32.21,55.59-2,101.76,8.15,144,26.31V0H0Z",
                "M0,0V46.29c47.79,22.2,90.11,39.18,144,44.36,109.16,10.54,174.84-28.58,294-31,118.35-2.28,187.36,33.47,309,24.74,119.49-8.55,184.51-49.87,294-42.21,55.59,4,101.76,18.15,144,36.31V0H0Z",
              ],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="fill-[#0a0a1a]"
          />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 pt-32 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.a
              href="#home"
              className="inline-block text-3xl font-bold bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] bg-clip-text text-transparent mb-6"
            >
              Sharan Kumar
            </motion.a>
            <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
              Full Stack Developer passionate about building modern, scalable web applications
              that deliver exceptional user experiences.
            </p>
            {/* Newsletter */}
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-[#00F5FF] focus:outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] text-black font-semibold flex items-center gap-2"
              >
                <FiMail className="w-4 h-4" />
                Subscribe
              </motion.button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {navItems.slice(0, 5).map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-[#00F5FF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">More</h3>
            <ul className="space-y-3">
              {navItems.slice(5).map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-[#00F5FF] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-gray-500 text-sm flex items-center gap-1">
            Made with <FiHeart className="text-[#00F5FF] w-4 h-4" /> by Sharan Kumar
            <span className="ml-2 border-l border-gray-700 pl-2 pl-4 ml-4">
              {currentYear}
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = socialIcons[link.name];
              if (!Icon) return null;
              return (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#00F5FF] hover:bg-[#00F5FF]/10 transition-colors"
                  title={link.name}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              );
            })}
          </div>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#00F5FF] to-[#7B61FF] flex items-center justify-center text-black"
          >
            <FiArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Gradient glow at bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-32 bg-gradient-to-t from-[#00F5FF]/10 via-[#7B61FF]/5 to-transparent blur-3xl pointer-events-none" />
    </footer>
  );
}
