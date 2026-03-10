'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  FaAward, FaCertificate, FaBookOpen, FaUsers, FaHeart, FaDumbbell, FaBrain
} from 'react-icons/fa';
import SectionHeader from '@/components/SectionHeader';
import Timeline from '@/components/Timeline';

const certifications = [
  'Forensic Audit and Fraud Detection — ICAI',
  'Anti-Money Laundering — ICAI',
  'Concurrent Audit of Banks — ICAI',
  'Intellectual Property Rights — ICAI',
  'Public Finance & Government Accounting — ICAI',
  'Corporate Social Responsibility — ICAI',
  'Business Responsibility & Sustainability Reporting — ICAI',
  'Peer Reviewer — ICAI',
  'Financial Goal Planner (Advance) — NSE Academy',
  'Certified NLP Practitioner',
];

const awards = [
  { icon: FaAward, title: 'Top 40 FinFluencer of the Year', year: '2024', org: 'FTLD, ICAI', desc: 'Recognized for democratizing financial knowledge for the NRI community and young professionals.' },
  { icon: FaAward, title: 'Star Women Award', year: '2024', org: 'WIRC of ICAI', desc: 'Honored for outstanding contributions to the profession and advocacy for women in leadership.' },
  { icon: FaAward, title: 'GEM of CA Profession', year: '2023', org: 'WIRC of ICAI', desc: 'Recognized as an exceptional professional exemplifying the best of the CA profession.' },
];

const personalSides = [
  { icon: FaDumbbell, title: 'Fitness Enthusiast', desc: 'Active runner and fitness advocate. Believes physical wellness fuels professional excellence.' },
  { icon: FaBrain, title: 'Mindset Coach', desc: 'Certified NLP Practitioner who applies mindset techniques to help professionals unlock their potential.' },
  { icon: FaHeart, title: 'Devoted Mother', desc: 'Balances a thriving career with motherhood — a testament to her belief in work-life harmony.' },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative gradient-hero pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <span className="inline-block px-4 py-1.5 bg-white/10 border border-gold-400/20 rounded-full text-gold-400 text-xs font-semibold tracking-wider uppercase mb-6">
                About Me
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
                A Journey of <span className="gradient-text">Resilience</span> & Purpose
              </h1>
              <p className="text-lg text-white/70 leading-relaxed mb-6">
                From a small town in Uttar Pradesh to becoming one of India&apos;s Top 40 FinFluencers — my path has been shaped by an unwavering belief that <em className="text-gold-400 not-italic">no dream is too big when you&apos;re willing to work for it.</em>
              </p>
              <p className="text-base text-white/50 leading-relaxed">
                I&apos;m CA Poonam Pathak — Fellow Chartered Accountant, IICA Qualified Independent Director, published author, and Josh Talks speaker. I lead Poonam Pathak & Associates from Navi Mumbai, helping corporates, NRIs, and entrepreneurs navigate complex financial landscapes with confidence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-gold-400/20 to-teal-500/10 rounded-3xl blur-2xl" />
                <div className="relative w-72 h-96 sm:w-80 sm:h-[440px] rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl">
                  <Image src="/images/headshot.png" alt="CA Poonam Pathak" fill className="object-cover object-top" priority />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full"><path d="M0 60V30C360 0 720 0 1080 30C1260 45 1350 52.5 1440 60V60H0Z" fill="var(--color-cream-100)"/></svg>
        </div>
      </section>

      {/* Biography */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-4xl mx-auto">
          <SectionHeader badge="My Story" title="The Journey" subtitle="Every milestone shaped by determination, family values, and an unrelenting drive to prove that where you come from doesn't define where you can go." />
          <div className="prose prose-lg max-w-none text-navy-300/80 leading-relaxed space-y-5">
            <p>
              Born in <strong className="text-navy-500">Bharatana, a small town in Uttar Pradesh</strong>, as one of five sisters in a farmer&apos;s family, I grew up experiencing the societal bias against girls. Instead of defeating me, it ignited a fire — a determination to become financially independent and share my family&apos;s responsibilities through education.
            </p>
            <p>
              It took me 25 days to convince my father to let me attend a co-ed school for intermediate studies. I was the <strong className="text-navy-500">only girl among 63 boys</strong> in my class. I faced bullying and mockery, but I persevered and emerged with flying colors.
            </p>
            <p>
              After learning about the prestige of the CA course from my 12th-grade teacher, the dream was set. I secretly began preparing for CPT while working at a CA firm, topping my class tests consistently. Step by step — CPT, IPCC, articleship at a top firm — I kept climbing.
            </p>
            <p>
              I got married before my finals and moved to Mumbai. Balancing studies with family life was tough, and I failed my initial attempts. But with my husband&apos;s encouragement, I persevered and <strong className="text-navy-500">cleared my final CA examination in July 2017 at the age of 29</strong> — becoming the first female Chartered Accountant from my hometown.
            </p>
            <p>
              Just five months later, in <strong className="text-navy-500">December 2017, I launched &quot;Poonam Pathak & Associates&quot; while three months pregnant</strong>. Building a practice from scratch in a new city, without any inherited client base, I turned challenges into stepping stones — and today I lead a team serving clients across India.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-cream-50">
        <div className="max-w-5xl mx-auto">
          <SectionHeader badge="Milestones" title="A Decade of Growth" subtitle="Key moments that define my professional journey." />
          <Timeline />
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-5xl mx-auto">
          <SectionHeader badge="Recognition" title="Awards & Honors" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl p-7 shadow-sm border border-navy-500/5 hover-lift text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-gold-400/10 flex items-center justify-center mx-auto mb-4">
                  <a.icon className="text-gold-400 text-2xl" />
                </div>
                <h3 className="font-heading font-bold text-navy-500 text-lg mb-1">{a.title}</h3>
                <p className="text-gold-500 text-sm font-semibold mb-2">{a.year} · {a.org}</p>
                <p className="text-navy-300/70 text-sm">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ICAI Leadership */}
      <section className="section-padding bg-navy-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-5xl mx-auto relative z-10">
          <SectionHeader badge="Leadership" title="ICAI & Thought Leadership" light />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-8">
              <FaUsers className="text-gold-400 text-3xl mb-4" />
              <h3 className="text-white font-heading font-bold text-xl mb-3">Managing Committee Member</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Served on the Managing Committee of the Navi Mumbai Branch of ICAI. Contributed to member engagement, student development, and created platforms for young Chartered Accountants and professionals re-entering the field.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-8">
              <FaBookOpen className="text-gold-400 text-3xl mb-4" />
              <h3 className="text-white font-heading font-bold text-xl mb-3">Published Author</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Author of a well-received POSH (Prevention of Sexual Harassment) Handbook — helping organizations implement robust compliance frameworks for safe and inclusive workplaces.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-5xl mx-auto">
          <SectionHeader badge="Expertise" title="Certifications & Qualifications" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm border border-navy-500/5"
              >
                <FaCertificate className="text-gold-400 text-lg shrink-0" />
                <span className="text-navy-400 text-sm font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Side */}
      <section className="section-padding bg-cream-50">
        <div className="max-w-5xl mx-auto">
          <SectionHeader badge="Beyond the Numbers" title="The Whole Person" subtitle="Because excellence in the profession starts with a balanced life." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {personalSides.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl p-7 shadow-sm border border-navy-500/5 hover-lift text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-teal-500/10 flex items-center justify-center mx-auto mb-4">
                  <p.icon className="text-teal-500 text-2xl" />
                </div>
                <h3 className="font-heading font-bold text-navy-500 text-lg mb-2">{p.title}</h3>
                <p className="text-navy-300/70 text-sm">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
