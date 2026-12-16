import { Link } from 'wouter';
import { trimDescription } from '@/data/blogMetaRule';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { blogPosts, groupLabels, articleTypeLabels, type BlogPost } from '@/data/blogPosts';
import { useTheme } from '@/contexts/ThemeContext';
import { PageHero } from '@/components/site/ui';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

function PostCard({ post }: { post: BlogPost }) {
  const { isDark } = useTheme();
  return (
    <Link href={`/blog/${post.slug}`}>
      <motion.article
        initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
        className="group cursor-pointer rounded-2xl overflow-hidden border transition-all hover:-translate-y-1 hover:shadow-xl"
        style={{
          background: isDark ? 'rgba(255,255,255,0.03)' : '#FFFFFF',
          borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(37,99,235,0.1)',
        }}
      >
        <div className="p-6">
          <div className="flex items-center gap-2 flex-wrap mb-3">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ background: isDark ? 'rgba(59,130,246,0.15)' : '#EFF6FF', color: isDark ? '#93C5FD' : '#2563EB' }}>
              {groupLabels[post.targetGroup] ?? post.targetGroup}
            </span>
            <span className="text-xs" style={{ color: isDark ? '#475569' : '#94A3B8' }}>
              {articleTypeLabels[post.articleType]}
            </span>
          </div>
          <h2 className="font-bold text-base leading-snug mb-2 group-hover:text-blue-500 transition-colors line-clamp-2"
            style={{ color: isDark ? '#F1F5F9' : '#0A0B0F' }}>
            {post.title}
          </h2>
          <p className="text-sm line-clamp-2 mb-4" style={{ color: isDark ? '#64748B' : '#64748B' }}>
            {trimDescription(post.metaDescription)}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs" style={{ color: isDark ? '#475569' : '#94A3B8' }}>
              <Clock size={12} />
              <span>{post.readTime}</span>
              <span className="mx-1">·</span>
              <span>{new Date(post.publishDate).toLocaleDateString('en-BD', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <span className="text-blue-500 text-xs font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
              Read <ArrowRight size={12} />
            </span>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}

export default function Blog() {
  const guides = blogPosts.filter((p) => p.articleType === 'guide');
  const archive = blogPosts.filter((p) => p.articleType !== 'guide');
  return (
    <>
      <PageHero
        eyebrow="Guides"
        title="Practical AI guides for business teams."
        lead="Plain-language guides on assessing, building and running AI workflows: what to check, what to avoid and how to decide."
      />
      <section className="bg-paper py-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-6 sm:grid-cols-2 md:px-10 lg:grid-cols-3">
          {guides.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
      <section className="bg-paper pb-20">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">Earlier notes</h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
            Articles written for an earlier stage of SYSmoAI. Some describe offers and tools that have since changed.
          </p>
        </div>
        <div className="mx-auto mt-8 grid max-w-[1200px] grid-cols-1 gap-6 px-6 sm:grid-cols-2 md:px-10 lg:grid-cols-3">
          {archive.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}
