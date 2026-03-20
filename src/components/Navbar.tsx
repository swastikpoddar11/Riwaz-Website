"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getCurrentUser } from "@/app/actions/authActions";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Check auth
    getCurrentUser().then(user => {
      setIsLoggedIn(!!user);
    });
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? "bg-cream/95 backdrop-blur-md shadow-sm border-b border-gold-soft/30 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="text-2xl font-playfair font-bold text-dark group-hover:text-gold transition-colors">
            Riwaz
          </div>
          <div className="text-sm font-poppins text-maroon/80 uppercase tracking-widest hidden md:block">
            Exhibition
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/#about" className="text-sm font-medium hover:text-gold transition-colors">About</Link>
          <Link href="/#events" className="text-sm font-medium hover:text-gold transition-colors">Events</Link>
          <Link href="/#gallery" className="text-sm font-medium hover:text-gold transition-colors">Gallery</Link>
          
          {isLoggedIn ? (
            <Link href="/dashboard" className="px-5 py-2 border border-gold text-gold hover:bg-gold hover:text-cream text-sm font-medium transition-all shadow-sm flex items-center gap-2">
              <User size={16} /> Dashboard
            </Link>
          ) : (
            <Link href="/auth" className="text-sm font-medium text-dark hover:text-gold transition-colors">Login</Link>
          )}

          <Link href="/#book" className="px-6 py-2 bg-gold hover:bg-maroon text-cream text-sm font-medium transition-colors hover:shadow-lg hover:shadow-gold/20 shadow-md">
            Book Stall
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-dark hover:text-gold transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-cream border-t border-gold-soft/30 shadow-lg md:hidden flex flex-col items-center py-6 gap-6 overflow-hidden"
          >
            <Link href="/#about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium hover:text-gold transition-colors">About</Link>
            <Link href="/#events" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium hover:text-gold transition-colors">Events</Link>
            <Link href="/#gallery" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium hover:text-gold transition-colors">Gallery</Link>
            
            {isLoggedIn ? (
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-gold hover:text-maroon transition-colors flex items-center gap-2">
                <User size={20} /> Dashboard
              </Link>
            ) : (
              <Link href="/auth" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-dark hover:text-gold transition-colors">Login</Link>
            )}

            <Link href="/#book" onClick={() => setMobileMenuOpen(false)} className="px-8 py-3 bg-gold text-cream font-medium shadow-md w-[80%] text-center">
              Book Stall
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
