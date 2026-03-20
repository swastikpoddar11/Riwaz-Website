"use client";

import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1579017308347-e53e0d2fc5e9?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1599643478524-fb524b06548a?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1620248430689-53e1b000572e?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-playfair font-bold text-dark mb-4">The Riwaz Experience</h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-dark/70 font-poppins max-w-2xl mx-auto text-lg leading-relaxed">
            A visual documentation of heritage, luxury, and the vibrant festive spirit.
          </p>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group overflow-hidden break-inside-avoid rounded-2xl shadow-xl shadow-dark/5"
            >
              <div className="absolute inset-0 bg-maroon/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
              <img 
                src={src} 
                alt={`Riwaz Gallery ${index + 1}`} 
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 text-cream font-playfair font-bold text-3xl italic">
                R
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
