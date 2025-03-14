import GoogleTrack from "@/components/GoogleTrack";
import Image from "next/image";

export default function Testimonials() {
  return (
    <section id="testimonials" className="mt-28 w-full lg:mt-48">
      <GoogleTrack eventName="testimonials-enter" />

      <h2 className="text-primary mb-8 text-center text-3xl font-bold tracking-tight md:text-4xl lg:hidden">
        Users Love Us
      </h2>
      <div className="flex w-full flex-col gap-8 overflow-x-auto md:flex-row">
        {[
          {
            quote:
              "As a technical founder, I knew nothing about showing my content to the world, and I still don't! Postribute handles every step for me to reach an organic worldwide audience. Now each content I publish gets 65,000 views without me doing anything.",
            name: "Tayfun Acici",
            image: "/tayfun-acici.jpeg",
            // title: "CTO, TechStart",
          },
          {
            quote:
              "I was in search of a simple marketing tool, because as a blogger I liked creating content, not marketing it. When I found Postribute, I looked nowhere else again. They give a promise that no one else can: Getting your content in front of 50,000 people instantly.",
            name: "Emir Tekin",
            image: "/emir-tekin.jpg",
            // title: "Content Creator",
          },
          {
            quote:
              "Postribute found thousands of engaged consumers for me. People came to my content and not only read it, but they also looked at my landing page and registered to my SaaS too. This is something I wouldn't achieve without working for months.",
            name: "Alp Kokturk",
            image: "/alp-kokturk.jpg",
            // title: "Founder, SaaSPlatform",
          },
        ].map((testimonial, i) => (
          <div
            key={i}
            className="flex flex-col justify-between rounded-lg border p-5 md:min-w-[404px]"
          >
            <p className="text-primary text-lg">
              &quot;{testimonial.quote}&quot;
            </p>

            <div className="mt-8">
              {/* <div className="bg-primary/30 h-12 w-12 rounded-full"></div> */}
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                width={48}
                height={48}
                className="rounded-full"
              ></Image>

              <div>
                <p className="text-primary mt-2 font-medium">
                  {testimonial.name}
                </p>
                {/* <p className="text-muted-foreground text-sm"> */}
                {/*   {testimonial.title} */}
                {/* </p> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
