import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface WorkflowStepProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  className?: string;
  children?: ReactNode;
  iconClassName?: string;
}

export function WorkflowStep({
  icon: Icon,
  title,
  description,
  className,
  children,
  iconClassName,
}: WorkflowStepProps) {
  return (
    <Card
      className={cn(
        "text-center shadow-lg hover:shadow-xl transition-shadow w-full",
        className
      )}
    >
      <CardHeader>
        <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
          <Icon className={cn("h-8 w-8 text-primary", iconClassName)} />
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      {description && (
        <CardContent>
          <p className="text-muted-foreground">{description}</p>
          {children}
        </CardContent>
      )}
    </Card>
  );
}
