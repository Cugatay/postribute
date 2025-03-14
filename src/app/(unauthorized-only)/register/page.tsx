"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRef, useState } from "react";
import { apiReact } from "@/trpc/react";
import { signIn } from "next-auth/react";
import { TRPCClientError } from "@trpc/client";
import GoogleTrack from "@/components/GoogleTrack";

export default function RegisterPage() {
  const { mutateAsync: register } =
    apiReact.auth.signUpWithCredentials.useMutation();

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [error, setError] = useState("");

  return (
    <div className="flex min-h-screen w-full">
      <GoogleTrack eventName="register-entered" />

      <div className="flex w-full flex-col justify-center px-4 lg:w-1/2 lg:px-12">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-6">
            <Link href="/" className="text-primary text-2xl font-bold">
              Postribute
            </Link>
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Create an account
          </h1>

          <form
            onSubmit={async (e) => {
              e.preventDefault();

              const name = nameRef.current?.value;
              const email = emailRef.current?.value;
              const password = passwordRef.current?.value;

              if (!name || !email || !password) return;

              if (name.length < 4) {
                setError("Your name must be at least 4 characters long");
                return;
              } else if (password.length < 8) {
                setError("Your password must be at least 8 characters long");
                return;
              }

              try {
                await register({ name, email, password });
                await signIn("credentials", {
                  email: emailRef.current?.value,
                  password: passwordRef.current?.value,
                  redirect: false,
                });

                window.location.href = "/dashboard";
              } catch (err) {
                if (err instanceof TRPCClientError) {
                  setError((err.shape as { message: string }).message);
                }
              }
            }}
            className="mt-4"
          >
            <div className="space-y-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                ref={nameRef}
                min={4}
                type="text"
                placeholder="John Smith"
                className="rounded-xl border-gray-200 py-5"
              />
            </div>

            <div className="mt-4 space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                ref={emailRef}
                type="email"
                placeholder="john@example.com"
                className="rounded-xl border-gray-200 py-5"
              />
            </div>

            <div className="mt-4 space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  ref={passwordRef}
                  type={isPasswordHidden ? "password" : "text"}
                  min={8}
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
              Sign Up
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
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-blue-600 hover:underline"
            >
              Sign in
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
