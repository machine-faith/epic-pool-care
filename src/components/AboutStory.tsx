import React from 'react';
import { motion } from 'motion/react';

export default function AboutStory() {
  return (
    <section className="py-32 bg-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=800"
                alt="Pool technician servicing a clean residential swimming pool"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-2xl">
              <div className="text-3xl font-display font-bold text-white">Local & Mobile</div>
              <div className="text-aqua-500 text-sm font-bold uppercase tracking-widest">Owner Operated</div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-aqua-500 text-sm font-bold uppercase tracking-widest mb-4">Our Story</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Your Pool, <span className="text-aqua-500">My Passion</span>
            </h2>
            <div className="space-y-6 text-slate-400 leading-relaxed text-lg">
              <p>
                Epic Pool Care was born from a simple idea — that every pool owner deserves 
                reliable, affordable, and professional care without the runaround. Tim started the 
                business with one goal: to make pool ownership stress-free.
              </p>
              <p>
                As a local mobile pool service, Tim brings the expertise directly to your backyard. 
                Every pool is treated to Australian standards, with proper chemical balancing, thorough 
                equipment checks, and the kind of attention to detail that only comes from 
                <span className="text-white font-medium"> an owner who genuinely loves what he does</span>.
              </p>
              <p>
                Whether it's a weekly clean, a green pool emergency, or getting your pool ready 
                for a house inspection — Tim handles it personally. No subcontractors, no shortcuts, 
                just epic pool care.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-8">
              {[
                { value: '$82', label: 'Regular Care From' },
                { value: '48hr', label: 'Green Pool Recovery' },
                { value: '100%', label: 'Owner Operated' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-aqua-500 uppercase tracking-widest font-bold mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
