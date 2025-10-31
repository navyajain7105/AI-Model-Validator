'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader, Bot } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

interface GetInsightsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  insights: string | null;
  isLoading: boolean;
}

export function GetInsightsDialog({ open, onOpenChange, insights, isLoading }: GetInsightsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bot /> AI-Powered Insights
          </DialogTitle>
          <DialogDescription>
            Recommendations from MedGemma on how to improve your model's performance.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-72 w-full rounded-md border p-4">
            {isLoading && (
                <div className="flex h-full items-center justify-center">
                    <div className="flex flex-col items-center gap-2">
                        <Loader className="h-8 w-8 animate-spin" />
                        <p className="text-sm text-muted-foreground">Generating insights...</p>
                    </div>
                </div>
            )}
            {insights && (
                <div className="prose prose-sm max-w-none text-sm text-foreground whitespace-pre-wrap">
                    {insights}
                </div>
            )}
        </ScrollArea>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
