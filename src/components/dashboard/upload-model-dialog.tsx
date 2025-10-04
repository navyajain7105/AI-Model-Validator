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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';

interface UploadModelDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UploadModelDialog({ open, onOpenChange }: UploadModelDialogProps) {
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const firestore = useFirestore();
  const { user } = useUser();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFile(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please select a model file to upload.',
      });
      return;
    }

    if (!user) {
        toast({
            variant: 'destructive',
            title: 'Not authenticated',
            description: 'You must be logged in to upload a model.',
        });
        return;
    }

    setIsUploading(true);

    try {
      // Simulate file upload and create a record in Firestore
      const modelData = {
        userId: user.uid,
        modelName: file.name,
        uploadDate: new Date().toISOString(),
        filePath: `uploads/models/${user.uid}/${file.name}`,
      };

      const modelsCollection = collection(firestore, 'users', user.uid, 'models');
      await addDocumentNonBlocking(modelsCollection, modelData);

      toast({
        title: 'Upload Successful',
        description: `${file.name} has been uploaded and recorded.`,
      });
      setFile(null);
      onOpenChange(false);
    } catch (error) {
      console.error('Error uploading model: ', error);
      toast({
        variant: 'destructive',
        title: 'Upload Failed',
        description: 'There was an error uploading your model. Please try again.',
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload Model</DialogTitle>
          <DialogDescription>
            Select a model file from your computer to upload for validation.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="model-file" className="text-right">
              Model File
            </Label>
            <Input id="model-file" type="file" className="col-span-3" onChange={handleFileChange} />
          </div>
          {file && (
            <div className="text-sm text-muted-foreground pl-[110px]">
              Selected: {file.name}
            </div>
           )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isUploading}>
            Cancel
          </Button>
          <Button onClick={handleUpload} disabled={isUploading || !file}>
            {isUploading ? 'Uploading...' : 'Upload'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
