'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaEdit, FaTrash, FaEye, FaSave, FaTimes, FaLock, FaSignOutAlt } from 'react-icons/fa';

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

const ADMIN_PASSWORD = 'capoonam2024';
const categories = ['NRI Taxation', 'Compliance', 'Startup', 'Tax Planning', 'Financial Literacy', 'Corporate Governance'];

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function estimateReadTime(content: string): string {
  const words = content.split(/\s+/).length;
  const mins = Math.ceil(words / 200);
  return `${mins} min read`;
}

export default function AdminCMS() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const fetchPosts = useCallback(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(setPosts)
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (authenticated) fetchPosts();
  }, [authenticated, fetchPosts]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  const handleNew = () => {
    setEditing({
      slug: '',
      title: '',
      excerpt: '',
      content: '',
      category: categories[0],
      author: 'CA Poonam Pathak',
      date: new Date().toISOString().split('T')[0],
      readTime: '1 min read',
      published: false,
    });
    setIsNew(true);
    setPreview(false);
  };

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    const post = {
      ...editing,
      slug: editing.slug || slugify(editing.title),
      readTime: estimateReadTime(editing.content),
    };

    try {
      if (isNew) {
        await fetch('/api/blog', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(post),
        });
      } else {
        await fetch(`/api/blog/${post.slug}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(post),
        });
      }
      fetchPosts();
      setEditing(null);
      setIsNew(false);
    } catch (err) {
      console.error(err);
    }
    setSaving(false);
  };

  const handleDelete = async (slug: string) => {
    await fetch(`/api/blog/${slug}`, { method: 'DELETE' });
    fetchPosts();
    setDeleteConfirm(null);
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-10 shadow-2xl max-w-md w-full"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl bg-navy-500 flex items-center justify-center mx-auto mb-4">
              <FaLock className="text-gold-400 text-2xl" />
            </div>
            <h1 className="text-2xl font-heading font-bold text-navy-500">Blog Admin Panel</h1>
            <p className="text-navy-300/60 text-sm mt-1">Enter password to access the CMS</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setPasswordError(false); }}
              placeholder="Admin Password"
              className={`w-full px-4 py-4 border-2 rounded-xl text-center text-lg font-mono tracking-widest focus:outline-none transition-colors ${
                passwordError ? 'border-red-400 bg-red-50' : 'border-navy-500/10 focus:border-gold-400'
              }`}
            />
            {passwordError && <p className="text-red-500 text-sm text-center">Incorrect password</p>}
            <button
              type="submit"
              className="w-full py-4 bg-gold-400 text-navy-500 font-heading font-bold rounded-xl hover:bg-gold-300 transition-all text-lg"
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-100 pt-24">
      <div className="max-w-6xl mx-auto px-4 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold text-navy-500">Blog Admin</h1>
            <p className="text-navy-300/60 text-sm">Manage your blog posts</p>
          </div>
          <div className="flex gap-3">
            <button onClick={handleNew} className="flex items-center gap-2 px-5 py-3 bg-gold-400 text-navy-500 font-semibold rounded-xl hover:bg-gold-300 transition-all text-sm">
              <FaPlus /> New Post
            </button>
            <button onClick={() => setAuthenticated(false)} className="flex items-center gap-2 px-4 py-3 border border-navy-500/10 text-navy-400 rounded-xl hover:bg-navy-500/5 transition-all text-sm">
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>

        {/* Editor Modal */}
        <AnimatePresence>
          {editing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-navy-500/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20 px-4 overflow-y-auto"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl mb-20"
              >
                <div className="flex items-center justify-between p-6 border-b border-navy-500/10">
                  <h2 className="text-xl font-heading font-bold text-navy-500">
                    {isNew ? 'New Blog Post' : 'Edit Post'}
                  </h2>
                  <div className="flex gap-2">
                    <button onClick={() => setPreview(!preview)} className="flex items-center gap-1 px-4 py-2 border border-navy-500/10 text-navy-400 rounded-lg text-sm hover:bg-navy-500/5 transition-all">
                      <FaEye /> {preview ? 'Edit' : 'Preview'}
                    </button>
                    <button onClick={() => { setEditing(null); setIsNew(false); }} className="flex items-center gap-1 px-4 py-2 text-navy-400 rounded-lg text-sm hover:bg-red-50 hover:text-red-500 transition-all">
                      <FaTimes /> Cancel
                    </button>
                  </div>
                </div>

                {preview ? (
                  <div className="p-8">
                    <span className="inline-block px-3 py-1 bg-gold-400/10 text-gold-500 text-xs font-semibold rounded-full mb-3">{editing.category}</span>
                    <h1 className="text-3xl font-heading font-bold text-navy-500 mb-4">{editing.title}</h1>
                    <p className="text-navy-300/70 mb-6">{editing.excerpt}</p>
                    <div className="prose max-w-none text-navy-300/80" dangerouslySetInnerHTML={{ __html: editing.content.replace(/\n/g, '<br/>') }} />
                  </div>
                ) : (
                  <div className="p-6 space-y-5">
                    <div>
                      <label className="text-sm font-medium text-navy-500 mb-1 block">Title</label>
                      <input
                        value={editing.title}
                        onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                        className="w-full px-4 py-3 border border-navy-500/10 rounded-xl focus:outline-none focus:border-gold-400 transition-colors"
                        placeholder="Post title..."
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-navy-500 mb-1 block">Category</label>
                        <select
                          value={editing.category}
                          onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                          className="w-full px-4 py-3 border border-navy-500/10 rounded-xl focus:outline-none focus:border-gold-400 appearance-none"
                        >
                          {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-navy-500 mb-1 block">Date</label>
                        <input
                          type="date"
                          value={editing.date}
                          onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                          className="w-full px-4 py-3 border border-navy-500/10 rounded-xl focus:outline-none focus:border-gold-400"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-navy-500 mb-1 block">Excerpt</label>
                      <textarea
                        value={editing.excerpt}
                        onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                        rows={2}
                        className="w-full px-4 py-3 border border-navy-500/10 rounded-xl focus:outline-none focus:border-gold-400 resize-none"
                        placeholder="Short description..."
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-navy-500 mb-1 block">Content (Markdown)</label>
                      <textarea
                        value={editing.content}
                        onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                        rows={16}
                        className="w-full px-4 py-3 border border-navy-500/10 rounded-xl focus:outline-none focus:border-gold-400 resize-none font-mono text-sm"
                        placeholder="Write your post content here... Use Markdown for formatting."
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="text-sm font-medium text-navy-500">Status:</label>
                      <button
                        onClick={() => setEditing({ ...editing, published: !editing.published })}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          editing.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {editing.published ? '✓ Published' : '○ Draft'}
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-3 p-6 border-t border-navy-500/10">
                  <button
                    onClick={() => { setEditing(null); setIsNew(false); }}
                    className="px-6 py-3 border border-navy-500/10 text-navy-400 rounded-xl hover:bg-navy-500/5 transition-all text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving || !editing.title || !editing.content}
                    className="flex items-center gap-2 px-6 py-3 bg-gold-400 text-navy-500 font-semibold rounded-xl hover:bg-gold-300 transition-all text-sm disabled:opacity-50"
                  >
                    <FaSave /> {saving ? 'Saving...' : 'Save Post'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Posts List */}
        <div className="space-y-4">
          {posts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-navy-500/5">
              <p className="text-navy-300/60 text-lg mb-4">No blog posts yet.</p>
              <button onClick={handleNew} className="text-gold-500 font-semibold hover:text-gold-400 transition-colors">
                Create your first post →
              </button>
            </div>
          ) : (
            posts.map((post) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-navy-500/5 flex items-center justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      post.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                    <span className="text-navy-300/40 text-xs">{post.category}</span>
                  </div>
                  <h3 className="font-heading font-bold text-navy-500 truncate">{post.title}</h3>
                  <p className="text-navy-300/60 text-sm truncate">{post.excerpt}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => { setEditing(post); setIsNew(false); setPreview(false); }}
                    className="w-9 h-9 rounded-lg bg-navy-500/5 flex items-center justify-center text-navy-400 hover:bg-gold-400/10 hover:text-gold-500 transition-all text-sm"
                    title="Edit"
                  >
                    <FaEdit />
                  </button>
                  {deleteConfirm === post.slug ? (
                    <div className="flex gap-1">
                      <button onClick={() => handleDelete(post.slug)} className="px-3 py-2 bg-red-500 text-white rounded-lg text-xs font-bold">Delete</button>
                      <button onClick={() => setDeleteConfirm(null)} className="px-3 py-2 bg-navy-500/5 text-navy-400 rounded-lg text-xs">Cancel</button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirm(post.slug)}
                      className="w-9 h-9 rounded-lg bg-navy-500/5 flex items-center justify-center text-navy-400 hover:bg-red-50 hover:text-red-500 transition-all text-sm"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
