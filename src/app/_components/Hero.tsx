import GoogleTrack from "@/components/GoogleTrack";
import { Button } from "@/components/ui/button";
import { BarChart2, Search, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex flex-col justify-between pt-12 lg:h-[85vh] lg:max-h-[800px] lg:pt-16">
      <GoogleTrack eventName="hero-enter" />
      <div className="grid flex-1 items-center gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-center space-y-4 lg:items-start lg:space-y-6">
          <h1 className="text-center text-4xl font-medium tracking-tight md:text-6xl lg:text-start">
            Make people instantly
            <br />
            <span className="text-primary">aware</span> of your value
            {/* Make people aware */}
            {/* <br /> */}
            {/* of your existence */}
            {/* Make people aware */}
            {/* <br /> */}
            {/* of your value instantly */}
          </h1>
          <p className="text-muted-foreground max-w-[480px] text-center text-base font-light tracking-wide lg:text-left lg:text-xl">
            Running a business is hard enough. Postribute finds thousands of
            consumers automatically for you
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex justify-center">
              <Link href="/register">
                <Button
                  size="lg"
                  className="bg-blue-600 py-6 text-base hover:bg-blue-700"
                >
                  Get Noticed for Free
                </Button>
              </Link>

              {/* <p className="absolute -bottom-7">It&apos;s Free!</p> */}
            </div>
            <p className="hidden text-sm font-medium lg:flex">
              1,000+ content like yours <br className="hidden lg:flex" />
              got noticed via Postribute
            </p>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <Image
            // src="/placeholder.jpg"
            src="/hero-mockup.jpg"
            alt="Postribute illustration"
            width={540}
            height={376}
            className="rounded-lg"
          />
        </div>
      </div>

      {/* Features Grid */}
      <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-4 lg:mt-24 lg:gap-8">
        {[
          {
            title: "Find Audience Automatically",
            text: "We automated the process of reaching to people. Just create your content, post it with Postribute, and wait for your organic viewers!",
            icon: Search,
          },
          {
            title: "Guaranteed Reach Count",
            text: "Good content doesn't mean viewed content. We have the data of thousands of posts. Reach more than 50,000+ people with our solutions.",
            icon: Users,
          },
          {
            title: "Analyze Your Success",
            text: "Use our analytics tools to measure your success. See the hourly data of views, clicks, and engagements across different platforms.",
            icon: BarChart2,
          },
        ].map((feat, idx) => (
          <div key={idx} className="rounded-lg text-center md:text-start">
            <div className="text-primary flex items-center justify-center lg:justify-start">
              <feat.icon className="h-8 w-8" />
              <h3 className="ml-3 text-lg font-semibold">{feat.title}</h3>
            </div>

            <p className="text-muted-foreground mt-3 font-medium">
              {feat.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
