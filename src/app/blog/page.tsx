'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCalendar, FaClock, FaFolder, FaSearch, FaArrowRight } from 'react-icons/fa';
import SectionHeader from '@/components/SectionHeader';

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  published: boolean;
}

const categories = ['All', 'NRI Taxation', 'Compliance', 'Startup', 'Tax Planning'];

const categoryColors: Record<string, string> = {
  'NRI Taxation': 'bg-teal-500/10 text-teal-500',
  'Compliance': 'bg-rose-300/10 text-rose-300',
  'Startup': 'bg-navy-400/10 text-navy-400',
  'Tax Planning': 'bg-gold-400/10 text-gold-500',
};

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => {
        setPosts(data.filter((p: BlogPost) => p.published));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = posts.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative gradient-hero pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 bg-white/10 border border-gold-400/20 rounded-full text-gold-400 text-xs font-semibold tracking-wider uppercase mb-6">
              Insights & Articles
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Knowledge <span className="gradient-text">Hub</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Expert insights on NRI taxation, compliance, financial planning, and the latest regulatory changes — by CA Poonam Pathak.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full"><path d="M0 60V30C360 0 720 0 1080 30C1260 45 1350 52.5 1440 60V60H0Z" fill="var(--color-cream-100)"/></svg>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="bg-cream-100 pt-8 pb-4">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:w-80">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-300/40" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-navy-500/10 rounded-xl text-navy-500 placeholder:text-navy-300/40 focus:outline-none focus:border-gold-400 transition-colors text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-navy-500 text-white'
                      : 'bg-white text-navy-400 hover:bg-navy-500/5 border border-navy-500/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="section-padding bg-cream-100 pt-8">
        <div className="max-w-5xl mx-auto">
          {loading ? (
            <div className="text-center py-20">
              <div className="w-10 h-10 border-4 border-gold-400/30 border-t-gold-400 rounded-full animate-spin mx-auto" />
              <p className="text-navy-300/60 mt-4 text-sm">Loading articles...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-navy-300/60 text-lg">No articles found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={`/blog/${post.slug}`} className="group block h-full">
                    <div className="bg-white rounded-2xl p-7 shadow-sm border border-navy-500/5 hover-lift h-full flex flex-col">
                      <div className="flex items-center gap-2 mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[post.category] || 'bg-navy-500/10 text-navy-400'}`}>
                          {post.category}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-navy-500 text-lg mb-3 leading-snug group-hover:text-gold-500 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-navy-300/70 text-sm leading-relaxed mb-5 flex-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-navy-300/50 pt-4 border-t border-navy-500/5">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1"><FaCalendar /> {new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                          <span className="flex items-center gap-1"><FaClock /> {post.readTime}</span>
                        </div>
                        <FaArrowRight className="text-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
