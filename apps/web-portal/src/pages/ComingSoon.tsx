import { Navbar } from "@generick/shared";

// Shown for sidebar items whose page has not been moved to the new portal yet.
export default function ComingSoon({ title }: { title: string }) {
  return (
    <div>
      <Navbar eyebrow="Coming soon" title={title} subtitle="This page is being moved to the new portal." />
      <div className="rounded-2xl border border-line bg-white p-6 text-muted">Not available yet.</div>
    </div>
  );
}
