import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug) ?? BLOG_POSTS[0];
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="max-w-[960px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to all guides
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1">
            {post.category}
          </span>
          <span className="text-slate-500 dark:text-slate-400">{post.publishedAt}</span>
          <span className="text-slate-500 dark:text-slate-400">· {post.readTime}</span>
          <span className="text-slate-500 dark:text-slate-400">· {post.author}</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
          {post.title}
        </h1>
        <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5 text-sm leading-relaxed">
          {post.introCallout}
        </div>
      </header>

      {post.sections.map((sec) => (
        <section key={sec.heading} className="pp-card rounded-3xl p-7 space-y-4">
          <h2 className="font-display font-bold text-2xl">{sec.heading}</h2>
          {sec.paragraphs.map((p, i) => (
            <p key={i} className="text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {p}
            </p>
          ))}
          {sec.bullets && (
            <ul className="list-disc pl-5 text-sm space-y-1.5 text-slate-700 dark:text-slate-300">
              {sec.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          )}
          {sec.table && (
            <div className="overflow-x-auto pt-2">
              <table className="w-full text-sm text-left">
                <thead className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500 dark:text-slate-400">
                  <tr>
                    {sec.table.headers.map((h) => (
                      <th key={h} className="py-2 pr-4">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {sec.table.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci} className="py-2.5 pr-4">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {sec.proTip && (
            <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-4 text-sm flex gap-2.5">
              <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <p><strong>Pro Tip:</strong> {sec.proTip}</p>
            </div>
          )}
        </section>
      ))}

      {post.templates && (
        <section className="space-y-3">
          {post.templates.map((tpl) => (
            <div key={tpl.label} className="pp-card rounded-3xl p-6 space-y-2">
              <p className="font-mono text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400">Template · {tpl.label}</p>
              <pre className="text-sm whitespace-pre-wrap font-sans bg-slate-50 dark:bg-[#060913]/85 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                {tpl.text}
              </pre>
            </div>
          ))}
        </section>
      )}

      {/* Common Mistakes & Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="pp-card rounded-3xl p-6 space-y-3">
          <h3 className="font-display font-bold text-lg flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" /> Common Mistakes
          </h3>
          {post.mistakes.map((m) => (
            <div key={m.title} className="text-sm space-y-0.5">
              <p className="font-bold">{m.title}</p>
              <p className="text-slate-600 dark:text-slate-400 text-xs">{m.fix}</p>
            </div>
          ))}
        </div>

        <div className="pp-card rounded-3xl p-6 space-y-3">
          <h3 className="font-display font-bold text-lg flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" /> Exam Week Checklist
          </h3>
          <ul className="space-y-2 text-sm">
            {post.checklist.map((c) => (
              <li key={c} className="flex gap-2">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Practice CTA */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-slate-950 p-7 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <h3 className="font-display font-bold text-xl">Ready to put this guide into practice?</h3>
          <p className="text-sm text-slate-900">Jump straight into timed drills and free interactive samples.</p>
        </div>
        <Link
          href={post.practiceHref}
          className="rounded-full bg-slate-950 text-white px-6 py-2.5 text-sm font-bold hover:opacity-90"
        >
          {post.practiceLabel} →
        </Link>
      </div>

      {/* Related Articles */}
      <section className="space-y-4 pt-4">
        <h3 className="font-display font-bold text-xl">Related Guides</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {related.map((r) => (
            <Link key={r.slug} href={`/blog/${r.slug}`} className="pp-card rounded-2xl p-4 space-y-1 hover:border-emerald-500/60">
              <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">{r.category}</span>
              <p className="font-bold text-sm">{r.title}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
