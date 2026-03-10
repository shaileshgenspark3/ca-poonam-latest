'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaAward, FaStar, FaMicrophone, FaArrowRight,
  FaShieldAlt, FaFileInvoiceDollar, FaBalanceScale, FaRocket
} from 'react-icons/fa';
import { HiOutlineExternalLink } from 'react-icons/hi';
import SectionHeader from '@/components/SectionHeader';
import VideoEmbed from '@/components/VideoEmbed';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import NewsletterSignup from '@/components/NewsletterSignup';

const accolades = [
  { icon: FaAward, label: 'Top 40 FinFluencer 2024', sub: 'FTLD, ICAI' },
  { icon: FaStar, label: 'Star Women Award', sub: 'WIRC of ICAI' },
  { icon: FaMicrophone, label: 'Josh Talks Speaker', sub: 'Hindi' },
  { icon: FaShieldAlt, label: 'Independent Director', sub: 'IICA Qualified' },
];

const services = [
  {
    icon: FaShieldAlt,
    title: 'Audit & Assurance',
    desc: 'Peer Review Auditor with extensive experience in statutory, tax, internal, and regulatory & compliance audits.',
    color: 'from-teal-500 to-teal-400',
    href: '/services#audit',
  },
  {
    icon: FaFileInvoiceDollar,
    title: 'Taxation',
    desc: 'Specialized expertise in Income Tax and NRI Taxation. Strategic tax planning for individuals and corporates.',
    color: 'from-gold-400 to-gold-300',
    href: '/services#taxation',
  },
  {
    icon: FaBalanceScale,
    title: 'Corporate Compliance',
    desc: 'Company Law, POSH compliance, LLP regulations. Ensuring your business meets all statutory requirements.',
    color: 'from-rose-300 to-rose-200',
    href: '/services#compliance',
  },
  {
    icon: FaRocket,
    title: 'Startup Services',
    desc: 'Company registration, GST, MCA compliance, and Financial Goal Planning to fuel your business growth.',
    color: 'from-navy-400 to-navy-300',
    href: '/services#startup',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function Home() {
  return (
    <>
      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-screen flex items-center gradient-hero overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-72 h-72 bg-gold-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-400/3 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.3) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-gold-400/20 text-gold-400 text-sm font-medium mb-6"
              >
                <FaAward className="text-xs" />
                Top 40 FinFluencer of the Year 2024
              </motion.span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-white leading-[1.1] mb-6">
                CA Poonam
                <span className="block gradient-text">Pathak</span>
              </h1>

              <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-4 max-w-lg">
                Chartered Accountant · IICA Qualified Independent Director · Published Author · Josh Talks Speaker
              </p>
              <p className="text-base text-white/50 leading-relaxed mb-8 max-w-lg">
                Over 8 years of trusted expertise in Company Law, NRI Taxation, and Corporate Governance — empowering corporates, NRIs, and entrepreneurs across India.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-400 text-navy-500 font-heading font-bold rounded-xl hover:bg-gold-300 transition-all duration-300 hover:shadow-xl hover:shadow-gold-400/25 text-base"
                >
                  Book a Consultation
                  <FaArrowRight className="text-sm" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-heading font-semibold rounded-xl hover:bg-white/10 hover:border-white/40 transition-all duration-300 text-base"
                >
                  Read My Story
                </Link>
              </div>
            </motion.div>

            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-br from-gold-400/20 to-teal-500/10 rounded-3xl blur-2xl" />
                <div className="relative w-72 h-96 sm:w-80 sm:h-[440px] lg:w-96 lg:h-[520px] rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl">
                  <Image
                    src="/images/headshot.png"
                    alt="CA Poonam Pathak - Chartered Accountant & Independent Director"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-500/40 via-transparent to-transparent" />
                </div>
                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  className="absolute -bottom-4 -left-6 glass-dark rounded-xl px-5 py-3 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full overflow-hidden">
                      <Image src="/images/icai-logo.png" alt="ICAI" width={32} height={32} className="object-cover" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-semibold">FCA, M.Com</p>
                      <p className="text-gold-400 text-[10px]">8+ Years Experience</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom curve */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full"><path d="M0 60V30C360 0 720 0 1080 30C1260 45 1350 52.5 1440 60V60H0Z" fill="var(--color-cream-100)"/></svg>
        </div>
      </section>

      {/* ─── ACCOLADES BAR ─── */}
      <section className="relative -mt-1 bg-cream-100 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {accolades.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex items-center gap-3 bg-white rounded-xl p-5 shadow-sm shadow-navy-500/5 border border-navy-500/5 hover-lift"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-400/10 flex items-center justify-center shrink-0">
                  <a.icon className="text-gold-400 text-xl" />
                </div>
                <div>
                  <p className="font-heading font-bold text-navy-500 text-sm leading-tight">{a.label}</p>
                  <p className="text-navy-300/60 text-xs">{a.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES OVERVIEW ─── */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="What I Do"
            title="Expert Financial Services"
            subtitle="Comprehensive solutions tailored for corporates, NRIs, startups, and individual professionals."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link href={s.href} className="group block h-full">
                  <div className="relative bg-white rounded-2xl p-7 h-full shadow-sm shadow-navy-500/5 border border-navy-500/5 hover-lift overflow-hidden">
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${s.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 text-white text-xl shadow-lg`}>
                      <s.icon />
                    </div>
                    <h3 className="font-heading font-bold text-navy-500 text-lg mb-3">{s.title}</h3>
                    <p className="text-navy-300/70 text-sm leading-relaxed mb-4">{s.desc}</p>
                    <span className="text-gold-500 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn More <FaArrowRight className="text-xs" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── JOSH TALKS VIDEO ─── */}
      <section className="section-padding bg-navy-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-5xl mx-auto relative z-10">
          <SectionHeader
            badge="Featured Talk"
            title="Watch My Josh Talks Story"
            subtitle="From a small town in Uttar Pradesh to becoming a national FinFluencer — my journey of resilience, self-belief, and breaking barriers."
            light
          />
          <div className="flex items-center justify-center gap-3 mb-8">
            <Image src="/images/josh-talk-logo.png" alt="Josh Talks" width={120} height={40} className="opacity-70" />
          </div>
          <VideoEmbed videoId="Vr67olnhfSk" title="CA Poonam Pathak - Josh Talks Hindi" />
        </div>
      </section>

      {/* ─── MEDIA FEATURE ─── */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp}>
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-navy-500/5 border border-navy-500/5">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 via-teal-500 to-gold-400" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <span className="inline-block px-4 py-1.5 bg-gold-400/10 text-gold-500 text-xs font-semibold rounded-full mb-4 w-fit tracking-wider uppercase">
                    Featured Story
                  </span>
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-navy-500 mb-4 leading-tight">
                    &ldquo;Small Town CA Started Practice While Pregnant&rdquo;
                  </h3>
                  <p className="text-navy-300/70 leading-relaxed mb-6">
                    Born in a small town in UP as a farmer&apos;s daughter. Became the first female Chartered Accountant from her hometown. Founded her firm while 3 months pregnant. A story of unwavering determination and self-belief.
                  </p>
                  <a
                    href="https://thefinancestory.com/small-town-ca-started-practice-while-pregnant"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gold-500 font-semibold hover:text-gold-400 transition-colors"
                  >
                    Read Full Story on The Finance Story
                    <HiOutlineExternalLink className="text-lg" />
                  </a>
                </div>
                <div className="relative min-h-[300px] md:min-h-0">
                  <Image
                    src="/images/headshot.png"
                    alt="CA Poonam Pathak"
                    fill
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white/20 md:bg-gradient-to-r md:from-white/10 md:to-transparent" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="section-padding bg-cream-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Client Reviews"
            title="Trusted by Clients Nationwide"
            subtitle="What corporates, NRIs, and entrepreneurs say about working with CA Poonam Pathak."
          />
          <TestimonialCarousel />
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-4xl mx-auto">
          <NewsletterSignup />
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="relative py-24 gradient-hero overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-6 leading-tight">
              Ready to Take Control of Your
              <span className="gradient-text"> Financial Future?</span>
            </h2>
            <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
              Whether you need expert NRI taxation advice, corporate compliance, or strategic financial planning — let&apos;s start the conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-gold-400 text-navy-500 font-heading font-bold rounded-xl hover:bg-gold-300 transition-all duration-300 hover:shadow-xl hover:shadow-gold-400/25 text-lg"
              >
                Schedule a Consultation
                <FaArrowRight className="text-sm" />
              </Link>
              <a
                href="tel:+917506665063"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 border-2 border-white/20 text-white font-heading font-semibold rounded-xl hover:bg-white/10 transition-all text-lg"
              >
                Call +91 7506665063
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
