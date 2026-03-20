"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, LogOut, Map, CheckCircle2, Clock, XCircle } from "lucide-react";
import Link from "next/link";
import { getStalls, getMyBookings } from "@/app/actions/bookingActions";
import { getCurrentUser, logout } from "@/app/actions/authActions";
import { useRouter } from "next/navigation";

type Booking = {
  id: string;
  stallId: string;
  brandName: string;
  status: "pending" | "approved" | "rejected";
  date: string;
};

type Stall = { id: string; size: string; price: string; status: "available" | "booked" | "onHold" };

export default function UserDashboard() {
  const [user, setUser] = useState<{ phone: string } | null>(null);
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [stalls, setStalls] = useState<Stall[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
    
    Promise.all([getCurrentUser(), getStalls(), getMyBookings()]).then(
      ([currentUser, stallsRes, bookingsRes]) => {
        if (!currentUser) {
          router.push("/auth");
          return;
        }
        setUser(currentUser);
        if (stallsRes.data) setStalls(stallsRes.data);
        if (bookingsRes.data) setMyBookings(bookingsRes.data);
      }
    );
  }, [router]);

  const handleLogout = async () => {
    await logout();
    router.push("/auth");
  };

  if (!isMounted || !user) return null;

  return (
    <div className="min-h-screen bg-hero-gradient font-poppins pt-24 pb-16">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-maroon flex items-center justify-center text-cream shadow-inner border-2 border-gold/30">
              <User size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-playfair font-bold text-dark">My Dashboard</h1>
              <p className="text-dark/60 text-sm">Welcome, {user.phone}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="/#book" className="px-6 py-2 bg-gold text-cream hover:bg-maroon transition-colors rounded shadow-sm text-sm font-medium">
              Book Another Stall
            </Link>
            <button onClick={handleLogout} className="px-4 py-2 bg-white border border-red-200 text-red-600 hover:bg-red-50 transition-colors rounded shadow-sm text-sm font-medium flex items-center gap-2">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Visual Layout */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 border border-gold/20 shadow-xl">
              <h2 className="text-2xl font-playfair font-semibold text-dark mb-6 flex items-center gap-2 border-b border-gold/10 pb-4">
                <Map size={24} className="text-gold" />
                Exhibition Layout
              </h2>
              
              <p className="text-sm text-dark/60 mb-8 max-w-lg">
                This is the complete stall layout. Your selected stalls are highlighted based on their current approval status. Other stalls are shown in their default layout state.
              </p>

              <div className="bg-cream/30 p-8 rounded-xl border border-gold/10 mb-8 relative">
                <div className="w-full h-12 bg-dark/5 rounded-t-xl border-b border-dark/10 flex items-center justify-center text-dark/40 font-bold tracking-widest uppercase mb-8">
                  Entry / Stage Area
                </div>
                
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                  {stalls.map(stall => {
                    // Check if this stall belongs to the current user
                    const userBooking = myBookings.find(b => b.stallId === stall.id);
                    
                    let bgColor = "bg-white border-gold/20 text-dark/60";
                    let innerContent = null;
                    
                    if (userBooking) {
                      if (userBooking.status === "pending") {
                        bgColor = "bg-amber-50 border-amber-400 border-2 shadow-lg shadow-amber-500/20";
                        innerContent = <Clock size={16} className="absolute top-2 right-2 text-amber-500" />;
                      } else if (userBooking.status === "approved") {
                        bgColor = "bg-green-50 border-green-500 border-2 shadow-lg shadow-green-500/20";
                        innerContent = <CheckCircle2 size={16} className="absolute top-2 right-2 text-green-600" />;
                      } else if (userBooking.status === "rejected") {
                        bgColor = "bg-red-50 border-red-500 border-2 shadow-lg shadow-red-500/20 opacity-80";
                        innerContent = <XCircle size={16} className="absolute top-2 right-2 text-red-500" />;
                      }
                    }

                    return (
                      <div
                        key={stall.id}
                        className={`
                          relative aspect-square flex flex-col items-center justify-center rounded transition-all border
                          ${bgColor}
                          ${!userBooking ? 'opacity-80' : 'scale-105 z-10'}
                        `}
                      >
                        {innerContent}
                        <span className={`font-playfair font-bold text-lg md:text-xl ${userBooking ? 'text-dark' : ''}`}>{stall.id}</span>
                        {userBooking && <span className="text-[10px] font-poppins uppercase tracking-wider font-bold mt-1 text-dark/80">
                          {userBooking.status === 'approved' ? 'Booked' : userBooking.status === 'pending' ? 'On Hold' : 'Rejected'}
                        </span>}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm font-poppins text-dark/80 bg-cream/50 p-4 rounded-lg">
                <span className="font-semibold mr-2">Legend:</span>
                <div className="flex items-center gap-2"><div className="w-4 h-4 rounded border-2 border-amber-400 bg-amber-50"></div> Pending Approval</div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 rounded border-2 border-green-500 bg-green-50"></div> Confirmed Booked</div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 rounded border-2 border-red-500 bg-red-50"></div> Rejected</div>
              </div>

            </div>
          </div>

          {/* List Profile info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl p-6 border border-gold/20 shadow-lg">
              <h3 className="text-xl font-playfair font-semibold text-dark mb-6 border-b border-gold/10 pb-4">My Bookings</h3>
              
              {myBookings.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-dark/50 italic mb-4">You have no active bookings.</p>
                  <Link href="/#book" className="text-gold underline text-sm font-medium hover:text-maroon">Book one now</Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {myBookings.map((b) => (
                    <motion.div 
                      key={b.id} 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-4 rounded-xl border ${
                        b.status === 'pending' ? 'bg-amber-50/50 border-amber-200' :
                        b.status === 'approved' ? 'bg-green-50/50 border-green-200' :
                        'bg-red-50/50 border-red-200'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-playfair font-bold text-lg text-dark">Stall {b.stallId}</span>
                        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full ${
                          b.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                          b.status === 'approved' ? 'bg-green-100 text-green-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {b.status}
                        </span>
                      </div>
                      <p className="text-sm text-dark/70 font-medium">{b.brandName}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
