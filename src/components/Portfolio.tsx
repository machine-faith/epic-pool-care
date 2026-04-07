import React from 'react';
import { motion } from 'motion/react';

const projects = [
  {
    name: 'Infinity Edge Restoration',
    suburb: 'Mosman',
    service: 'Full Renovation',
    // Infinity edge pool overlooking scenery
    image: 'https://images.unsplash.com/photo-1562778612-e1e0cda9915c?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Coastal Resort Revival',
    suburb: 'Brighton',
    service: 'Chemical Rebalance & Polish',
    // Crystal clear turquoise resort-style pool
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Heritage Pool & Spa',
    suburb: 'Cottesloe',
    service: 'Equipment Upgrade',
    // Backyard pool with spa
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Backyard Entertainer',
    suburb: 'Parramatta',
    service: 'Regular Maintenance',
    // Beautiful residential backyard pool with deck
    image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Harbourside Plunge Pool',
    suburb: 'Double Bay',
    service: 'Green Pool Recovery',
    // Small compact plunge pool in courtyard setting
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Beachfront Lap Pool',
    suburb: 'Main Beach',
    service: 'Resurfacing & Tiling',
    // Long rectangular lap pool — outdoor, clean lines
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Our Recent <span className="text-aqua-500">Work</span>
            </h2>
            <p className="text-slate-400 max-w-xl text-lg">
              Every pool tells a story. Here are some of ours — real results from real Sydney homes.
            </p>
          </div>
          <div className="hidden md:block h-px flex-1 bg-white/10 mx-12 mb-4" />
          <div className="text-aqua-500 font-bold tracking-widest uppercase text-sm">
            Portfolio 2024
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy-800"
            >
              <img
                src={project.image}
                alt={`${project.name} — ${project.suburb}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/20 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 w-full p-8">
                <div className="text-white text-2xl font-display font-bold mb-1">
                  {project.name}
                </div>
                <div className="text-aqua-500 text-xs font-bold uppercase tracking-widest mb-1">
                  {project.suburb}
                </div>
                <div className="text-slate-300 text-sm">
                  {project.service}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
