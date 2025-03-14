"use client";

import { cn } from "@/lib/utils";
import { apiReact } from "@/trpc/react";
import { CircleCheck, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import validator from "validator";

const emailSchema = z.string().refine(validator.isEmail);

export default function Footer() {
  const { mutate, isSuccess, isPending } =
    apiReact.user.subscribeToNewsletter.useMutation();
  const [email, setEmail] = useState("");

  const isButtonValid = useMemo(
    () => !isPending && emailSchema.safeParse(email).success,
    [email, isPending],
  );

  useEffect(() => {
    if (!isSuccess) return;

    setEmail("");
  }, [isSuccess]);

  return (
    <footer className="mt-24 border-t py-6 md:mt-48 lg:py-12">
      <div className="container flex flex-col-reverse items-center justify-between md:flex-row md:items-end">
        <div className="mt-8">
          <Link
            href="/"
            className="flex items-center justify-center md:justify-start"
          >
            <span className="text-xl font-bold text-blue-600">Postribute</span>
          </Link>
          <p className="text-muted-foreground mt-2 text-sm">
            © {new Date().getFullYear()} Postribute. All rights reserved.
          </p>
        </div>
        {/* <Link href="/" className="flex items-center"> */}
        {/*   <button className="bg-primary rounded-lg px-4 py-2 font-semibold text-white"> */}
        {/*     Get Started */}
        {/*   </button> */}
        {/* </Link> */}

        <div className="">
          <p className="text-center font-medium md:text-start">
            Get Best Practices
          </p>

          <div className="relative mt-3 flex h-max w-max items-center md:mt-6">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  mutate({ email });
                }
              }}
              className="bg-primary/20 placeholder:text-muted-foreground h-12 w-80 rounded-lg px-4 text-sm focus:outline-none"
            />

            <div className="absolute right-4 flex items-center justify-center">
              <button
                disabled={!isButtonValid}
                onClick={() => mutate({ email })}
                className="transition-opacity disabled:opacity-50"
              >
                <Send
                  className={cn(
                    "text-primary h-4 w-4 transition-opacity",
                    isSuccess && !email.length && "opacity-0",
                  )}
                />
              </button>
              <CircleCheck
                className={cn(
                  "text-primary absolute h-5 w-5 transition-opacity",
                  (!isSuccess || email.length) && "opacity-0",
                )}
              />
            </div>
          </div>

          <p className="text-muted-foreground mt-2 max-w-80 text-center text-sm md:mt-5 md:text-start">
            Get the best advice to deliver your content via joining our
            newsletter.
          </p>
        </div>
      </div>
    </footer>
  );
}
