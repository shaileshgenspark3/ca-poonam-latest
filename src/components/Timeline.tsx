'use client';

import { motion } from 'framer-motion';

const milestones = [
  {
    year: 'Early Years',
    title: 'Roots of Resilience',
    description: 'Born in Bharatana, a small town in Uttar Pradesh, as one of five sisters in a farmer\'s family. Faced societal discrimination but developed an unshakable determination to become financially independent.',
  },
  {
    year: '2008',
    title: 'Against All Odds',
    description: 'Convinced her father to allow her to attend co-ed school for intermediate studies. Was the only girl among 63 boys — faced bullying but emerged with flying colors.',
  },
  {
    year: '2010',
    title: 'The CA Dream Begins',
    description: 'After learning about the CA profession from a teacher, secretly began preparing for CPT while working at a CA firm. Topped her class tests consistently.',
  },
  {
    year: '2014',
    title: 'Cleared IPCC',
    description: 'Successfully cleared the Intermediate (IPCC) exams and secured articleship at a prestigious CA firm in India, gaining hands-on professional experience.',
  },
  {
    year: 'July 2017',
    title: 'Became a Chartered Accountant',
    description: 'Cleared the final CA examination at the age of 29, becoming the first female Chartered Accountant from her hometown — a watershed moment that changed perceptions back home.',
  },
  {
    year: 'Dec 2017',
    title: 'Founded Her Firm',
    description: 'Launched "Poonam Pathak & Associates" in Navi Mumbai while three months pregnant. Built the practice from scratch, without any inherited client base.',
  },
  {
    year: '2019-2022',
    title: 'ICAI Leadership',
    description: 'Served as Managing Committee Member of the Navi Mumbai Branch of ICAI. Contributed to member engagement, student development, and created platforms for young CAs.',
  },
  {
    year: '2023',
    title: 'Josh Talks Speaker',
    description: 'Invited to speak at Josh Talks Hindi, sharing her inspiring journey of resilience, self-belief, and breaking barriers — the video garnered widespread recognition.',
  },
  {
    year: '2024',
    title: 'National Recognition',
    description: 'Named among the Top 40 FinFluencers of the Year by FTLD, ICAI. Received the Star Women Award and GEM of CA Profession from WIRC of ICAI.',
  },
  {
    year: 'Today',
    title: 'Thought Leader & Authority',
    description: 'Published author (POSH Handbook), IICA Qualified Independent Director, and a trusted advisor to corporates, NRIs, and entrepreneurs across India.',
  },
];

export default function Timeline() {
  return (
    <div className="relative">
      {/* Center line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold-400/50 via-gold-400/20 to-transparent hidden md:block" />
      <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-gold-400/50 via-gold-400/20 to-transparent md:hidden" />

      <div className="space-y-8 md:space-y-12">
        {milestones.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`relative flex items-start gap-6 md:gap-0 ${
              i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
          >
            {/* Dot */}
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold-400 border-4 border-cream-100 z-10 shadow-lg shadow-gold-400/30" />

            {/* Content */}
            <div className={`ml-14 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
              <span className="inline-block px-3 py-1 bg-gold-400/10 text-gold-500 text-xs font-bold rounded-full mb-2 font-heading">
                {m.year}
              </span>
              <h3 className="text-lg font-heading font-bold text-navy-500 mb-2">{m.title}</h3>
              <p className="text-navy-300/70 text-sm leading-relaxed">{m.description}</p>
            </div>

            {/* Spacer for opposite side */}
            <div className="hidden md:block md:w-[45%]" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
