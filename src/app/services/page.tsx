'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaShieldAlt, FaFileInvoiceDollar, FaBalanceScale, FaRocket,
  FaSearch, FaFileAlt, FaChartLine, FaHandshake, FaGavel, FaUserTie,
  FaBuilding, FaGlobe, FaCheckCircle, FaArrowRight
} from 'react-icons/fa';
import SectionHeader from '@/components/SectionHeader';

const serviceCategories = [
  {
    id: 'audit',
    icon: FaShieldAlt,
    title: 'Audit & Assurance',
    tagline: 'Ensuring accuracy, compliance, and trust in financial reporting.',
    color: 'from-teal-500 to-teal-400',
    services: [
      { icon: FaSearch, name: 'Statutory Audit', desc: 'Comprehensive statutory audits ensuring compliance with the Companies Act and applicable standards.' },
      { icon: FaFileAlt, name: 'Tax Audit', desc: 'Thorough tax audits under Section 44AB to optimize your tax position and ensure compliance.' },
      { icon: FaChartLine, name: 'Internal Audit', desc: 'Risk-based internal audits identifying process gaps and strengthening internal controls.' },
      { icon: FaHandshake, name: 'Peer Review Auditor', desc: 'As an ICAI-certified Peer Reviewer, providing quality assurance reviews of audit engagements.' },
    ],
  },
  {
    id: 'taxation',
    icon: FaFileInvoiceDollar,
    title: 'Taxation',
    tagline: 'Strategic tax planning for individuals, NRIs, and corporates.',
    color: 'from-gold-400 to-gold-300',
    services: [
      { icon: FaFileAlt, name: 'Income Tax', desc: 'End-to-end income tax planning, filing, assessment support, and representation before authorities.' },
      { icon: FaGlobe, name: 'NRI Taxation (Specialist)', desc: 'Deep expertise in cross-border taxation, DTAA benefits, FEMA compliance, and repatriation strategies for NRIs.' },
      { icon: FaChartLine, name: 'Capital Gains Tax Planning', desc: 'Strategic planning for property sales, stock transactions, and investment portfolio tax optimization.' },
      { icon: FaBuilding, name: 'Corporate Tax', desc: 'Corporate tax planning, transfer pricing documentation, and advance tax management for businesses.' },
    ],
  },
  {
    id: 'compliance',
    icon: FaBalanceScale,
    title: 'Corporate Compliance',
    tagline: 'Navigating complex regulatory frameworks with confidence.',
    color: 'from-rose-300 to-rose-200',
    services: [
      { icon: FaGavel, name: 'Company Law', desc: 'Full-spectrum Company Law compliance — board meetings, annual filings, ROC compliance, and corporate governance.' },
      { icon: FaUserTie, name: 'POSH Compliance', desc: 'End-to-end POSH implementation: policy drafting, ICC formation, training, and annual reporting. Published handbook author.' },
      { icon: FaBuilding, name: 'LLP Compliance', desc: 'LLP registration, annual filing, partner changes, and ongoing regulatory compliance management.' },
      { icon: FaShieldAlt, name: 'Independent Director Services', desc: 'IICA Qualified Independent Director providing strategic oversight, governance, and compliance expertise to boards.' },
    ],
  },
  {
    id: 'startup',
    icon: FaRocket,
    title: 'Startup & Business Services',
    tagline: 'From registration to growth — fueling your business journey.',
    color: 'from-navy-400 to-navy-300',
    services: [
      { icon: FaBuilding, name: 'Company Registration', desc: 'Pvt Ltd, LLP, OPC, Partnership, Proprietorship registrations with PAN, TAN, and all necessary setup.' },
      { icon: FaFileAlt, name: 'GST Services', desc: 'GST registration, monthly/quarterly return filing, audit, assessment support, and compliance management.' },
      { icon: FaGavel, name: 'MCA & ROC Compliance', desc: 'Annual filings, director KYC, charges registration, and event-based compliance with the MCA.' },
      { icon: FaChartLine, name: 'Financial Goal Planning', desc: 'NSE Academy certified Financial Goal Planner. Comprehensive wealth planning and investment strategy advisory.' },
    ],
  },
];

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="relative gradient-hero pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 bg-white/10 border border-gold-400/20 rounded-full text-gold-400 text-xs font-semibold tracking-wider uppercase mb-6">
              Professional Services
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Comprehensive <span className="gradient-text">Financial Solutions</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
              From audit and taxation to corporate compliance and startup services — delivering expert guidance backed by 8+ years of experience and a commitment to excellence.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full"><path d="M0 60V30C360 0 720 0 1080 30C1260 45 1350 52.5 1440 60V60H0Z" fill="var(--color-cream-100)"/></svg>
        </div>
      </section>

      {/* Service Categories */}
      {serviceCategories.map((cat, ci) => (
        <section
          key={cat.id}
          id={cat.id}
          className={`section-padding ${ci % 2 === 0 ? 'bg-cream-100' : 'bg-cream-50'}`}
        >
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white text-2xl shadow-lg shrink-0`}>
                <cat.icon />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-navy-500">{cat.title}</h2>
                <p className="text-navy-300/60 mt-1">{cat.tagline}</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {cat.services.map((s, si) => (
                <motion.div
                  key={si}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: si * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-navy-500/5 hover-lift group"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center text-white text-sm shrink-0 shadow`}>
                      <s.icon />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-navy-500 text-base mb-2">{s.name}</h3>
                      <p className="text-navy-300/70 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Why Choose Me */}
      <section className="section-padding bg-navy-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-5xl mx-auto relative z-10">
          <SectionHeader badge="Why Choose Me" title="The CA Poonam Pathak Difference" light />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Deep Expertise', desc: '8+ years of hands-on experience across audit, taxation, and compliance.' },
              { title: 'NRI Specialist', desc: 'Recognized expert in cross-border taxation and NRI financial planning.' },
              { title: 'Board-Level Insight', desc: 'IICA Qualified Independent Director with governance expertise.' },
              { title: 'Published Author', desc: 'POSH Handbook author — deep domain knowledge in compliance.' },
              { title: 'Recognized Leader', desc: 'Top 40 FinFluencer, Star Women Award, GEM of CA Profession.' },
              { title: 'Personal Touch', desc: 'Every client gets direct access and personalized attention.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-6 hover:bg-white/10 transition-colors"
              >
                <FaCheckCircle className="text-gold-400 text-lg mb-3" />
                <h3 className="text-white font-heading font-bold mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy-500 mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-navy-300/70 text-lg mb-8">
              Let&apos;s discuss how I can help you navigate your financial and compliance needs with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-400 text-navy-500 font-heading font-bold rounded-xl hover:bg-gold-300 transition-all hover:shadow-xl hover:shadow-gold-400/25 text-base"
              >
                Book a Consultation <FaArrowRight className="text-sm" />
              </Link>
              <a
                href="tel:+917506665063"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-navy-500/20 text-navy-500 font-heading font-semibold rounded-xl hover:bg-navy-500/5 transition-all text-base"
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
