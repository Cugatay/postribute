import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function FeatureTwo() {
  return (
    <section className="mt-28 lg:mt-48">
      <div className="container">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="flex justify-center lg:justify-start">
            <Image
              src="/placeholder.jpg"
              alt="Postribute communication"
              width={540}
              height={376}
              className="rounded-lg"
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-primary text-2xl font-bold tracking-tight md:text-4xl">
              Communicate easily with all the consumers we found for you
            </h2>
            <p className="text-muted-foreground text-lg">
              Not only reach consumers automatically, but read their messages
              from 50+ platforms only using Postribute. Answer and react to them
              easily with one click.
            </p>
            <ul className="space-y-3">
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
      </div>
    </section>
  );
}
