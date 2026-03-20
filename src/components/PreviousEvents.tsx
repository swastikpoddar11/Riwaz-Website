"use client";

import { motion } from "framer-motion";

const events = [
  { name: "Riwaz Spring Edit", location: "Dhanbad Club", date: "March 2025", img: "https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=800&auto=format&fit=crop" },
  { name: "Festive Grandeur", location: "Ozone Galleria", date: "October 2024", img: "https://images.unsplash.com/photo-1583391733958-690226c63a75?q=80&w=800&auto=format&fit=crop" },
  { name: "The Wedding Tales", location: "Wedlock Greens", date: "January 2024", img: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=800&auto=format&fit=crop" },
];

export default function PreviousEvents() {
  return (
    <section id="events" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">Previous Editions</h2>
            <div className="w-24 h-1 bg-gold"></div>
          </div>
          <p className="text-dark/70 font-poppins max-w-md text-base leading-relaxed">
            A glimpse into our past exhibitions where tradition met modern luxury in the heart of Dhanbad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/5] rounded-t-full border border-gold/10 group-hover:border-gold/50 transition-colors duration-500 mb-6">
                <div className="absolute inset-0 bg-maroon/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img 
                  src={event.img} 
                  alt={event.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-dark mb-2 group-hover:text-gold transition-colors">{event.name}</h3>
              <div className="flex items-center gap-2 text-sm font-poppins text-maroon font-medium uppercase tracking-wide">
                <span>{event.location}</span>
                <span className="w-1 h-1 rounded-full bg-gold"></span>
                <span>{event.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
