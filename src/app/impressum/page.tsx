export default function ImpressumPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-6">
      <div className="pp-card rounded-[2rem] p-8 space-y-4 text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold">Legal Notice (Impressum)</h1>
        <p><strong>Platform:</strong> Learn German with AI</p>
        <p><strong>Created by:</strong> Sahil</p>
        <p>
          <strong>Contact:</strong>{" "}
          <a
            href="mailto:practicegerman24@gmail.com"
            className="text-emerald-500 font-semibold hover:underline"
          >
            practicegerman24@gmail.com
          </a>
        </p>
        <p className="text-slate-600 dark:text-slate-400">
          Learn German with AI is an independent, 100% free German exam preparation platform and is not affiliated with, sponsored by, or endorsed by Goethe-Institut, telc gGmbH, ÖSD, TestDaF-Institut, or BAMF.
        </p>
      </div>
    </div>
  );
}
