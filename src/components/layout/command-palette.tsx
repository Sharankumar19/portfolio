"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiCommand, FiX } from "react-icons/fi";
import { navItems } from "@/data";

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredItems = navItems.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => {
    setIsOpen(false);
    setSearch("");
    setSelectedIndex(0);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Open with Cmd/Ctrl + K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          closeModal();
        } else {
          openModal();
        }
      }

      // Close with Escape
      if (e.key === "Escape") {
        closeModal();
      }

      // Navigate with arrows
      if (isOpen) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < filteredItems.length - 1 ? prev + 1 : 0
          );
        }
        if (e.key === "ArrowUp") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev > 0 ? prev - 1 : filteredItems.length - 1
          );
        }
        if (e.key === "Enter") {
          e.preventDefault();
          const item = filteredItems[selectedIndex];
          if (item) {
            const element = document.getElementById(item.href.replace("#", ""));
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
              closeModal();
            }
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, closeModal, openModal]);

  const handleItemClick = (href: string) => {
    const element = document.getElementById(href.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      closeModal();
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={openModal}
        className="fixed bottom-8 left-8 z-50 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-2 text-sm"
      >
        <FiSearch className="w-4 h-4" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden md:flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 text-xs">
          <FiCommand className="w-3 h-3" /> K
        </kbd>
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed left-1/2 top-[20%] -translate-x-1/2 z-[101] w-full max-w-xl"
            >
              <div className="mx-4 rounded-2xl bg-[#0a0a1a] border border-white/10 shadow-2xl overflow-hidden">
                {/* Search Input */}
                <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10">
                  <FiSearch className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setSelectedIndex(0);
                    }}
                    placeholder="Search navigation..."
                    className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none"
                    autoFocus
                  />
                  <button
                    onClick={closeModal}
                    className="p-1 rounded hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>

                {/* Results */}
                <div className="max-h-80 overflow-auto p-2">
                  {filteredItems.length > 0 ? (
                    filteredItems.map((item, i) => (
                      <motion.button
                        key={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        onClick={() => handleItemClick(item.href)}
                        onMouseEnter={() => setSelectedIndex(i)}
                        className={`w-full px-4 py-3 rounded-xl text-left transition-colors ${
                          i === selectedIndex
                            ? "bg-[#00F5FF]/10 text-[#00F5FF]"
                            : "text-gray-300 hover:bg-white/5"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{item.label}</span>
                          {i === selectedIndex && (
                            <kbd className="px-2 py-0.5 rounded bg-white/10 text-xs">
                              Enter
                            </kbd>
                          )}
                        </div>
                      </motion.button>
                    ))
                  ) : (
                    <div className="px-4 py-8 text-center text-gray-500">
                      No results found
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="px-4 py-3 border-t border-white/10 flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-white/10">&#8593;</kbd>
                    <kbd className="px-1.5 py-0.5 rounded bg-white/10">&#8595;</kbd>
                    <span className="ml-1">Navigate</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-white/10">Enter</kbd>
                    <span className="ml-1">Select</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-white/10">Esc</kbd>
                    <span className="ml-1">Close</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
