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
import { Database, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { WithId, useFirestore, useUser, deleteDocumentNonBlocking } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

interface Dataset {
  dataName: string;
  uploadDate: string;
  dataType: 'Real' | 'Synthetic';
}

interface DatasetsTableProps {
  datasets: WithId<Dataset>[];
}

export function DatasetsTable({ datasets }: DatasetsTableProps) {
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();

  const handleDelete = (datasetId: string, datasetName: string) => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'You must be logged in to delete a dataset.',
      });
      return;
    }
    const datasetRef = doc(firestore, 'users', user.uid, 'datasets', datasetId);
    deleteDocumentNonBlocking(datasetRef);
    toast({
      title: 'Dataset Deleted',
      description: `${datasetName} has been successfully deleted.`,
    });
  };

  const handleViewDetails = (datasetId: string) => {
    console.log(`Viewing details for dataset: ${datasetId}`);
    toast({
      title: 'Not Implemented',
      description: 'Viewing dataset details is not yet implemented.',
    });
  };

  return (
    <div className="mt-4 border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Dataset Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Upload Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {datasets.map((dataset) => (
            <TableRow key={dataset.id}>
              <TableCell className="font-medium flex items-center gap-2">
                <Database className="h-4 w-4" />
                {dataset.dataName}
              </TableCell>
              <TableCell>
                <Badge variant={dataset.dataType === 'Synthetic' ? 'secondary' : 'outline'}>
                  {dataset.dataType}
                </Badge>
              </TableCell>
              <TableCell>{new Date(dataset.uploadDate).toLocaleDateString()}</TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleViewDetails(dataset.id)}>
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-500"
                      onClick={() => handleDelete(dataset.id, dataset.dataName)}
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
