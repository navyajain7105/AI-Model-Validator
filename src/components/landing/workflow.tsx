import {
  ArrowDown,
  Bot,
  CloudUpload,
  FileDown,
  LayoutDashboard,
  PlayCircle,
  Sparkles,
  User,
} from "lucide-react";
import { WorkflowStep } from "./workflow-step";

const Connector = ({ className }: { className?: string }) => (
  <ArrowDown
    className={`h-12 w-12 text-muted-foreground/50 shrink-0 ${className}`}
  />
);

export default function Workflow() {
  return (
    <section id="workflow" className="container text-center py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold ">
        Our{" "}
        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Interactive
        </span>{" "}
        Workflow
      </h2>
      <p className="md:w-3/4 mx-auto mt-4 mb-16 text-xl text-muted-foreground">
        From data upload to actionable insights, our streamlined process
        ensures comprehensive model validation.
      </p>

      <div className="flex flex-col items-center gap-8">
        <div className="max-w-xs">
          <WorkflowStep icon={User} title="User Login / Upload" />
        </div>
        <Connector />

        <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 hidden md:block -z-10"></div>
          <div className="absolute top-0 left-1/2 w-0.5 h-full bg-border -translate-x-1/2 hidden md:block -z-10"></div>
          <div className="absolute top-1/2 left-1/2 w-8 h-8 -translate-x-1/2 -translate-y-1/2 bg-background border rounded-full hidden md:flex items-center justify-center">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
          </div>

          <WorkflowStep
            icon={CloudUpload}
            title="Upload Model & Data"
            description="Already have data? Upload it here along with your model file."
          />

          <WorkflowStep
            icon={Sparkles}
            title="Generate Synthetic Data"
            description="If not, our tool can generate realistic synthetic data for evaluation."
          />
        </div>

        <div className="w-0.5 h-16 bg-border" />

        <WorkflowStep
          icon={PlayCircle}
          title="Run Evaluation"
          description="The core of our tool. We run a comprehensive suite of tests and calculate all relevant metrics."
          className="max-w-md"
        />

        <Connector />

        <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 hidden md:block -z-10"></div>
          <div className="absolute top-0 left-1/3 w-0.5 h-1/2 bg-border hidden md:block -z-10"></div>
          <div className="absolute top-0 right-1/3 w-0.5 h-1/2 bg-border hidden md:block -z-10"></div>

          <WorkflowStep
            icon={LayoutDashboard}
            title="Display on Dashboard"
            description="Results are displayed as Pass, Needs Review, or Fail."
          />
          <WorkflowStep
            icon={FileDown}
            title="Save PDF Report"
            description="Download a comprehensive report of the validation results."
          />
          <WorkflowStep
            icon={Bot}
            title="Chat with MedGemma"
            description="Get AI-powered help on how to improve your model's performance."
          />
        </div>
      </div>
    </section>
  );
}
