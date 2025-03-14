import GoogleTrack from "@/components/GoogleTrack";
import Image from "next/image";

export default function FeatureOne() {
  return (
    <section className="mt-28 lg:mt-48">
      <GoogleTrack eventName="feat-1-enter" />
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-primary text-center text-3xl font-bold tracking-tight md:text-4xl lg:text-start">
            Distribute your content to a worldwide audience
          </h2>
          <p className="text-muted-foreground text-center text-lg lg:text-start">
            Your content deserves more attention. Postribute automates the
            process of getting attention. This way, creating value is the only
            step you need to complete!
          </p>
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-1">
            {[
              // "Each content you share gets 50,000+ organic views",
              "Each content you share gets 50,000+ views",
              "Gain audience from more than 50 platforms",
              "Only focus on creating your content",
              "Everything happens automatically",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-center justify-center md:justify-start"
              >
                <span className="mr-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600 md:h-1 md:w-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center lg:justify-end">
          <Image
            src="/feature-1-mockup.jpg"
            alt="Postribute worldwide audience"
            width={542}
            height={376}
            className="rounded-lg"
          />
          {/* <img */}
          {/*   src="https://cdn.pixabay.com/photo/2016/04/10/10/08/icon-1319606_1280.png" */}
          {/*   alt="Postribute worldwide audience" */}
          {/*   width={360} */}
          {/*   height={376} */}
          {/*   className="rounded-lg" */}
          {/* /> */}
        </div>
      </div>
    </section>
  );
}
