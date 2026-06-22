"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { X, Mail, Lock, User, AlertCircle, ArrowRight } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<"LOGIN" | "SIGNUP">("LOGIN");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (mode === "LOGIN") {
        const res = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (res?.error) {
          setError("Invalid email or password");
        } else {
          setSuccess("Welcome back to Gobanjara!");
          setTimeout(() => {
            onClose();
            // Refresh to update server-side auth state if any
            window.location.reload();
          }, 1500);
        }
      } else {
        // Sign up flow
        const registerRes = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await registerRes.json();
        if (!registerRes.ok) {
          setError(data.error || "Something went wrong. Please try again.");
        } else {
          setSuccess("Account created successfully! Logging you in...");
          
          // Auto login
          await signIn("credentials", {
            email,
            password,
            redirect: false,
          });

          setTimeout(() => {
            onClose();
            window.location.reload();
          }, 1500);
        }
      }
    } catch (err: any) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md overflow-hidden bg-white rounded-2xl shadow-2xl dark:bg-brand-dark border border-brand-orange/10 transition-all duration-300">
        
        {/* Banner Accent */}
        <div className="h-2 bg-gradient-to-r from-brand-orange to-brand-amber" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              {mode === "LOGIN" ? "Welcome Back Wanderer" : "Join the Gobanjara Clan"}
            </h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              {mode === "LOGIN"
                ? "Sign in to access your bookings and travel recommendations"
                : "Create an account to start booking tours and custom itineraries"}
            </p>
          </div>

          {/* Feedback Messages */}
          {error && (
            <div className="flex items-center gap-3 p-4 mb-6 text-sm text-red-600 bg-red-50 rounded-xl border border-red-200 dark:bg-red-950/20 dark:border-red-900/30">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-3 p-4 mb-6 text-sm text-brand-emerald bg-emerald-50 rounded-xl border border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900/30">
              <AlertCircle className="w-5 h-5 shrink-0 text-brand-emerald" />
              <span>{success}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === "SIGNUP" && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
                    <User className="w-5 h-5" />
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full py-3 pl-10 pr-4 text-sm bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 dark:bg-zinc-800/40 dark:border-zinc-700/50 dark:text-zinc-100 transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
                  <Mail className="w-5 h-5" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full py-3 pl-10 pr-4 text-sm bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 dark:bg-zinc-800/40 dark:border-zinc-700/50 dark:text-zinc-100 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
                  <Lock className="w-5 h-5" />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full py-3 pl-10 pr-4 text-sm bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 dark:bg-zinc-800/40 dark:border-zinc-700/50 dark:text-zinc-100 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 mt-6 text-sm font-semibold text-white bg-brand-orange hover:bg-brand-orange/95 rounded-xl shadow-lg shadow-brand-orange/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>{mode === "LOGIN" ? "Sign In" : "Register Now"}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Toggle Modes */}
          <div className="mt-8 pt-6 text-center border-t border-zinc-100 dark:border-zinc-800/60">
            <button
              onClick={() => setMode(mode === "LOGIN" ? "SIGNUP" : "LOGIN")}
              className="text-sm font-medium text-brand-orange hover:text-brand-orange/90 transition-colors"
            >
              {mode === "LOGIN"
                ? "New here? Create a Gobanjara account"
                : "Already have an account? Sign in here"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
