"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient pt-20">
      {/* Decorative Watermark */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.03, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <span className="text-[40vw] font-playfair font-bold text-gold leading-none tracking-tighter mix-blend-multiply">
          R
        </span>
      </motion.div>

      {/* Floating Elements (Subtle decorations) */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 md:left-24 w-16 h-16 border border-gold/20 rounded-full"
      />
      <motion.div 
        animate={{ y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-10 md:right-32 w-24 h-24 border border-gold/20 rounded-full opacity-50"
      />

      <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-gold font-poppins tracking-[0.3em] text-sm md:text-base uppercase mb-6 font-medium">
            A Premium Festive Experience
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-dark mb-8 leading-tight">
            Riwaz <span className="text-maroon italic font-medium">Exhibition</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-lg md:text-xl text-dark/70 font-poppins max-w-2xl mx-auto mb-12 leading-relaxed">
            Celebrating Tradition, Lifestyle & Luxury in Dhanbad. Discover exclusive collections from the finest emerging brands.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link href="#events" className="group flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-dark text-dark font-medium hover:border-gold hover:text-gold transition-all w-full sm:w-auto">
            Explore Events
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="#book" className="px-8 py-4 bg-gold text-cream font-medium shadow-xl shadow-gold/20 hover:bg-maroon hover:shadow-maroon/20 hover:-translate-y-1 transition-all w-full sm:w-auto flex justify-center items-center">
            Book Your Stall
          </Link>
        </motion.div>
      </div>
      
      {/* Bottom subtle divider/gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent pointer-events-none"></div>
    </section>
  );
}
