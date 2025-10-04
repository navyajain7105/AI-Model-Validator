'use client';
import { useState, useEffect } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase, useCollection, addDocumentNonBlocking } from '@/firebase';
import { useRouter, useParams } from 'next/navigation';
import { doc, collection } from 'firebase/firestore';
import { Loader, ArrowLeft, Upload, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UploadDatasetDialog } from '@/components/dashboard/upload-dataset-dialog';
import { GenerateSyntheticDataDialog } from '@/components/dashboard/generate-synthetic-data-dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { runEvaluation } from '@/ai/flows/run-evaluation';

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
  const [isEvaluating, setIsEvaluating] = useState(false);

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

  const handleRunEvaluation = async () => {
    if (!selectedDataset || !model || !user) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please select a model and a dataset to run the evaluation.',
      });
      return;
    }

    const dataset = datasets?.find(d => d.id === selectedDataset);
    if (!dataset) {
      toast({
        variant: 'destructive',
        title: 'Dataset not found',
        description: 'The selected dataset could not be found.',
      });
      return;
    }

    setIsEvaluating(true);
    toast({
      title: 'Evaluation Started',
      description: `Running evaluation for model ${model.modelName} with ${dataset.dataName}.`,
    });

    try {
      const evaluationResult = await runEvaluation({
        modelName: model.modelName,
        datasetName: dataset.dataName,
      });

      const evaluationsCollection = collection(firestore, 'users', user.uid, 'evaluations');
      const newEvaluation = {
        modelId,
        datasetId: selectedDataset,
        evaluationDate: new Date().toISOString(),
        ...evaluationResult,
        resultDashboardLink: '', // This will be the ID of the new evaluation document
        reportPath: '',
      };
      
      const newEvaluationRef = await addDocumentNonBlocking(evaluationsCollection, newEvaluation);
      
      if (newEvaluationRef) {
        toast({
          title: 'Evaluation Complete',
          description: 'Redirecting to results page.',
        });
        router.push(`/dashboard/evaluations/results/${newEvaluationRef.id}`);
      } else {
         throw new Error("Failed to get a reference to the new evaluation document.");
      }

    } catch (error) {
      console.error('Error running evaluation:', error);
      toast({
        variant: 'destructive',
        title: 'Evaluation Failed',
        description: 'An error occurred while running the evaluation.',
      });
    } finally {
      setIsEvaluating(false);
    }
  };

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
          <div className="mx-auto max-w-4xl">
            <Card>
              <CardHeader>
                <CardTitle>Model: {model?.modelName}</CardTitle>
                <CardDescription>Select a dataset to run the evaluation for this model.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Upload className="h-5 w-5" /> Upload Dataset
                      </CardTitle>
                      <CardDescription>Use your own dataset for evaluation.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full" onClick={() => setUploadDatasetDialogOpen(true)}>
                        Upload Dataset
                      </Button>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5" /> Generate Synthetic Data
                      </CardTitle>
                      <CardDescription>Create a new synthetic dataset for evaluation.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full" onClick={() => setGenerateDataDialogOpen(true)}>
                        Generate Data
                      </Button>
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
                      {datasets &&
                        datasets.map((dataset) => (
                          <SelectItem key={dataset.id} value={dataset.id}>
                            {dataset.dataName} ({dataset.dataType})
                          </SelectItem>
                        ))}
                      {(!datasets || datasets.length === 0) && (
                        <div className="p-4 text-center text-sm text-muted-foreground">
                          No datasets available.
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-end pt-4">
                  <Button onClick={handleRunEvaluation} disabled={!selectedDataset || isEvaluating}>
                    {isEvaluating && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                    {isEvaluating ? 'Evaluating...' : 'Run Evaluation'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
      <UploadDatasetDialog open={isUploadDatasetDialogOpen} onOpenChange={setUploadDatasetDialogOpen} />
      <GenerateSyntheticDataDialog
        open={isGenerateDataDialogOpen}
        onOpenChange={setGenerateDataDialogOpen}
      />
    </>
  );
}
