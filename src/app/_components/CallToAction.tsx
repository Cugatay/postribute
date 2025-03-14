import GoogleTrack from "@/components/GoogleTrack";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="mt-28 lg:mt-48">
      <GoogleTrack eventName="cta-enter" />

      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-primary text-3xl font-bold md:text-5xl">
          Never deal with finding <br />
          an audience again
        </h2>
        <p className="text-muted-foreground mt-5 text-lg">
          We automated every step for delivering your content to tens of
          thousands of people. <br className="hidden lg:flex" />
          With Postribute, focus only on creating value, we&apos;ll deliver it
          for you.
        </p>
        <Link href="/register">
          <Button
            size="lg"
            className="bg-primary mt-8 py-6 text-base text-white transition-all duration-200 hover:brightness-75"
          >
            Start Getting Noticed
          </Button>
        </Link>
      </div>
    </section>
  );
}
