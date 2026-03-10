'use client';

import { motion } from 'framer-motion';
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaLink } from 'react-icons/fa';
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail, HiOutlineClock } from 'react-icons/hi';
import SectionHeader from '@/components/SectionHeader';
import ContactForm from '@/components/ContactForm';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';

const contactInfo = [
  { icon: HiOutlineLocationMarker, title: 'Office Address', lines: ['204, Suncity Avenue, Sector 10,', 'Kharghar, Navi Mumbai - 410210', '(Maharashtra) India'] },
  { icon: HiOutlinePhone, title: 'Phone', lines: ['+91 7506665063'], href: 'tel:+917506665063' },
  { icon: HiOutlineMail, title: 'Email', lines: ['connect@capoonam.com'], href: 'mailto:connect@capoonam.com' },
  { icon: HiOutlineClock, title: 'Office Hours', lines: ['Mon – Sat: 10:00 AM – 7:00 PM', 'Sunday: By Appointment'] },
];

const socialLinks = [
  { href: 'https://www.linkedin.com/in/ca-poonam-pathak/', icon: FaLinkedinIn, label: 'LinkedIn', color: 'bg-[#0077B5]' },
  { href: 'https://www.facebook.com/poonam.pathak.50/', icon: FaFacebookF, label: 'Facebook', color: 'bg-[#1877F2]' },
  { href: 'https://www.instagram.com/capoonampathak/', icon: FaInstagram, label: 'Instagram', color: 'bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF]' },
  { href: 'https://linktr.ee/capoonampathak/', icon: FaLink, label: 'Linktree', color: 'bg-[#43E660]' },
];

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="relative gradient-hero pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 bg-white/10 border border-gold-400/20 rounded-full text-gold-400 text-xs font-semibold tracking-wider uppercase mb-6">
              Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Let&apos;s Start a <span className="gradient-text">Conversation</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Whether you need expert consultation, want to book a speaking engagement, or have a compliance question — I&apos;m here to help.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full"><path d="M0 60V30C360 0 720 0 1080 30C1260 45 1350 52.5 1440 60V60H0Z" fill="var(--color-cream-100)"/></svg>
        </div>
      </section>

      {/* Form & Info */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-navy-500/5">
                <h2 className="text-2xl font-heading font-bold text-navy-500 mb-2">Send a Message</h2>
                <p className="text-navy-300/60 text-sm mb-8">Fill out the form below and I&apos;ll get back to you within 24 hours.</p>
                <ContactForm />
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-navy-500/5"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-gold-400/10 flex items-center justify-center shrink-0">
                      <info.icon className="text-gold-400 text-xl" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-navy-500 text-sm mb-1">{info.title}</h3>
                      {info.lines.map((line, j) => (
                        info.href ? (
                          <a key={j} href={info.href} className="text-navy-300/70 text-sm hover:text-gold-500 transition-colors block">{line}</a>
                        ) : (
                          <p key={j} className="text-navy-300/70 text-sm">{line}</p>
                        )
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Social Media */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-navy-500/5">
                <h3 className="font-heading font-semibold text-navy-500 text-sm mb-4">Connect on Social Media</h3>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream-100 transition-colors group"
                    >
                      <div className={`w-9 h-9 rounded-lg ${social.color} flex items-center justify-center text-white text-sm`}>
                        <social.icon />
                      </div>
                      <span className="text-navy-400 font-medium text-sm group-hover:text-navy-500 transition-colors">
                        {social.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="section-padding bg-cream-50">
        <div className="max-w-5xl mx-auto">
          <SectionHeader badge="Location" title="Visit Our Office" subtitle="Conveniently located in Kharghar, Navi Mumbai — well connected by metro and express highway." />
          <GoogleMapEmbed />
        </div>
      </section>
    </>
  );
}
