'use client';

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeader({ badge, title, subtitle, align = 'center', light = false }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : ''}`}
    >
      {badge && (
        <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${
          light
            ? 'bg-white/10 text-gold-400 border border-gold-400/20'
            : 'bg-navy-500/5 text-navy-500 border border-navy-500/10'
        }`}>
          {badge}
        </span>
      )}
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-heading font-bold leading-tight mb-4 ${
        light ? 'text-white' : 'text-navy-500'
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base sm:text-lg leading-relaxed ${
          light ? 'text-white/60' : 'text-navy-300/70'
        }`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-5 mx-auto h-1 w-16 rounded-full ${align === 'left' ? 'mx-0' : ''} bg-gradient-to-r from-gold-400 to-gold-300`} />
    </motion.div>
  );
}
