"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, Lock, Clock } from "lucide-react";
import { useRouter } from "next/navigation";
import { getStalls, submitBooking } from "@/app/actions/bookingActions";
import { getCurrentUser } from "@/app/actions/authActions";

type Stall = { id: string; size: string; price: string; status: "available" | "booked" | "onHold" };
type FormData = { brandName: string; ownerName: string; phone: string; email: string; instagram: string; city: string; };

export default function StallBooking() {
  const [step, setStep] = useState(1);
  const [stalls, setStalls] = useState<Stall[]>([]);
  const [selectedStall, setSelectedStall] = useState<Stall | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const router = useRouter();
  
  const [formData, setFormData] = useState<FormData>({
    brandName: "", ownerName: "", phone: "", email: "", instagram: "", city: "Dhanbad"
  });

  useEffect(() => {
    setIsMounted(true);
    getStalls().then(res => {
      if (res.data) setStalls(res.data);
    });
    getCurrentUser().then(user => setIsLoggedIn(!!user));
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const confirmBooking = async () => {
    if (!selectedStall) return;
    setLoading(true);
    const res = await submitBooking(selectedStall.id, formData);
    setLoading(false);
    
    if (res.error) {
      alert("Error: " + res.error);
      return;
    }
    setStep(4);
  };

  if (!isMounted) return null;

  return (
    <section id="book" className="py-24 bg-cream font-poppins relative">
      <div className="container mx-auto px-6 max-w-5xl">
        
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-gold font-bold tracking-widest uppercase text-sm">Reserve Your Space</span>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark mt-4 mb-6">Book Your Stall</h2>
          </motion.div>
        </div>

        {isLoggedIn === false ? (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-white/90 backdrop-blur p-12 rounded-3xl shadow-xl border border-gold/20 max-w-xl mx-auto text-center">
            <div className="w-20 h-20 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock size={36} />
            </div>
            <h3 className="text-3xl font-playfair font-bold text-dark mb-4">Login Required</h3>
            <p className="text-dark/70 mb-8 max-w-md mx-auto">Please sign in or create a quick account to view availability and reserve your stall at the Riwaz Exhibition.</p>
            <button onClick={() => router.push("/auth")} className="px-10 py-4 bg-gold text-cream font-semibold rounded hover:bg-maroon transition-all shadow-xl hover:shadow-gold/20 flex items-center gap-2 mx-auto justify-center">
              Login to Continue <ChevronRight size={18} />
            </button>
          </motion.div>
        ) : (
          <>
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gold/10">
          
          {/* Progress Steps */}
          {step < 4 && (
            <div className="flex items-center justify-center max-w-xl mx-auto gap-2 md:gap-4 mb-8 text-sm md:text-base font-poppins">
              <div className={`flex flex-col items-center ${step >= 1 ? 'text-gold' : 'text-dark/40'} font-semibold`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 mb-2 ${step >= 1 ? 'border-gold bg-gold/10' : 'border-dark/20'}`}>1</div>
                Details
              </div>
              <div className={`h-1 w-12 md:w-24 ${step >= 2 ? 'bg-gold' : 'bg-dark/20'} rounded-full mb-6 transition-colors`}></div>
              <div className={`flex flex-col items-center ${step >= 2 ? 'text-gold' : 'text-dark/40'} font-semibold transition-colors`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 mb-2 ${step >= 2 ? 'border-gold bg-gold/10' : 'border-dark/20'} transition-colors`}>2</div>
                Select
              </div>
              <div className={`h-1 w-12 md:w-24 ${step >= 3 ? 'bg-gold' : 'bg-dark/20'} rounded-full mb-6 transition-colors`}></div>
              <div className={`flex flex-col items-center ${step >= 3 ? 'text-gold' : 'text-dark/40'} font-semibold transition-colors`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 mb-2 ${step >= 3 ? 'border-gold bg-gold/10' : 'border-dark/20'} transition-colors`}>3</div>
                Request
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-gold/20 overflow-hidden relative">
          <AnimatePresence mode="wait">

            {/* STEP 1: EXHIBITOR FORM */}
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="p-8 md:p-12"
              >
                <h3 className="text-2xl font-playfair font-semibold text-dark mb-6 text-center">Exhibitor Details</h3>
                <form onSubmit={submitForm} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-poppins font-medium text-dark/80">Brand Name *</label>
                      <input required type="text" name="brandName" value={formData.brandName} onChange={handleInputChange} className="w-full px-4 py-3 bg-cream/50 border border-gold/30 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-poppins font-medium text-dark/80">Owner Name *</label>
                      <input required type="text" name="ownerName" value={formData.ownerName} onChange={handleInputChange} className="w-full px-4 py-3 bg-cream/50 border border-gold/30 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-poppins font-medium text-dark/80">Phone Number *</label>
                      <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-3 bg-cream/50 border border-gold/30 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-poppins font-medium text-dark/80">Email Address *</label>
                      <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 bg-cream/50 border border-gold/30 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-poppins font-medium text-dark/80">City *</label>
                      <input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full px-4 py-3 bg-cream/50 border border-gold/30 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-poppins font-medium text-dark/80">Instagram Handle (Optional)</label>
                      <input type="text" name="instagram" value={formData.instagram} onChange={handleInputChange} placeholder="@yourbrand" className="w-full px-4 py-3 bg-cream/50 border border-gold/30 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" />
                    </div>
                  </div>
                  <div className="pt-4 flex justify-end">
                    <button type="submit" className="px-8 py-4 bg-gold text-cream font-medium shadow-lg hover:shadow-maroon/20 hover:bg-maroon transition-all flex items-center gap-2">
                      Continue to Stall Selection
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 2: STALL SELECTION */}
            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="p-8 md:p-12"
              >
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-playfair font-semibold text-dark">Select Your Stall</h3>
                  <button onClick={() => setStep(1)} className="text-sm text-dark/60 hover:text-gold font-poppins transition-colors">← Back</button>
                </div>

                <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-8 text-sm font-poppins">
                  <div className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-gold/20 bg-cream/50"></div> Available</div>
                  <div className="flex items-center gap-2"><div className="w-4 h-4 rounded border border-gold bg-gold/10"></div> Selected</div>
                  <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-amber-500/80"></div> On Hold</div>
                  <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-maroon/80"></div> Booked</div>
                </div>

                <div className="bg-cream/30 p-8 rounded-xl border border-gold/10 mb-8">
                  <div className="w-full h-12 bg-dark/5 rounded-t-xl border-b border-dark/10 flex items-center justify-center text-dark/40 font-bold tracking-widest uppercase mb-8">Entry / Stage Area</div>
                  
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    {stalls.map(stall => {
                      const isUnavailable = stall.status === "booked" || stall.status === "onHold";
                      const isBooked = stall.status === "booked";
                      const isOnHold = stall.status === "onHold";
                      const isSelected = selectedStall?.id === stall.id;

                      return (
                        <button
                          key={stall.id}
                          disabled={isUnavailable}
                          onClick={() => setSelectedStall(stall)}
                          className={`
                            relative aspect-square flex flex-col items-center justify-center rounded transition-all
                            ${isBooked ? 'bg-maroon/80 text-cream cursor-not-allowed opacity-90' : ''}
                            ${isOnHold ? 'bg-amber-500/80 text-cream cursor-not-allowed opacity-90' : ''}
                            ${isSelected ? 'bg-gold/10 border-2 border-gold text-dark shadow-md shadow-gold/20 scale-105' : ''}
                            ${!isUnavailable && !isSelected ? 'bg-cream border border-gold/20 text-dark hover:border-gold hover:bg-gold/5' : ''}
                          `}
                        >
                          {isBooked && <Lock size={16} className="absolute top-2 right-2 opacity-50" />}
                          {isOnHold && <Clock size={16} className="absolute top-2 right-2 opacity-50" />}
                          <span className="font-playfair font-bold text-lg md:text-xl">{stall.id}</span>
                          <span className="text-xs font-poppins opacity-70 mt-1">{stall.size}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-center bg-cream/80 p-6 rounded-lg border border-gold/20">
                  <div>
                    <h4 className="font-poppins text-sm text-dark/70 mb-1">Selected Stall</h4>
                    {selectedStall ? (
                      <p className="font-playfair font-bold text-2xl text-gold">{selectedStall.id} <span className="text-sm font-poppins text-dark/80 ml-2">({selectedStall.price})</span></p>
                    ) : (
                      <p className="font-playfair italic text-dark/40">None selected</p>
                    )}
                  </div>
                  <button 
                    disabled={!selectedStall}
                    onClick={() => setStep(3)}
                    className={`mt-4 sm:mt-0 px-8 py-4 font-medium transition-all flex items-center gap-2 shadow-lg ${selectedStall ? 'bg-gold text-cream hover:bg-maroon hover:shadow-maroon/20 cursor-pointer' : 'bg-gold/40 text-cream/80 cursor-not-allowed shadow-none'}`}
                  >
                    Proceed to Request
                    <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: CONFIRMATION */}
            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="p-8 md:p-12 text-center"
              >
                <div className="flex justify-between items-center mb-8 text-left">
                  <h3 className="text-2xl font-playfair font-semibold text-dark">Review Request</h3>
                  <button onClick={() => setStep(2)} className="text-sm text-dark/60 hover:text-gold font-poppins transition-colors">← Edit Stall</button>
                </div>

                <div className="bg-cream/30 p-8 rounded-xl border border-gold/20 mb-10 max-w-lg mx-auto text-left shadow-inner">
                  <div className="border-b border-gold/20 pb-4 mb-4">
                    <p className="text-sm font-poppins text-dark/60 mb-1">Brand Name</p>
                    <p className="font-playfair font-bold text-xl text-dark">{formData.brandName}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-6 mb-4">
                    <div>
                      <p className="text-sm font-poppins text-dark/60 mb-1">Stall Number</p>
                      <p className="font-playfair font-bold text-lg text-gold">{selectedStall?.id}</p>
                    </div>
                    <div>
                      <p className="text-sm font-poppins text-dark/60 mb-1">Dimensions</p>
                      <p className="font-poppins font-medium text-dark">{selectedStall?.size}</p>
                    </div>
                  </div>
                  <div className="bg-gold/10 p-4 rounded-lg flex justify-between items-center border border-gold/20">
                    <span className="font-poppins font-medium text-dark">Total Amount</span>
                    <span className="font-playfair font-bold text-2xl text-maroon">{selectedStall?.price}</span>
                  </div>
                </div>

                <button 
                  disabled={loading}
                  onClick={confirmBooking}
                  className="px-10 py-4 bg-maroon text-cream font-medium shadow-xl hover:bg-gold hover:shadow-gold/20 transition-all flex items-center justify-center gap-2 mx-auto w-full md:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <CheckCircle2 size={20} />
                  {loading ? "Processing..." : "Send Booking Request"}
                </button>
                <p className="text-xs font-poppins text-dark/40 mt-6 max-w-sm mx-auto">
                  By confirming, you request to place this stall on hold. Our team will verify your details and approve your booking.
                </p>
              </motion.div>
            )}

            {/* STEP 4: SUCCESS */}
            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="p-12 md:p-20 text-center flex flex-col items-center justify-center min-h-[400px]"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
                  className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center mb-6 text-gold border-2 border-gold/30"
                >
                  <Clock size={48} />
                </motion.div>
                
                <h3 className="text-3xl md:text-4xl font-playfair font-bold text-dark mb-4">Request Sent!</h3>
                <p className="text-dark/70 font-poppins max-w-md mx-auto mb-8 text-lg">
                  Your stall <strong className="text-gold font-bold">{selectedStall?.id}</strong> is now <strong className="font-bold text-amber-500">ON HOLD</strong> for <strong className="font-bold">{formData.brandName}</strong>. 
                  <br/><br/>
                  The administrator will review your application and confirm your booking.
                </p>
                <button 
                  onClick={() => {
                    setStep(1);
                    setSelectedStall(null);
                    setFormData({ brandName: "", ownerName: "", phone: "", email: "", instagram: "", city: "Dhanbad" });
                  }}
                  className="text-sm font-poppins font-medium text-gold hover:text-maroon border-b border-transparent hover:border-maroon transition-all"
                >
                  Book another stall
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        </>
        )}
      </div>
    </section>
  );
}
