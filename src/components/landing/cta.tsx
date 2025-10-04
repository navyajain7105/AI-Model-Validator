import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

export default function Cta() {
  return (
    <section id="cta" className="container py-24 sm:py-32">
      <Card className="bg-primary/5 border-primary/20">
        <div className="grid lg:grid-cols-2 place-items-center">
          <div className="p-8 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Validate Your Model?
            </h2>
            <p className="mt-4 text-xl text-muted-foreground">
              Request a personalized demo to see how our platform can fit your
              needs.
            </p>
          </div>
          <div className="p-8 w-full flex justify-center lg:justify-end">
            <Button size="lg" className="w-full lg:w-fit" asChild>
              <Link href="mailto:demo@example.com">Request a Demo</Link>
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
}
