/** Visible only in development and /preview. Tells the owner what real content belongs here. */
export function SetupNote({ show, children }: { show: boolean; children: React.ReactNode }) {
  if (!show) return null;
  return (
    <p className="prose-width rounded-2xl border border-dashed border-ink/30 px-5 py-4 text-sm leading-relaxed text-muted">
      <strong className="font-semibold text-ink">Not shown on the live site yet.</strong> {children}
    </p>
  );
}
