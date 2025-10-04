import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Cog, FileText } from "lucide-react";

export default function MedGemma() {
  return (
    <section id="medgemma" className="container py-24 sm:py-32">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="lg:text-left text-center">
          <h2 className="text-3xl md:text-4xl font-bold">About MedGemma LLM</h2>
          <p className="mt-4 text-xl text-muted-foreground">
            Leverage the power of Google's state-of-the-art medical large
            language model to get actionable insights and improve your model's
            performance.
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>How MedGemma Helps</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-3">
                    <Lightbulb className="h-6 w-6 text-primary" />
                    Performance Insights
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  MedGemma analyzes your evaluation metrics and provides
                  tailored recommendations on how to improve model performance,
                  drawing on its vast medical knowledge base.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-3">
                    <Cog className="h-6 w-6 text-primary" />
                    Parameter Optimization
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  We need to explicitly tell about which parameters were used
                  in the training. MedGemma uses this context to suggest
                  optimal parameter settings for retraining.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-primary" />
                    Testing Summary Analysis
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  The summary of the model testing is provided to MedGemma to
                  help it understand the context of the validation and generate
                  more relevant and specific improvement strategies.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
