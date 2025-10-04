'use client';
import { useState, useEffect } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase, useCollection } from '@/firebase';
import { useRouter, useParams } from 'next/navigation';
import { doc, collection } from 'firebase/firestore';
import { Loader, ArrowLeft, Upload, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { UploadDatasetDialog } from '@/components/dashboard/upload-dataset-dialog';
import { GenerateSyntheticDataDialog } from '@/components/dashboard/generate-synthetic-data-dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';


export default function RunEvaluationPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { modelId } = params;
  const { toast } = useToast();

  const [isUploadDatasetDialogOpen, setUploadDatasetDialogOpen] = useState(false);
  const [isGenerateDataDialogOpen, setGenerateDataDialogOpen] = useState(false);
  const [selectedDataset, setSelectedDataset] = useState<string | null>(null);

  const modelRef = useMemoFirebase(() => {
    if (!user || !modelId) return null;
    return doc(firestore, 'users', user.uid, 'models', modelId as string);
  }, [firestore, user, modelId]);

  const { data: model, isLoading: isLoadingModel } = useDoc(modelRef);

  const datasetsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'users', user.uid, 'datasets');
  }, [firestore, user]);

  const { data: datasets, isLoading: isLoadingDatasets } = useCollection(datasetsQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [user, isUserLoading, router]);

  const handleRunEvaluation = () => {
    if (!selectedDataset) {
        toast({
            variant: "destructive",
            title: "No dataset selected",
            description: "Please select a dataset to run the evaluation.",
        });
        return;
    }
    toast({
        title: "Evaluation Started",
        description: `Running evaluation for model ${model?.modelName} with dataset.`,
    });
    // Placeholder for evaluation logic
    console.log(`Running evaluation for model ${modelId} with dataset ${selectedDataset}`);
  }

  if (isUserLoading || isLoadingModel || isLoadingDatasets || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader className="h-12 w-12 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <div className="flex min-h-screen flex-col">
        <header className="flex h-16 items-center justify-between border-b bg-background px-4 md:px-6">
          <Button variant="ghost" onClick={() => router.back()} size="icon">
            <ArrowLeft />
          </Button>
          <h1 className="text-xl font-semibold">Run Evaluation</h1>
          <div className="w-10" />
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle>Model: {model?.modelName}</CardTitle>
                        <CardDescription>Select a dataset to run the evaluation for this model.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5"/> Upload Dataset</CardTitle>
                                    <CardDescription>Use your own dataset for evaluation.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button className="w-full" onClick={() => setUploadDatasetDialogOpen(true)}>Upload Dataset</Button>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5"/> Generate Synthetic Data</CardTitle>
                                    <CardDescription>Create a new synthetic dataset for evaluation.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button className="w-full" onClick={() => setGenerateDataDialogOpen(true)}>Generate Data</Button>
                                </CardContent>
                            </Card>
                        </div>
                        
                        <div className="space-y-2">
                             <h3 className="text-lg font-medium">Select an Existing Dataset</h3>
                             <Select onValueChange={setSelectedDataset} value={selectedDataset || undefined}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a dataset..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {datasets && datasets.map(dataset => (
                                        <SelectItem key={dataset.id} value={dataset.id}>
                                            {dataset.dataName} ({dataset.dataType})
                                        </SelectItem>
                                    ))}
                                    {(!datasets || datasets.length === 0) && (
                                        <div className="p-4 text-sm text-muted-foreground text-center">No datasets available.</div>
                                    )}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button onClick={handleRunEvaluation} disabled={!selectedDataset}>Run Evaluation</Button>
                        </div>

                    </CardContent>
                </Card>
            </div>
        </main>
      </div>
      <UploadDatasetDialog open={isUploadDatasetDialogOpen} onOpenChange={setUploadDatasetDialogOpen} />
      <GenerateSyntheticDataDialog open={isGenerateDataDialogOpen} onOpenChange={setGenerateDataDialogOpen} />
    </>
  );
}
