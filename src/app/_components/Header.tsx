"use client";

import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center">
          <span className="text-xl font-bold text-blue-600">AdDissolve</span>
        </Link>
        {/* <nav className="hidden items-center gap-6 md:flex"> */}
        {/*   <Link */}
        {/*     href="#testimonials" */}
        {/*     className="text-sm font-medium hover:text-blue-600" */}
        {/*   > */}
        {/*     Testimonials */}
        {/*   </Link> */}
        {/*   <Link */}
        {/*     href="#faqs" */}
        {/*     className="text-sm font-medium hover:text-blue-600" */}
        {/*   > */}
        {/*     FAQs */}
        {/*   </Link> */}
        {/* </nav> */}

        {session ? (
          <div className="flex items-center">
            {/* <Link */}
            {/*   href="/dashboard" */}
            {/*   className="text-primary mr-3 text-sm font-semibold" */}
            {/* > */}
            {/*   Dashboard */}
            {/* </Link> */}
            <div className="bg-primary flex h-8 w-8 items-center justify-center rounded-full text-white">
              {(session.user.name ?? session.user.email ?? "U")[0]}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>

            <Link href="/register">
              <Button>Register</Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
