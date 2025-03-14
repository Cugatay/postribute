import GoogleTrack from "@/components/GoogleTrack";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function FeatureTwo() {
  return (
    <section className="mt-28 lg:mt-48">
      <GoogleTrack eventName="feat-2-enter" />
      <div className="flex flex-col-reverse items-center justify-between gap-8 lg:flex-row">
        <div className="flex justify-center lg:justify-start">
          <Image
            src="/feature-2-image.jpg"
            alt="Postribute communication"
            width={540}
            height={376}
            className="rounded-lg"
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-primary text-center text-3xl font-bold tracking-tight md:text-4xl lg:text-start">
            Communicate easily with the <br className="hidden md:flex" />{" "}
            consumers we found for you
          </h2>
          <p className="text-muted-foreground mx-auto max-w-[560px] text-center text-lg lg:mx-0 lg:text-start">
            Not only reach consumers automatically, but read their messages from
            50+ platforms only using Postribute. Answer and react to them easily
            with one click.
          </p>
          <ul className="mx-auto space-y-3 md:w-max lg:mx-0">
            {[
              "Don't miss anything, see every reaction and comment",
              "No need to be distracted, stay only in Postribute",
              "Get notified for the rest of the web using a single platform",
            ].map((item, i) => (
              <li key={i} className="flex items-center">
                <CheckCircle2 className="mr-2 h-6 w-6 flex-shrink-0 text-blue-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
