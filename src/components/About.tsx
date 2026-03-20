"use client";

import { motion } from "framer-motion";

const founders = [
  { name: "Aarav Sharma", role: "Curator", img: "https://i.pravatar.cc/300?img=11" },
  { name: "Priya Singh", role: "Creative Director", img: "https://i.pravatar.cc/300?img=5" },
  { name: "Rohan Patel", role: "Operations Lead", img: "https://i.pravatar.cc/300?img=12" },
  { name: "Neha Verma", role: "Marketing Head", img: "https://i.pravatar.cc/300?img=9" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-cream relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">Our Story</h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-dark/70 font-poppins max-w-3xl mx-auto text-lg leading-relaxed">
            Four friends united by a single vision: to bring curated, premium festive experiences to Dhanbad. 
            Riwaz Exhibition was born out of a desire to support small brands, lifestyle entrepreneurs, 
            and to celebrate the rich tapestry of Rajasthani and Marwadi culture through high-end fashion and lifestyle events.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {founders.map((founder, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 pb-8 border border-gold/20 shadow-lg shadow-gold/5 rounded-t-full group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-full aspect-square rounded-full overflow-hidden mb-6 border-4 border-cream group-hover:border-gold/30 transition-colors">
                {/* Due to no real images, we use dummy data that looks decent when grayscaled */}
                <img 
                  src={founder.img} 
                  alt={founder.name} 
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
              </div>
              <h3 className="text-xl font-playfair font-bold text-dark text-center mb-1">{founder.name}</h3>
              <p className="text-maroon text-sm font-poppins font-medium text-center uppercase tracking-wide">{founder.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
