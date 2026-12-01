import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog";

export default function BlogIndexPage() {
  const featured = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];
  const rest = BLOG_POSTS.filter((p) => p.slug !== featured.slug);

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="pp-card rounded-[2rem] p-8 md:p-10 flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-extrabold uppercase">
            LEARN GERMAN WITH AI EXAM BLOG
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            German Exam Guides & Study Strategies
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
            In-depth exam blueprints, timing tables, Redemittel checklists, and common mistake guides for Goethe, TELC, ÖSD, DTZ, and TestDaF.
          </p>
        </div>
        <div className="rounded-3xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 px-6 py-4 text-sm">
          <p className="font-extrabold text-2xl text-emerald-700 dark:text-emerald-400">{BLOG_POSTS.length} Guides</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Goethe · TELC · ÖSD · DTZ · TestDaF</p>
        </div>
      </div>

      {/* Featured Guide */}
      <Link
        href={`/blog/${featured.slug}`}
        className="block pp-card rounded-[2rem] p-8 border-2 border-emerald-500/35 hover:-translate-y-1 transition-transform space-y-3"
      >
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <span className="rounded-full bg-emerald-500 text-slate-950 px-3 py-0.5">FEATURED</span>
          <span className="text-emerald-700 dark:text-emerald-400">{featured.category}</span>
          <span className="text-slate-500 dark:text-slate-400">{featured.readTime}</span>
        </div>
        <h2 className="font-display font-extrabold text-2xl md:text-3xl">{featured.title}</h2>
        <p className="text-slate-600 dark:text-slate-300 max-w-3xl">{featured.excerpt}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {featured.tags.map((tag) => (
            <span key={tag} className="text-xs text-slate-500 dark:text-slate-400 font-medium">{tag}</span>
          ))}
        </div>
      </Link>

      {/* All Guides */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rest.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="pp-card rounded-3xl p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-emerald-700 dark:text-emerald-400">{post.category}</span>
                <span className="text-slate-500 dark:text-slate-400">{post.readTime}</span>
              </div>
              <h3 className="font-display font-bold text-xl">{post.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{post.excerpt}</p>
            </div>
            <span className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">Read guide →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
