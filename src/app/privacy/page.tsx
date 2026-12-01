export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-6">
      <div className="pp-card rounded-[2rem] p-8 space-y-4 text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
        <p>
          We process account data (name, email, learning progress, mock exam scores, and notebook entries) exclusively to provide your Learn German with AI learning experience via Supabase (GDPR-compliant storage and Row-Level Security).
        </p>
        <p>
          Optional AI coaching prompts sent to Frau Weber are processed via Google Gemini APIs when configured. Learn German with AI is completely free and does not collect or store payment card details.
        </p>
        <p>
          You may request account export or deletion at any time by contacting{" "}
          <a href="mailto:practicegerman24@gmail.com" className="text-emerald-500 font-semibold hover:underline">
            practicegerman24@gmail.com
          </a>.
        </p>
      </div>
    </div>
  );
}
