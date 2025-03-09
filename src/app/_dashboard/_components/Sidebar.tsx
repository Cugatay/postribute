import { Home, LineChart, Settings, Users } from "lucide-react";
import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="bg-background hidden w-64 flex-col border-r p-4 md:flex">
      <div className="flex items-center gap-2 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
          <span className="font-semibold">S</span>
        </div>
        <h1 className="text-xl font-bold text-blue-600">SharePulse</h1>
      </div>

      <nav className="mt-8 space-y-6">
        <div>
          <h2 className="text-muted-foreground mb-2 text-xs font-semibold uppercase">
            Main
          </h2>
          <div className="space-y-1">
            <Link
              href="#"
              className="flex items-center gap-3 rounded-md bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600"
            >
              <Home className="h-4 w-4" />
              Dashboard
            </Link>
            <Link
              href="#"
              className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium"
            >
              <LineChart className="h-4 w-4" />
              Analytics
            </Link>
            <Link
              href="#"
              className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium"
            >
              <Users className="h-4 w-4" />
              Audience
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-muted-foreground mb-2 text-xs font-semibold uppercase">
            Content
          </h2>
          <div className="space-y-1">
            <Link
              href="#"
              className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Posts
            </Link>
            <Link
              href="#"
              className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Performance
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-muted-foreground mb-2 text-xs font-semibold uppercase">
            Settings
          </h2>
          <div className="space-y-1">
            <Link
              href="#"
              className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium"
            >
              <Settings className="h-4 w-4" />
              Settings
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
