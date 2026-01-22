'use client'

import React from 'react';
import Link from 'next/link'
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Heart, Star, Cloud } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-white">

      {/* Animated Background Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          className="blob blob-1"
        />
        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 100, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, repeatType: "reverse", delay: 2 }}
          className="blob blob-2"
        />
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, repeatType: "reverse", delay: 1 }}
          className="blob blob-3"
        />
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed w-full z-50 px-4 py-4"
      >
        <div className="container mx-auto max-w-5xl glass rounded-full px-6 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-purple-400 to-pink-400 rounded-full p-1.5 text-white">
              <Sparkles size={18} />
            </div>
            <span className="text-xl font-display font-bold text-foreground tracking-tight">SkinGenius</span>
          </Link>
          <div className="flex gap-3">
            <Link href="/login" className="px-5 py-2 rounded-full text-sm font-semibold text-foreground/70 hover:text-foreground hover:bg-white/50 transition-all">
              Login
            </Link>
            <Link href="/signup" className="px-5 py-2 rounded-full text-sm font-semibold bg-primary text-white hover:bg-primary/90 transition-all shadow-lg shadow-purple-300 transform hover:-translate-y-0.5">
              Start
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 border border-white/50 text-primary text-sm font-semibold mb-8 shadow-sm backdrop-blur-md"
          >
            <Star size={14} className="fill-primary" /> ✨ Your AI Beauty Bestie
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-6xl md:text-8xl font-display font-medium text-foreground mb-6 leading-[1.1]"
          >
            Glow Up with <br />
            <span className="text-gradient-pastel font-bold relative inline-block">
              Confidence
              <motion.svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" xmlns="http://www.w3.org/2000/svg">
                <motion.path
                  d="M 0 5 Q 50 10 100 5"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.8, duration: 1 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#c084fc" />
                    <stop offset="100%" stopColor="#f472b6" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-foreground/60 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            We use soft & gentle AI to analyze your skin and curate the dreamiest, most effective skincare routine tailored just for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/signup" className="group h-14 px-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 text-white font-bold text-lg hover:shadow-xl hover:shadow-pink-300 transition-all hover:-translate-y-1 flex items-center gap-2">
              Let's Glow
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/login" className="h-14 px-10 rounded-full bg-white text-foreground/80 font-bold text-lg border border-white/50 hover:bg-white/80 transition-all hover:-translate-y-1 flex items-center justify-center shadow-lg shadow-purple-900/5">
              Login
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards with Float Animation */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Dreamy Analysis", desc: "Gentle AI that understands your unique skin needs.", icon: Cloud, color: "bg-blue-100 text-blue-500", delay: 0 },
              { title: "Pinky Promises", desc: "Honest recommendations backed by science, not ads.", icon: Heart, color: "bg-pink-100 text-pink-500", delay: 0.2 },
              { title: "Sparkle & Shine", desc: "Routines designed to bring out your inner radiance.", icon: Sparkles, color: "bg-yellow-100 text-amber-500", delay: 0.4 },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: feature.delay }}
                whileHover={{ y: -10 }}
                className="glass-card p-8 rounded-[2.5rem] text-center group"
              >
                <div className={`w-16 h-16 ${feature.color} mx-auto rounded-full flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform`}>
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-display font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-foreground/40 text-sm">
        <p>© 2026 Made with 💖 by SkinGenius</p>
      </footer>
    </main>
  )
}
