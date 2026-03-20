"use client";

import { useState, useEffect } from "react";
import { Check, X, Shield, Clock, Map, Edit2, Save } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getStalls, getAllBookings, updateBookingStatus, updateStallStatus } from "@/app/actions/bookingActions";
import { getCurrentUser, adminLogin } from "@/app/actions/authActions";

type Booking = {
  id: string;
  stallId: string;
  brandName: string;
  ownerName: string;
  phone: string;
  email: string;
  date: string;
  status: "pending" | "approved" | "rejected";
};

type Stall = { id: string; size: string; price: string; status: "available" | "booked" | "onHold" };

export default function AdminPanel() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [stalls, setStalls] = useState<Stall[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [editingStall, setEditingStall] = useState<Stall | null>(null);
  
  // Admin Login State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminName, setAdminName] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const loadData = async () => {
    const stallsRes = await getStalls();
    if (stallsRes.data) setStalls(stallsRes.data);
    const bookingsRes = await getAllBookings();
    if (bookingsRes.data) setBookings(bookingsRes.data);
  };

  useEffect(() => {
    setIsMounted(true);
    getCurrentUser().then(user => {
      if (user && user.role === "admin") {
        setIsAdminAuthenticated(true);
        loadData();
      }
    });
  }, []);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);

    const res = await adminLogin(adminName, adminPassword);
    setLoginLoading(false);

    if (res.error) {
      setLoginError(res.error);
    } else {
      setIsAdminAuthenticated(true);
      loadData();
    }
  };

  const handleApprove = async (id: string, stallId: string) => {
    const b = bookings.find(x => x.id === id);
    if (!b) return;
    const res = await updateBookingStatus(id, stallId, stallId, "approved", b);
    if (res.error) alert("Error: " + res.error);
    await loadData();
  };

  const handleReject = async (id: string, stallId: string) => {
    const b = bookings.find(x => x.id === id);
    if (!b) return;
    const res = await updateBookingStatus(id, stallId, stallId, "rejected", b);
    if (res.error) alert("Error: " + res.error);
    await loadData();
  };

  const handleSaveStall = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStall) return;
    const res = await updateStallStatus(editingStall.id, editingStall.status);
    if (res.error) alert("Error: " + res.error);
    setEditingStall(null);
    await loadData();
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBooking) return;

    const originalBooking = bookings.find(b => b.id === editingBooking.id);
    if (!originalBooking) return;

    const res = await updateBookingStatus(
      editingBooking.id, 
      editingBooking.stallId, 
      originalBooking.stallId, 
      editingBooking.status, 
      editingBooking
    );
    
    if (res.error) alert("Error: " + res.error);
    setEditingBooking(null);
    await loadData();
  };

  if (!isMounted) return null;

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-hero-gradient font-poppins pt-24 pb-16 relative flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gold/20 w-full max-w-md">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-maroon flex items-center justify-center text-cream shadow-inner border-2 border-gold/30">
              <Shield size={32} />
            </div>
          </div>
          <h1 className="text-3xl font-playfair font-bold text-dark text-center mb-2">Admin Portal</h1>
          <p className="text-dark/60 text-sm text-center mb-8">Enter your credentials to manage bookings.</p>
          
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-dark/70 mb-1 block">Username</label>
              <input 
                type="text" 
                value={adminName} 
                onChange={e => setAdminName(e.target.value)} 
                className="w-full px-4 py-3 bg-cream/30 border border-gold/30 rounded focus:border-gold outline-none text-sm" 
                placeholder="admin"
                required 
              />
            </div>
            <div>
              <label className="text-xs font-medium text-dark/70 mb-1 block">Password</label>
              <input 
                type="password" 
                value={adminPassword} 
                onChange={e => setAdminPassword(e.target.value)} 
                className="w-full px-4 py-3 bg-cream/30 border border-gold/30 rounded focus:border-gold outline-none text-sm" 
                placeholder="••••••••"
                required 
              />
            </div>
            {loginError && <p className="text-red-500 text-xs text-center">{loginError}</p>}
            <button 
              type="submit" 
              disabled={loginLoading}
              className="w-full py-3 bg-gold hover:bg-maroon text-cream rounded font-medium text-sm shadow-md transition-colors flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
            >
              {loginLoading ? "Authenticating..." : "Access Control Panel"}
            </button>
          </form>
          <div className="mt-6 text-center">
             <Link href="/" className="text-sm text-dark/50 hover:text-gold transition-colors">← Return to Website</Link>
          </div>
        </div>
      </div>
    );
  }

  const pendingBookings = bookings.filter(b => b.status === "pending");
  const pastBookings = bookings.filter(b => b.status !== "pending").sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="min-h-screen bg-hero-gradient font-poppins pt-24 pb-16 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-maroon flex items-center justify-center text-cream">
              <Shield size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-playfair font-bold text-dark">Admin Dashboard</h1>
              <p className="text-dark/60 text-sm">Manage & Modify Stall Approvals</p>
            </div>
          </div>
          <Link href="/" className="px-6 py-2 bg-white border border-gold/30 text-dark hover:bg-gold/10 transition-colors rounded shadow-sm text-sm font-medium">
            ← Back to Site
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-xl font-playfair font-semibold text-dark flex items-center gap-2 border-b border-gold/20 pb-4">
              <Clock size={20} className="text-amber-500" />
              Pending Approvals ({pendingBookings.length})
            </h2>

            {pendingBookings.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-gold/20 text-center shadow-lg">
                <p className="text-dark/50 italic">No pending requests at the moment.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingBookings.map((b) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={b.id} 
                    className="bg-white p-6 rounded-2xl border-l-4 border-amber-500 shadow-lg flex flex-col sm:flex-row justify-between gap-6 relative group"
                  >
                    <button 
                      onClick={() => setEditingBooking(b)}
                      className="absolute top-4 right-4 text-dark/40 hover:text-gold transition-colors"
                      title="Edit Booking"
                    >
                      <Edit2 size={18} />
                    </button>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">On Hold</span>
                        <span className="text-sm text-dark/40">{new Date(b.date).toLocaleString()}</span>
                      </div>
                      <h3 className="text-xl font-playfair font-bold text-dark pr-8">{b.brandName} <span className="text-lg font-normal text-dark/50">({b.ownerName})</span></h3>
                      <div className="text-sm text-dark/70 mt-2 space-y-1">
                        <p><strong>Stall:</strong> <span className="text-gold font-bold">{b.stallId}</span></p>
                        <p><strong>Contact:</strong> {b.phone} | {b.email}</p>
                      </div>
                    </div>
                    <div className="flex sm:flex-col gap-3 justify-end shrink-0 mt-4 sm:mt-0">
                      <button 
                        onClick={() => handleApprove(b.id, b.stallId)}
                        className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded font-medium flex items-center justify-center gap-2 transition-colors flex-1 sm:flex-none"
                      >
                        <Check size={16} /> Approve
                      </button>
                      <button 
                        onClick={() => handleReject(b.id, b.stallId)}
                        className="px-6 py-2 bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded font-medium flex items-center justify-center gap-2 transition-colors flex-1 sm:flex-none"
                      >
                        <X size={16} /> Reject
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            <h2 className="text-xl font-playfair font-semibold text-dark flex items-center gap-2 border-b border-gold/20 pb-4 pt-8">
              All Past Bookings
            </h2>
            <div className="space-y-4">
               {pastBookings.length === 0 ? (
                <p className="text-dark/50 italic text-sm py-4">No past bookings.</p>
               ) : (
                pastBookings.map((b) => (
                  <div key={b.id} className="bg-white p-5 rounded-xl border border-gold/20 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative group">
                    <button 
                      onClick={() => setEditingBooking(b)}
                      className="absolute top-4 right-4 text-dark/30 hover:text-gold transition-colors opacity-0 group-hover:opacity-100"
                      title="Edit Booking"
                    >
                      <Edit2 size={16} />
                    </button>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${b.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {b.status}
                        </span>
                        <span className="text-[11px] text-dark/40">{new Date(b.date).toLocaleString()}</span>
                      </div>
                      <h4 className="font-medium text-dark">{b.brandName} <span className="text-dark/50 text-sm">({b.ownerName})</span></h4>
                      <p className="text-xs text-dark/70 mt-1">Stall: <span className="font-bold">{b.stallId}</span> | {b.phone}</p>
                    </div>
                  </div>
                ))
               )}
            </div>
          </div>

          <div className="lg:col-span-1 space-y-8">
            {/* Visual Overview */}
            <h2 className="text-xl font-playfair font-semibold text-dark flex items-center gap-2 border-b border-gold/20 pb-4">
              <Map size={20} className="text-gold" />
              Layout Overview
            </h2>
            <div className="bg-white p-6 rounded-2xl border border-gold/20 shadow-lg sticky top-24">
              <div className="grid grid-cols-4 gap-2 mb-6">
                {stalls.map((stall) => {
                  const activeBooking = bookings.find(b => b.stallId === stall.id && b.status !== 'rejected');
                  const isBooked = stall.status === "booked";
                  const isOnHold = stall.status === "onHold";
                  return (
                    <button
                      key={stall.id}
                      title={`Stall ${stall.id} - ${activeBooking ? activeBooking.brandName : stall.status}`}
                      onClick={() => activeBooking ? setEditingBooking(activeBooking) : setEditingStall(stall)}
                      className={`
                        aspect-square flex items-center justify-center rounded text-xs font-bold transition-all border outline-none
                        ${isBooked ? 'bg-maroon/80 border-maroon text-cream hover:bg-maroon' : ''}
                        ${isOnHold ? 'bg-amber-500 border-amber-600 text-white hover:bg-amber-600' : ''}
                        ${!isBooked && !isOnHold ? 'bg-cream/30 border-gold/20 text-dark/50 hover:bg-gold/10 hover:border-gold' : ''}
                      `}
                    >
                      {stall.id}
                    </button>
                  );
                })}
              </div>
              
              <div className="flex flex-col gap-2 text-xs font-poppins text-dark/70">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-cream/30 border border-gold/20"></div> Available</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-amber-500"></div> On Hold (Pending)</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-maroon/80"></div> Confirmed Booked</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl border border-gold/20 p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6 border-b border-gold/10 pb-4">
                <h3 className="text-xl font-playfair font-bold text-dark flex items-center gap-2">
                  <Edit2 size={18} className="text-gold" /> Modify Booking
                </h3>
                <button onClick={() => setEditingBooking(null)} className="text-dark/40 hover:text-maroon transition-colors"><X size={20}/></button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-dark/70">Brand Name</label>
                    <input type="text" value={editingBooking.brandName} onChange={(e) => setEditingBooking({...editingBooking, brandName: e.target.value})} className="w-full px-3 py-2 bg-cream/30 border border-gold/30 rounded focus:border-gold outline-none text-sm" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-dark/70">Owner Name</label>
                    <input type="text" value={editingBooking.ownerName} onChange={(e) => setEditingBooking({...editingBooking, ownerName: e.target.value})} className="w-full px-3 py-2 bg-cream/30 border border-gold/30 rounded focus:border-gold outline-none text-sm" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-dark/70">Phone</label>
                    <input type="text" value={editingBooking.phone} onChange={(e) => setEditingBooking({...editingBooking, phone: e.target.value})} className="w-full px-3 py-2 bg-cream/30 border border-gold/30 rounded focus:border-gold outline-none text-sm" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-dark/70">Email</label>
                    <input type="email" value={editingBooking.email} onChange={(e) => setEditingBooking({...editingBooking, email: e.target.value})} className="w-full px-3 py-2 bg-cream/30 border border-gold/30 rounded focus:border-gold outline-none text-sm" required />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-dark/70">Stall ID</label>
                    <select value={editingBooking.stallId} onChange={(e) => setEditingBooking({...editingBooking, stallId: e.target.value})} className="w-full px-3 py-2 bg-cream/30 border border-gold/30 rounded focus:border-gold outline-none text-sm">
                      {stalls.map(s => (
                        <option key={s.id} value={s.id}>{s.id} ({s.status})</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-dark/70">Status</label>
                    <select value={editingBooking.status} onChange={(e) => setEditingBooking({...editingBooking, status: e.target.value as "pending" | "approved" | "rejected"})} className="w-full px-3 py-2 bg-cream/30 border border-gold/30 rounded focus:border-gold outline-none text-sm">
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 flex justify-end gap-3">
                  <button type="button" onClick={() => setEditingBooking(null)} className="px-4 py-2 text-dark/60 hover:text-dark font-medium text-sm">Cancel</button>
                  <button type="submit" className="px-6 py-2 bg-gold hover:bg-maroon text-cream rounded font-medium text-sm shadow-md transition-colors flex items-center gap-2">
                    <Save size={16} /> Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Stall Edit Modal */}
      <AnimatePresence>
        {editingStall && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl border border-gold/20 p-6 w-full max-w-sm"
            >
              <div className="flex justify-between items-center mb-6 border-b border-gold/10 pb-4">
                <h3 className="text-xl font-playfair font-bold text-dark flex items-center gap-2">
                  <Map size={18} className="text-gold" /> Modify Stall {editingStall.id}
                </h3>
                <button onClick={() => setEditingStall(null)} className="text-dark/40 hover:text-maroon transition-colors"><X size={20}/></button>
              </div>

              <form onSubmit={handleSaveStall} className="space-y-4">
                <div className="space-y-1 block">
                  <label className="text-sm font-medium text-dark/70 mb-2 block">Set Layout Status</label>
                  <select 
                    value={editingStall.status} 
                    onChange={(e) => setEditingStall({...editingStall, status: e.target.value as "available" | "booked" | "onHold"})} 
                    className="w-full px-3 py-3 bg-cream/30 border border-gold/30 rounded focus:border-gold outline-none text-sm font-medium"
                  >
                    <option value="available">Available (Empty)</option>
                    <option value="onHold">On Hold (Pending)</option>
                    <option value="booked">Booked (Confirmed)</option>
                  </select>
                </div>

                <div className="pt-6 flex justify-end gap-3">
                  <button type="button" onClick={() => setEditingStall(null)} className="px-4 py-2 text-dark/60 hover:text-dark font-medium text-sm">Cancel</button>
                  <button type="submit" className="px-6 py-2 bg-gold hover:bg-maroon text-cream rounded font-medium text-sm shadow-md transition-colors flex items-center gap-2">
                    <Save size={16} /> Save Status
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
