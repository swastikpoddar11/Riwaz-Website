import Link from 'next/link';
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-maroon text-cream pt-20 pb-10 border-t-4 border-gold">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-3xl font-playfair font-bold text-gold mb-4">Riwaz<br/>Exhibition</h2>
            <p className="text-cream/80 text-sm leading-relaxed mb-6 font-poppins">
              Celebrating Tradition, Lifestyle & Luxury in Dhanbad. Curating premium festive experiences and supporting emerging brands.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-maroon transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-maroon transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-playfair font-semibold text-gold mb-6 tracking-wide">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="#about" className="text-cream/80 hover:text-gold transition-colors text-sm">Our Story</Link></li>
              <li><Link href="#events" className="text-cream/80 hover:text-gold transition-colors text-sm">Previous Events</Link></li>
              <li><Link href="#events" className="text-cream/80 hover:text-gold transition-colors text-sm">Upcoming Exhibitions</Link></li>
              <li><Link href="#gallery" className="text-cream/80 hover:text-gold transition-colors text-sm">Gallery</Link></li>
              <li><Link href="#book" className="text-cream/80 hover:text-gold transition-colors text-sm">Book a Stall</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h3 className="text-lg font-playfair font-semibold text-gold mb-6 tracking-wide">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold mt-1 shrink-0" />
                <span className="text-cream/80 text-sm leading-relaxed">Dhanbad City<br/>Jharkhand, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold shrink-0" />
                <span className="text-cream/80 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold shrink-0" />
                <span className="text-cream/80 text-sm">hello@riwazexhibition.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-1">
            <h3 className="text-lg font-playfair font-semibold text-gold mb-6 tracking-wide">Newsletter</h3>
            <p className="text-cream/80 text-sm mb-4">Subscribe to receive updates on our upcoming events and stall bookings.</p>
            <form className="flex border-b border-gold/50 focus-within:border-gold transition-colors pb-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-transparent text-sm text-cream placeholder-cream/50 px-2 flex-grow outline-none font-poppins"
              />
              <button type="submit" className="text-gold hover:text-cream text-sm font-semibold uppercase tracking-wider transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/60 text-xs font-poppins">
            &copy; {new Date().getFullYear()} Riwaz Exhibition. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-cream/60">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
