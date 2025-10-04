import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  AreaChart,
  BadgeCheck,
  Target,
  Repeat,
  ShieldCheck,
  Combine,
  Scale,
  Timer,
  GitCommitHorizontal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Metric {
  icon: LucideIcon;
  title: string;
  description: string;
  items?: string[];
}

const keyMetrics: Metric[] = [
  {
    icon: BadgeCheck,
    title: "Accuracy",
    description: "Overall correctness of the model.",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Of all positive predictions, how many were correct.",
  },
  {
    icon: Repeat,
    title: "Recall",
    description: "Of all actual positives, how many were identified.",
  },
  {
    icon: ShieldCheck,
    title: "Specificity",
    description: "Ability to correctly identify negative cases.",
  },
  {
    icon: Combine,
    title: "F1 Score",
    description: "Harmonic mean of precision and recall.",
  },
  {
    icon: AreaChart,
    title: "ROC-AUC",
    description: "Ability to distinguish between classes.",
  },
];

const qualityAttributes: Metric[] = [
  {
    icon: GitCommitHorizontal,
    title: "Calibration & Reliability",
    description:
      "Ensuring model's predicted probabilities match observed proportions.",
  },
  {
    icon: Scale,
    title: "Fairness and Bias",
    description:
      "Assessing the model's impartiality across different demographic groups.",
    items: [
      "Equal Opportunity Difference",
      "Demographic Parity Difference",
      "Disparate Impact Ratio",
    ],
  },
  {
    icon: Timer,
    title: "Operational Latency",
    description: "Measuring the model's performance in a production environment.",
    items: ["Inference Latency", "Resource Usage", "Throughput"],
  },
];

export default function Metrics() {
  return (
    <section id="metrics" className="container py-24 sm:py-32 bg-muted/50">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold">
          Key Metrics & Quality Attributes
        </h2>
        <p className="md:w-3/4 mx-auto mt-4 text-xl text-muted-foreground">
          We provide a holistic evaluation of your model's performance,
          fairness, and operational readiness.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {keyMetrics.map((metric) => (
          <Card
            key={metric.title}
            className="bg-background shadow-md hover:shadow-lg transition-shadow"
          >
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <metric.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>{metric.title}</CardTitle>
            </CardHeader>
            <CardContent>{metric.description}</CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {qualityAttributes.map((attribute) => (
          <Card
            key={attribute.title}
            className="bg-background shadow-md hover:shadow-lg transition-shadow"
          >
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <attribute.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{attribute.title}</CardTitle>
              </div>
              <CardDescription className="pt-2">
                {attribute.description}
              </CardDescription>
            </CardHeader>
            {attribute.items && (
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {attribute.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}
