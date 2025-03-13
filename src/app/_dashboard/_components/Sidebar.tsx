"use client";

import { Home, LineChart, LogOut, Settings, Users } from "lucide-react";
import { signOut } from "next-auth/react";
import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="bg-background hidden w-64 flex-col border-r p-4 md:flex">
      <Link href="/dashboard" className="w-max text-xl font-bold text-blue-600">
        Postribute
      </Link>

      <nav className="mt-8 flex flex-1 flex-col items-center justify-between space-y-4">
        <Link
          href="#"
          className="flex w-full items-center gap-3 rounded-md bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600"
        >
          <Home className="h-4 w-4" />
          Dashboard
        </Link>

        {/* <button */}
        {/*   onClick={() => signOut()} */}
        {/*   className="text-muted-foreground flex items-center gap-1 rounded-md text-sm font-medium" */}
        {/* > */}
        {/*   <LogOut className="h-4 w-4" /> */}
        {/*   Sign out */}
        {/* </button> */}

        {/* <Link */}
        {/*   href="#" */}
        {/*   className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium" */}
        {/* > */}
        {/*   <LineChart className="h-4 w-4" /> */}
        {/*   Analytics */}
        {/* </Link> */}
        {/* <Link */}
        {/*   href="#" */}
        {/*   className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium" */}
        {/* > */}
        {/*   <Users className="h-4 w-4" /> */}
        {/*   Audience */}
        {/* </Link> */}
        {/**/}
        {/* <Link */}
        {/*   href="#" */}
        {/*   className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium" */}
        {/* > */}
        {/*   <svg */}
        {/*     className="h-4 w-4" */}
        {/*     viewBox="0 0 24 24" */}
        {/*     fill="none" */}
        {/*     stroke="currentColor" */}
        {/*     strokeWidth="2" */}
        {/*   > */}
        {/*     <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /> */}
        {/*   </svg> */}
        {/*   Posts */}
        {/* </Link> */}
        {/* <Link */}
        {/*   href="#" */}
        {/*   className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium" */}
        {/* > */}
        {/*   <svg */}
        {/*     className="h-4 w-4" */}
        {/*     viewBox="0 0 24 24" */}
        {/*     fill="none" */}
        {/*     stroke="currentColor" */}
        {/*     strokeWidth="2" */}
        {/*   > */}
        {/*     <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /> */}
        {/*   </svg> */}
        {/*   Performance */}
        {/* </Link> */}
        {/**/}
        {/* <Link */}
        {/*   href="#" */}
        {/*   className="text-muted-foreground hover:bg-muted hover:text-foreground flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium" */}
        {/* > */}
        {/*   <Settings className="h-4 w-4" /> */}
        {/*   Settings */}
        {/* </Link> */}
      </nav>
    </div>
  );
}
