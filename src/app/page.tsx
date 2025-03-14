import Header from "./_components/Header";
import Hero from "./_components/Hero";
import FeatureOne from "./_components/FeatureOne";
import FeatureTwo from "./_components/FeatureTwo";
import Testimonials from "./_components/Testimonials";
import FAQs from "./_components/FAQs";
import CallToAction from "./_components/CallToAction";
import Footer from "./_components/Footer";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col px-3 lg:px-0">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1">
        <Hero />

        <FeatureOne />

        <FeatureTwo />

        <Testimonials />

        <FAQs />

        <CallToAction />
      </main>

      <Footer />
    </div>
  );
}
