"use client";

import { Bell, Menu, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { apiReact } from "@/trpc/react";
import UserNav from "./UserNav";

export default function DashboardHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b px-2 lg:px-6">
      <div className="flex items-center md:hidden">
        {/* <Button variant="ghost" size="icon"> */}
        {/*   <Menu className="h-5 w-5" /> */}
        {/* </Button> */}
        <Link href="/dashboard" className="text-xl font-bold text-blue-600">
          Postribute
        </Link>
      </div>

      <div></div>
      {/* <div className="hidden md:flex md:flex-1 md:items-center md:gap-4"> */}
      {/*   <div className="relative w-full max-w-md"> */}
      {/*     <Search className="text-muted-foreground absolute left-2.5 top-2.5 h-4 w-4" /> */}
      {/*     <Input */}
      {/*       type="search" */}
      {/*       placeholder="Search..." */}
      {/*       className="bg-muted w-full pl-8 md:w-[300px] lg:w-[400px]" */}
      {/*     /> */}
      {/*   </div> */}
      {/* </div> */}

      <UserNav />

      {/* <div className="flex items-center gap-2"> */}
      {/*   <div className="text-right"> */}
      {/*     <p className="text-sm font-semibold"> */}
      {/*       {session?.user.name ?? session?.user.email} */}
      {/*     </p> */}
      {/*     <p className="text-muted-foreground text-xs font-medium"> */}
      {/*       Credit: ${credit ?? "..."} */}
      {/*     </p> */}
      {/*   </div> */}
      {/**/}
      {/*   <div className="bg-primary flex h-8 w-8 items-center justify-center rounded-full text-sm text-white"> */}
      {/*     {(session?.user.name ?? session?.user.email ?? "")[0]} */}
      {/*   </div> */}
      {/* </div> */}
    </header>
  );
}
