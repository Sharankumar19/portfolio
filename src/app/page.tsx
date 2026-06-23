"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Experience } from "@/components/sections/experience";
import { Testimonials } from "@/components/sections/testimonials";
import { Blog } from "@/components/sections/blog";
import { Contact } from "@/components/sections/contact";
import { ScrollProgress, ScrollToTop } from "@/components/ui/progress-bar";
import { CustomCursor, MouseFollower } from "@/components/animations/cursor";
import { LoadingScreen } from "@/components/animations/loading";
import { CommandPalette } from "@/components/layout/command-palette";
import { LenisProvider } from "@/components/layout/lenis-provider";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen />}
      </AnimatePresence> */}

      <CustomCursor />
      <MouseFollower />
      <ScrollProgress />
      <ScrollToTop />
      <CommandPalette />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: isLoading ? 0 : 0 }}
        className="relative"
      >
        <Navbar />
        <main className="relative">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Experience />
          <Testimonials />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}
