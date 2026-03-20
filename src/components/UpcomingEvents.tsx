"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, Clock } from "lucide-react";

export default function UpcomingEvents() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-maroon/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 md:p-12 border border-gold/20 shadow-2xl shadow-maroon/5 rounded-2xl relative overflow-hidden group hover:border-gold/40 transition-colors duration-500"
        >
          {/* subtle pattern overlay */}
          <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#2B2B2B_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
          
          <div className="absolute top-6 right-6 md:top-10 md:right-10 bg-gold text-cream px-4 py-1 text-xs font-bold uppercase tracking-widest flex items-center gap-2 rounded-full shadow-md shadow-gold/20 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-cream"></span>
            Upcoming
          </div>

          <div className="flex flex-col md:flex-row gap-10 items-center relative z-10">
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-80 overflow-hidden rounded-xl">
              <img 
                src="https://images.unsplash.com/photo-1544457070-4cd773b4d71e?q=80&w=800&auto=format&fit=crop" 
                alt="Riwaz Diwali Edit" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <h2 className="text-3xl md:text-5xl font-playfair font-bold text-dark mb-4 group-hover:text-gold transition-colors duration-500">Riwaz Diwali Edit</h2>
              <p className="text-dark/70 font-poppins mb-8 leading-relaxed">
                Step into the festive season with our biggest exhibition yet. Featuring over 100+ premium designers, 
                jewelers, and lifestyle brands from across the country.
              </p>
              
              <div className="flex flex-col gap-4 mb-10">
                <div className="flex items-center gap-3 text-sm font-poppins font-medium text-dark/80">
                  <Calendar size={18} className="text-maroon" />
                  <span>15th - 17th October 2026</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-poppins font-medium text-dark/80">
                  <Clock size={18} className="text-maroon" />
                  <span>11:00 AM - 9:00 PM</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-poppins font-medium text-dark/80">
                  <MapPin size={18} className="text-maroon" />
                  <span>Wedlock Greens, Dhanbad</span>
                </div>
              </div>

              <Link href="#book" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-maroon text-cream font-medium hover:bg-gold transition-colors w-full sm:w-max shadow-lg shadow-maroon/20">
                Book Your Stall
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
