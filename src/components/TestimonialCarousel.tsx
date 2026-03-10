'use client';

import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'NRI Client, UAE',
    text: 'CA Poonam made our NRI taxation process incredibly smooth. Her deep knowledge of cross-border tax regulations saved us significant money and stress. Highly professional service.',
    rating: 5,
  },
  {
    name: 'Priya Mehta',
    role: 'Startup Founder',
    text: 'From company registration to GST compliance, Poonam handled everything flawlessly. Her proactive approach to compliance and her understanding of startup needs set her apart.',
    rating: 5,
  },
  {
    name: 'Amit Desai',
    role: 'Corporate Director',
    text: 'An exceptional professional with deep expertise in Company Law. Her guidance on board governance and POSH compliance has been invaluable for our organization.',
    rating: 5,
  },
  {
    name: 'Sunita Kapoor',
    role: 'Small Business Owner',
    text: 'Poonam\'s firm has been handling our accounts for 3 years now. Their meticulous attention to detail and timely compliance keeps us stress-free. Best CA in Navi Mumbai!',
    rating: 5,
  },
  {
    name: 'Dr. Vikram Joshi',
    role: 'Medical Professional',
    text: 'I attended CA Poonam\'s financial planning workshop and it was eye-opening. She explains complex tax concepts so clearly. Her personal follow-up made a real difference.',
    rating: 5,
  },
  {
    name: 'Nisha Agarwal',
    role: 'Women Entrepreneur',
    text: 'As a woman entrepreneur, Poonam\'s journey inspires me. Her professional acumen combined with genuine care for clients makes her the best advisor one could ask for.',
    rating: 5,
  },
];

export default function TestimonialCarousel() {
  return (
    <div className="relative overflow-hidden">
      <div className="flex animate-marquee hover:[animation-play-state:paused]">
        {[...testimonials, ...testimonials].map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % testimonials.length) * 0.1 }}
            className="flex-shrink-0 w-[380px] mx-3"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg shadow-navy-500/5 border border-navy-500/5 h-full hover:shadow-xl hover:shadow-navy-500/10 transition-shadow duration-300">
              <FaQuoteLeft className="text-gold-400/30 text-2xl mb-4" />
              <p className="text-navy-400 text-sm leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <p className="font-heading font-semibold text-navy-500 text-sm">{t.name}</p>
                  <p className="text-navy-300/60 text-xs">{t.role}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <FaStar key={j} className="text-gold-400 text-xs" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Google Review Badge */}
      <div className="flex items-center justify-center gap-3 mt-8">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar key={i} className={`text-lg ${i < 5 ? 'text-gold-400' : 'text-gray-300'}`} />
          ))}
        </div>
        <span className="text-navy-500 font-heading font-bold text-lg">4.8</span>
        <span className="text-navy-300/60 text-sm">on Google Reviews</span>
      </div>
    </div>
  );
}
