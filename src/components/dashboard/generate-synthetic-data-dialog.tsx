'use client';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { generateSyntheticData } from '@/ai/flows/synthetic-data-generation';
import { Loader } from 'lucide-react';

interface GenerateSyntheticDataDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GenerateSyntheticDataDialog({ open, onOpenChange }: GenerateSyntheticDataDialogProps) {
  const { toast } = useToast();
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState(100);
  const [isGenerating, setIsGenerating] = useState(false);
  const { user } = useUser();
  const firestore = useFirestore();


  const handleGenerate = async () => {
    if (!description) {
      toast({
        variant: 'destructive',
        title: 'Description is missing',
        description: 'Please describe the synthetic data you want to generate.',
      });
      return;
    }
     if (!user) {
        toast({
            variant: 'destructive',
            title: 'Not authenticated',
            description: 'You must be logged in to generate data.',
        });
        return;
    }

    setIsGenerating(true);
    try {
      const result = await generateSyntheticData({ description, amount });
      const syntheticData = result.syntheticData;
      
      const dataName = `synthetic_data_${new Date().getTime()}.json`;
      const datasetData = {
        userId: user.uid,
        dataName: dataName,
        uploadDate: new Date().toISOString(),
        filePath: `uploads/datasets/${user.uid}/${dataName}`,
        dataType: 'Synthetic',
        content: syntheticData,
      };

      const datasetsCollection = collection(firestore, 'users', user.uid, 'datasets');
      await addDocumentNonBlocking(datasetsCollection, datasetData);

      toast({
        title: 'Data Generation Successful',
        description: 'Synthetic data has been generated and saved.',
      });
      setDescription('');
      setAmount(100);
      onOpenChange(false);
    } catch (error) {
      console.error('Error generating synthetic data: ', error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'There was an error generating synthetic data. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Generate Synthetic Data</DialogTitle>
          <DialogDescription>
            Describe the data you need, and our AI will generate a synthetic dataset for you.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="description">
              Data Description
            </Label>
            <Textarea
              id="description"
              placeholder="e.g., Generate patient records with age, gender, diagnosis, and treatment outcome."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="amount">Number of Records</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseInt(e.target.value))}
              min="1"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isGenerating}>
            Cancel
          </Button>
          <Button onClick={handleGenerate} disabled={isGenerating || !description}>
            {isGenerating && <Loader className="mr-2 h-4 w-4 animate-spin" />}
            {isGenerating ? 'Generating...' : 'Generate Data'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
