"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRef, useState } from "react";
import { signIn /* useSession */ } from "next-auth/react";
import GoogleTrack from "@/components/GoogleTrack";

export default function LoginPage() {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // const { data: session } = useSession();

  return (
    <div className="flex min-h-screen w-full">
      <GoogleTrack eventName="login-entered" />

      <div className="flex w-full flex-col justify-center px-4 lg:w-1/2 lg:px-12">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-6">
            <Link href="/" className="text-primary text-2xl font-bold">
              Postribute
            </Link>
          </div>

          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setIsLoading(true);
              try {
                const res = await signIn("credentials", {
                  email: emailRef.current?.value,
                  password: passwordRef.current?.value,
                  redirectTo: "/dashboard",
                });

                if (res?.error) {
                  passwordRef.current!.value = "";
                  setError("Invalid email or password");
                }
              } catch {
                console.log("error");
              }
              setIsLoading(false);
            }}
            className="mt-4"
          >
            <div className="mt-4 space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                ref={emailRef}
                placeholder="john@example.com"
                className="rounded-xl border-gray-200 py-5"
              />
            </div>

            <div className="mt-4 space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  min={8}
                  type={isPasswordHidden ? "password" : "text"}
                  ref={passwordRef}
                  placeholder="•••"
                  className="rounded-xl border-gray-200 py-5"
                />
                <button
                  type="button"
                  onClick={() => setIsPasswordHidden(!isPasswordHidden)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500"
                >
                  {isPasswordHidden ? "Show" : "Hide"}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="bg-primary mt-6 w-full rounded-xl py-6 text-white hover:bg-blue-700"
            >
              Sign In
            </Button>
          </form>

          <div className="my-6 flex items-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="mx-4 flex-shrink text-sm text-gray-400">
              or continue with
            </span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <Button
            variant="outline"
            onClick={() => signIn("google", { redirectTo: "/dashboard" })}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 py-6"
          >
            <Image
              src="/icons/google.svg"
              alt="google"
              width={20}
              height={20}
            />
            <span className="font-semibold">Google</span>
          </Button>

          <p className="mt-8 text-center text-sm font-semibold text-red-500">
            {error}
          </p>

          <p className="mt-4 text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-blue-600 hover:underline"
            >
              Sign up
            </Link>
          </p>

          {/* <div className="mt-8 flex justify-between text-xs text-gray-500"> */}
          {/*   <Link href="/terms" className="hover:underline"> */}
          {/*     Terms & Conditions */}
          {/*   </Link> */}
          {/*   <Link href="/privacy" className="hover:underline"> */}
          {/*     Privacy Policy */}
          {/*   </Link> */}
          {/* </div> */}
        </div>
      </div>

      <div className="hidden bg-blue-900 lg:block lg:w-1/2">
        <div className="relative h-full w-full">
          <Image
            src="/sign-image.jpg"
            alt="Social media and content engagement platforms"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-blue-900/50"></div>
        </div>
      </div>
    </div>
  );
}
