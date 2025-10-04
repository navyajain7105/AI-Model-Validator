'use client';

import { useUser, useAuth, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader, Sparkles } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { UploadModelDialog } from '@/components/dashboard/upload-model-dialog';
import { collection } from 'firebase/firestore';
import { ModelsTable } from '@/components/dashboard/models-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DatasetsTable } from '@/components/dashboard/datasets-table';
import { UploadDatasetDialog } from '@/components/dashboard/upload-dataset-dialog';
import { GenerateSyntheticDataDialog } from '@/components/dashboard/generate-synthetic-data-dialog';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const [isUploadModelDialogOpen, setUploadModelDialogOpen] = useState(false);
  const [isUploadDatasetDialogOpen, setUploadDatasetDialogOpen] = useState(false);
  const [isGenerateDataDialogOpen, setGenerateDataDialogOpen] = useState(false);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [user, isUserLoading, router]);

  const modelsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'users', user.uid, 'models');
  }, [firestore, user]);

  const { data: models, isLoading: isLoadingModels } = useCollection(modelsQuery);

  const datasetsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'users', user.uid, 'datasets');
  }, [firestore, user]);

  const { data: datasets, isLoading: isLoadingDatasets } = useCollection(datasetsQuery);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error('Error signing out: ', error);
    }
  };

  if (isUserLoading || !user) {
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
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold">Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user.email}</span>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">
          <Tabs defaultValue="models">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="models">Models</TabsTrigger>
              <TabsTrigger value="datasets">Datasets</TabsTrigger>
            </TabsList>
            <TabsContent value="models">
              <div className="flex items-center justify-between mt-4">
                <h1 className="text-lg font-semibold md:text-2xl">Your Models</h1>
                <Button onClick={() => setUploadModelDialogOpen(true)}>Upload Model</Button>
              </div>
              {isLoadingModels && (
                <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-4">
                  <Loader className="h-8 w-8 animate-spin" />
                </div>
              )}
              {!isLoadingModels && models && models.length > 0 ? (
                <ModelsTable models={models} />
              ) : (
                !isLoadingModels && (
                  <div
                    className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-4"
                  >
                    <div className="flex flex-col items-center gap-1 text-center p-8">
                      <h3 className="text-2xl font-bold tracking-tight">
                        You have no models yet.
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Get started by uploading your first model.
                      </p>
                      <Button className="mt-4" onClick={() => setUploadModelDialogOpen(true)}>Upload Model</Button>
                    </div>
                  </div>
                )
              )}
            </TabsContent>
            <TabsContent value="datasets">
               <div className="flex items-center justify-between mt-4">
                <h1 className="text-lg font-semibold md:text-2xl">Your Datasets</h1>
                <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={() => setGenerateDataDialogOpen(true)}><Sparkles className="mr-2 h-4 w-4" />Generate Data</Button>
                    <Button onClick={() => setUploadDatasetDialogOpen(true)}>Upload Dataset</Button>
                </div>
              </div>
              {isLoadingDatasets && (
                <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-4">
                  <Loader className="h-8 w-8 animate-spin" />
                </div>
              )}
              {!isLoadingDatasets && datasets && datasets.length > 0 ? (
                <DatasetsTable datasets={datasets} />
              ) : (
                !isLoadingDatasets && (
                  <div
                    className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-4"
                  >
                    <div className="flex flex-col items-center gap-1 text-center p-8">
                      <h3 className="text-2xl font-bold tracking-tight">
                        You have no datasets yet.
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Get started by uploading or generating a dataset.
                      </p>
                      <div className="flex items-center gap-4 mt-4">
                        <Button onClick={() => setUploadDatasetDialogOpen(true)}>Upload Dataset</Button>
                        <Button variant="secondary" onClick={() => setGenerateDataDialogOpen(true)}>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate Data
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              )}
            </TabsContent>
          </Tabs>
        </main>
      </div>
      <UploadModelDialog open={isUploadModelDialogOpen} onOpenChange={setUploadModelDialogOpen} />
      <UploadDatasetDialog open={isUploadDatasetDialogOpen} onOpenChange={setUploadDatasetDialogOpen} />
      <GenerateSyntheticDataDialog open={isGenerateDataDialogOpen} onOpenChange={setGenerateDataDialogOpen} />
    </>
  );
}
