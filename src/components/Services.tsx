import React from 'react';
import { motion } from 'motion/react';
import { Droplets, AlertTriangle, Home, Settings, CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: 'Regular Pool Care',
    description: 'Flexible servicing that complies with Australian standards. Your pool will be healthy and sparkling all year round. It\'s that simple. It\'s Epic!',
    icon: Droplets,
    includes: [
      'Chemical check & balance to Aus standards',
      'Backwash / rinse filter',
      'Scoop surface & empty baskets',
      'Vacuum, brush tile line & steps',
    ],
    from: '$82/visit',
  },
  {
    title: 'Green Pool Recovery',
    description: 'Pool gone green? No worries. We\'ll have it crystal clear again, typically within 48-72 hours depending on severity.',
    icon: AlertTriangle,
    includes: [
      'Full water chemistry assessment',
      'Shock treatment & algaecide dose',
      'Filter deep clean & backwash',
      'Follow-up visit if required',
    ],
    from: '$155 + chems',
  },
  {
    title: 'New Owner & Inspection Prep',
    description: 'Just bought a house with a pool? Or need it sparkling for an open inspection? We\'ve got you covered with a thorough one-off service.',
    icon: Home,
    includes: [
      'Full equipment inspection & walkthrough',
      'Chemical balance to Australian standards',
      'Complete clean — vac, brush, skim',
      'Step-by-step owner education (new owners)',
    ],
    from: '$155 + chems',
  },
  {
    title: 'Equipment Installation',
    description: 'Professional supply and installation of pumps, salt chlorinators, and automatic pool cleaners from trusted brands.',
    icon: Settings,
    includes: [
      'Automatic pool cleaner install',
      'Pump replacement & upgrades',
      'Salt chlorinator installation',
      'Equipment troubleshooting',
    ],
    from: 'Quote based',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-navy-800 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-aqua-500/10 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our <span className="text-aqua-500">Services</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Comprehensive pool care tailored to your needs. All services comply with Australian standards.
            Prices include GST.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-10 rounded-3xl hover:border-aqua-500/50 transition-all group"
            >
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 bg-aqua-500/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-aqua-500 transition-colors">
                  <service.icon size={32} className="text-aqua-500 group-hover:text-navy-900 transition-colors" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {service.includes.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                    <CheckCircle2 size={16} className="text-aqua-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/5">
                <span className="text-slate-500 text-xs uppercase tracking-widest">Starting from </span>
                <span className="text-aqua-500 font-bold text-lg">{service.from}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
