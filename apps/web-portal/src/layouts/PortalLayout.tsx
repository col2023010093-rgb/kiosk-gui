import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@generick/shared";
import Sidebar from "../components/Sidebar";

// Shared frame for the patient, staff and admin portals: sidebar + sign-out + page area.
// The sidebar and header are hidden when printing.
export default function PortalLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="flex min-h-screen bg-app text-ink">
      <div className="flex print:hidden">
        <Sidebar />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex justify-end border-b border-line bg-white px-8 py-3 print:hidden">
          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[38px] cursor-pointer rounded-[10px] border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary-deep"
          >
            Sign out
          </button>
        </header>
        <main className="min-w-0 flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
