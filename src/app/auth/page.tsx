"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Phone, Lock, Eye, EyeOff } from "lucide-react";
import { login, signup, getCurrentUser } from "@/app/actions/authActions";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    getCurrentUser().then(user => {
      if (user) router.push("/dashboard");
    });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!phone || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    if (isLogin) {
      const res = await login(phone, password);
      if (res.error) setError(res.error);
      else router.push("/dashboard");
    } else {
      const res = await signup(phone, password);
      if (res.error) setError(res.error);
      else router.push("/dashboard");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center p-6 font-poppins pt-24">
      
      {/* Absolute Header inside auth specifically for easy nav */}
      <div className="absolute top-8 left-8">
        <Link href="/" className="text-2xl font-playfair font-bold text-dark hover:text-gold transition-colors">
          Riwaz
        </Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl border border-gold/20 relative"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-playfair font-bold text-dark">{isLogin ? "Welcome Back" : "Create Account"}</h2>
          <p className="text-dark/60 text-sm mt-2">{isLogin ? "Sign in to manage your stall bookings" : "Join us to book your premium exhibition stall"}</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded text-sm mb-6 border border-red-100 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-dark/80">Phone Number</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-dark/40">
                <Phone size={18} />
              </div>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-cream/50 border border-gold/30 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-dark/80">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-dark/40">
                <Lock size={18} />
              </div>
              <input 
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 bg-cream/50 border border-gold/30 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                placeholder="Enter your password"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-dark/40 hover:text-gold transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-maroon text-cream font-medium shadow-lg hover:bg-gold hover:shadow-gold/20 transition-all rounded disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Authenticating..." : (isLogin ? "Sign In" : "Sign Up")}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-dark/60">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => { setIsLogin(!isLogin); setError(""); }}
            className="text-gold hover:text-maroon font-semibold underline underline-offset-4 transition-colors"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
