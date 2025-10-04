import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === "hero-ai-healthcare"
  );

  return (
    <section className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
      <div className="text-center lg:text-left space-y-6">
        <main className="text-5xl md:text-6xl font-bold">
          <h1 className="inline">
            <span className="inline bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Model Validation
            </span>{" "}
            Tool for
          </h1>{" "}
          <h2 className="inline">
            <span className="inline bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AI Healthcare
            </span>{" "}
            Systems
          </h2>
        </main>

        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
          Ensure accuracy, fairness, and reliability of your AI diagnostic
          models with our comprehensive validation suite.
        </p>

        <div className="space-y-4 md:space-y-0 md:space-x-4">
          <Button className="w-full md:w-1/3" asChild>
            <Link href="#workflow">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="z-10">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            width={700}
            height={500}
            className="rounded-lg shadow-2xl"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
      </div>

      <div className="hidden lg:block absolute h-full max-h-[40rem] w-full max-w-[60rem] lg:left-[45%] 2xl:left-[50%] top-24 -z-0 bg-primary/10 rounded-full blur-[120px]" />
    </section>
  );
}
