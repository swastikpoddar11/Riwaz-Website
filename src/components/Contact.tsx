"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-hero-gradient relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 bg-white p-8 md:p-12 lg:p-16 rounded-3xl shadow-2xl border border-gold/20">
          
          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12 flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-5xl font-playfair font-bold text-dark mb-4">Get in Touch</h2>
            <div className="w-16 h-1 bg-gold mb-8"></div>
            <p className="text-dark/70 font-poppins text-lg leading-relaxed mb-12">
              Whether you want to showcase your brand, sponsor an event, or just say hello, we&apos;d love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold shrink-0 border border-gold/30">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-dark text-xl mb-1">Visit Us</h4>
                  <p className="font-poppins text-dark/60 text-sm leading-relaxed">Dhanbad City<br/>Jharkhand, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold shrink-0 border border-gold/30">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-dark text-xl mb-1">Call Us</h4>
                  <p className="font-poppins text-dark/60 text-sm leading-relaxed">+91 98765 43210<br/>+91 91234 56789</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold shrink-0 border border-gold/30">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-dark text-xl mb-1">Email Us</h4>
                  <p className="font-poppins text-dark/60 text-sm leading-relaxed">hello@riwazexhibition.com<br/>bookings@riwazexhibition.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <form className="bg-cream/30 p-8 rounded-2xl border border-gold/10 h-full flex flex-col justify-center space-y-6" onSubmit={(e) => e.preventDefault()}>
              <h3 className="font-playfair font-bold text-2xl text-dark mb-2">Send a Message</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-poppins font-medium text-dark/60 uppercase tracking-wider">Full Name</label>
                  <input type="text" className="w-full bg-white border border-dark/10 px-4 py-3 rounded focus:outline-none focus:border-gold transition-colors font-poppins text-sm" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-poppins font-medium text-dark/60 uppercase tracking-wider">Email Address</label>
                  <input type="email" className="w-full bg-white border border-dark/10 px-4 py-3 rounded focus:outline-none focus:border-gold transition-colors font-poppins text-sm" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-poppins font-medium text-dark/60 uppercase tracking-wider">Subject</label>
                <input type="text" className="w-full bg-white border border-dark/10 px-4 py-3 rounded focus:outline-none focus:border-gold transition-colors font-poppins text-sm" placeholder="How can we help?" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-poppins font-medium text-dark/60 uppercase tracking-wider">Message</label>
                <textarea rows={4} className="w-full bg-white border border-dark/10 px-4 py-3 rounded focus:outline-none focus:border-gold transition-colors font-poppins text-sm resize-none" placeholder="Your message..."></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-dark text-cream font-medium font-poppins hover:bg-gold transition-colors shadow-lg hover:shadow-gold/20"
              >
                Send Message
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
