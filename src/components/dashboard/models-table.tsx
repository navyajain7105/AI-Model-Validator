'use client';

import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { FileText, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { WithId, useFirestore, useUser, deleteDocumentNonBlocking } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

interface Model {
  modelName: string;
  uploadDate: string;
  filePath: string;
}

interface ModelsTableProps {
  models: WithId<Model>[];
}

export function ModelsTable({ models }: ModelsTableProps) {
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();

  const handleDelete = (modelId: string, modelName: string) => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'You must be logged in to delete a model.',
      });
      return;
    }
    const modelRef = doc(firestore, 'users', user.uid, 'models', modelId);
    deleteDocumentNonBlocking(modelRef);
    toast({
      title: 'Model Deleted',
      description: `${modelName} has been successfully deleted.`,
    });
  };

  const handleRunEvaluation = (modelId: string) => {
    console.log(`Running evaluation for model: ${modelId}`);
    toast({
      title: 'Not Implemented',
      description: 'Running evaluations is not yet implemented.',
    });
  };

  const handleViewDetails = (modelId: string) => {
    console.log(`Viewing details for model: ${modelId}`);
    toast({
      title: 'Not Implemented',
      description: 'Viewing model details is not yet implemented.',
    });
  };

  return (
    <div className="mt-4 border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Model Name</TableHead>
            <TableHead>Upload Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {models.map((model) => (
            <TableRow key={model.id}>
              <TableCell className="font-medium flex items-center gap-2">
                <FileText className="h-4 w-4" />
                {model.modelName}
              </TableCell>
              <TableCell>{new Date(model.uploadDate).toLocaleDateString()}</TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleViewDetails(model.id)}>
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleRunEvaluation(model.id)}>
                      Run Evaluation
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-500"
                      onClick={() => handleDelete(model.id, model.modelName)}
                    >
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
