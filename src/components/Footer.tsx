'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaLink } from 'react-icons/fa';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import NewsletterSignup from './NewsletterSignup';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const serviceLinks = [
  { href: '/services#audit', label: 'Audit & Assurance' },
  { href: '/services#taxation', label: 'NRI Taxation' },
  { href: '/services#compliance', label: 'Corporate Compliance' },
  { href: '/services#startup', label: 'Startup Services' },
];

const socialLinks = [
  { href: 'https://www.linkedin.com/in/ca-poonam-pathak/', icon: FaLinkedinIn, label: 'LinkedIn' },
  { href: 'https://www.facebook.com/poonam.pathak.50/', icon: FaFacebookF, label: 'Facebook' },
  { href: 'https://www.instagram.com/capoonampathak/', icon: FaInstagram, label: 'Instagram' },
  { href: 'https://linktr.ee/capoonampathak/', icon: FaLink, label: 'Linktree' },
];

export default function Footer() {
  return (
    <footer className="relative bg-navy-500 text-white overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-gold-400/50">
                <Image src="/images/icai-logo.png" alt="ICAI Logo" fill className="object-cover" />
              </div>
              <div>
                <div className="font-heading font-bold text-lg">CA Poonam Pathak</div>
                <div className="text-gold-400 text-[10px] tracking-[0.2em] uppercase">FCA · Independent Director</div>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Trusted advisor in Company Law, NRI Taxation & Corporate Governance with 8+ years of excellence. IICA Qualified Independent Director.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-gold-400 hover:border-gold-400/50 hover:bg-gold-400/10 transition-all duration-300 text-sm"
                  aria-label={social.label}
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-sm tracking-wider uppercase mb-5 text-gold-400">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-400/30 group-hover:bg-gold-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-sm tracking-wider uppercase mb-5 text-gold-400">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-400/30 group-hover:bg-gold-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-sm tracking-wider uppercase mb-5 text-gold-400">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <HiOutlineLocationMarker className="text-gold-400 text-lg mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm leading-relaxed">
                  204, Suncity Avenue, Sector 10, Kharghar, Navi Mumbai - 410210
                </span>
              </li>
              <li className="flex items-center gap-3">
                <HiOutlinePhone className="text-gold-400 text-lg shrink-0" />
                <a href="tel:+917506665063" className="text-white/60 hover:text-white text-sm transition-colors">
                  +91 7506665063
                </a>
              </li>
              <li className="flex items-center gap-3">
                <HiOutlineMail className="text-gold-400 text-lg shrink-0" />
                <a href="mailto:connect@capoonam.com" className="text-white/60 hover:text-white text-sm transition-colors">
                  connect@capoonam.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/10 pt-10 mb-10">
          <NewsletterSignup variant="footer" />
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} CA Poonam Pathak. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Poonam Pathak & Associates · Chartered Accountants
          </p>
        </div>
      </div>
    </footer>
  );
}
