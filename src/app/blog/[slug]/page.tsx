'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCalendar, FaClock, FaFolder, FaArrowLeft, FaLinkedinIn, FaFacebookF, FaTwitter } from 'react-icons/fa';

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  published: boolean;
}

function renderMarkdown(md: string): string {
  let html = md;
  html = html.replace(/^### (.*$)/gm, '<h3 class="text-xl font-heading font-bold text-navy-500 mt-8 mb-3">$1</h3>');
  html = html.replace(/^## (.*$)/gm, '<h2 class="text-2xl font-heading font-bold text-navy-500 mt-10 mb-4">$1</h2>');
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="text-navy-500 font-semibold">$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(/^\d+\.\s(.*$)/gm, '<li class="ml-6 list-decimal text-navy-300/80 mb-1">$1</li>');
  html = html.replace(/^-\s(.*$)/gm, '<li class="ml-6 list-disc text-navy-300/80 mb-1">$1</li>');
  html = html.replace(/\n\n/g, '</p><p class="text-navy-300/80 leading-relaxed mb-4">');
  html = '<p class="text-navy-300/80 leading-relaxed mb-4">' + html + '</p>';
  return html;
}

export default function BlogPost() {
  const params = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.slug) {
      fetch(`/api/blog/${params.slug}`)
        .then(res => {
          if (!res.ok) throw new Error('Not found');
          return res.json();
        })
        .then(data => { setPost(data); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [params.slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-100 pt-20">
        <div className="w-10 h-10 border-4 border-gold-400/30 border-t-gold-400 rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream-100 pt-20 px-4">
        <h1 className="text-4xl font-heading font-bold text-navy-500 mb-4">Article Not Found</h1>
        <p className="text-navy-300/70 mb-6">The article you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/blog" className="text-gold-500 font-semibold hover:text-gold-400 transition-colors">← Back to Blog</Link>
      </div>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <>
      {/* Header */}
      <section className="relative gradient-hero pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Link href="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
              <FaArrowLeft className="text-xs" /> Back to Blog
            </Link>
            <span className="inline-block px-3 py-1 bg-white/10 border border-gold-400/20 rounded-full text-gold-400 text-xs font-semibold mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/50 text-sm">
              <span className="flex items-center gap-1"><FaCalendar /> {new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span className="flex items-center gap-1"><FaClock /> {post.readTime}</span>
              <span className="flex items-center gap-1"><FaFolder /> {post.category}</span>
              <span>By {post.author}</span>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full"><path d="M0 60V30C360 0 720 0 1080 30C1260 45 1350 52.5 1440 60V60H0Z" fill="var(--color-cream-100)"/></svg>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-3xl mx-auto">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-navy-500/5"
          >
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
            />
          </motion.article>

          {/* Share */}
          <div className="mt-8 flex items-center justify-between">
            <Link href="/blog" className="text-gold-500 font-semibold hover:text-gold-400 transition-colors flex items-center gap-2">
              <FaArrowLeft className="text-xs" /> More Articles
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-navy-300/60 text-sm">Share:</span>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-navy-500/5 flex items-center justify-center text-navy-400 hover:bg-navy-500 hover:text-white transition-all text-sm">
                <FaLinkedinIn />
              </a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-navy-500/5 flex items-center justify-center text-navy-400 hover:bg-navy-500 hover:text-white transition-all text-sm">
                <FaFacebookF />
              </a>
              <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${post.title}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-navy-500/5 flex items-center justify-center text-navy-400 hover:bg-navy-500 hover:text-white transition-all text-sm">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
