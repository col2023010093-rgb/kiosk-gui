import { useNavigate } from "react-router-dom";
import { Navbar, useAuth } from "@generick/shared";

interface PortalPlaceholderProps {
  title: string;
  note: string;
}

// Temporary landing page for each portal. It proves sign-in and role routing work;
// the real pages replace it one block at a time.
export default function PortalPlaceholder({ title, note }: PortalPlaceholderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <main className="min-h-screen bg-app px-6 py-8 text-ink">
      <div className="mx-auto max-w-3xl">
        <Navbar
          eyebrow="Health Monitoring Portal"
          title={title}
          subtitle={user ? `Signed in as ${user.fullName} (${user.role})` : undefined}
          actions={
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[38px] cursor-pointer rounded-[10px] border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary-deep"
            >
              Sign out
            </button>
          }
        />
        <div className="rounded-2xl border border-line bg-white p-6">
          <p className="text-muted">{note}</p>
        </div>
      </div>
    </main>
  );
}
