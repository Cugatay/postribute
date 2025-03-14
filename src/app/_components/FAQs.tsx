import GoogleTrack from "@/components/GoogleTrack";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQs() {
  return (
    <section id="faqs" className="mx-auto mt-28 max-w-[540px] lg:mt-48">
      <GoogleTrack eventName="faq-enter" />

      <div>
        <h2 className="text-primary mb-4 text-center text-3xl font-bold md:text-4xl lg:text-5xl">
          We&apos;re here to help
        </h2>
        {/* <p className="mt-3 text-center text-lg leading-6 text-black/70"> */}
        {/*   Hundreds of our customers reach us directly. We love helping people, */}
        {/*   so let us help you too. These are the FAQs our customers ask every */}
        {/*   day. If you have any other questions, just register and ask us */}
        {/*   directly today. */}
        {/* </p> */}
      </div>

      <Accordion
        type="single"
        defaultValue="item-0"
        collapsible
        className="mt-8 w-full"
      >
        {[
          {
            question: "How Postribute Works?",
            answer:
              "Postribute works by analyzing your content and automatically distributing it to relevant platforms and audiences. Our AI-powered system matches your content with interested users across the web.",
          },
          {
            question: "How do you find consumers for me?",
            answer:
              "We use a combination of data analysis, AI matching, and our extensive network of platforms to connect your content with the right audience. Our algorithms identify users who are most likely to engage with your specific type of content.",
          },
          {
            question: "What kind of content should I have?",
            answer:
              "Postribute works with various content types including blog posts, articles, videos, podcasts, and social media content. The key is to create valuable, engaging content that provides solutions or entertainment to your target audience.",
          },
          {
            question: "How much traffic can I get using Postribute?",
            answer:
              "Our platform guarantees at least 50,000 organic views for each piece of content. Many of our users see significantly higher numbers depending on content quality and relevance.",
          },
          {
            question: "What type of traffic do you provide?",
            answer:
              "We provide genuine, organic traffic from real users who are interested in your content. This isn't bot traffic or fake engagement - these are real people who can become your customers or followers.",
          },
        ].map((faq, i) => (
          <AccordionItem className="mt-3 pb-3" key={i} value={`item-${i}`}>
            <AccordionTrigger className="text-primary h-10 text-left text-lg font-medium hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="-pb-3 text-lg">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
