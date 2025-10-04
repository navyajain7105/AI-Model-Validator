import Header from "@/components/landing/header";
import Hero from "@/components/landing/hero";
import Workflow from "@/components/landing/workflow";
import Metrics from "@/components/landing/metrics";
import MedGemma from "@/components/landing/med-gemma";
import Cta from "@/components/landing/cta";
import Footer from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Workflow />
        <Metrics />
        <MedGemma />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
