'use client';

import { motion } from 'framer-motion';

export default function GoogleMapEmbed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative rounded-2xl overflow-hidden shadow-lg shadow-navy-500/10 border border-navy-500/5"
    >
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.7!2d73.07!3d19.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSuncity%20Avenue%2C%20Sector%2010%2C%20Kharghar%2C%20Navi%20Mumbai!5e0!3m2!1sen!2sin!4v1"
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Office Location - CA Poonam Pathak"
        className="w-full"
      />
    </motion.div>
  );
}
