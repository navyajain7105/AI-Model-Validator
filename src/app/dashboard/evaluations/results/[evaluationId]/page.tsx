'use client';
import { useState, useEffect } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { useRouter, useParams } from 'next/navigation';
import { doc } from 'firebase/firestore';
import { Loader, ArrowLeft, FileText, Bot, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { GetInsightsDialog } from '@/components/dashboard/get-insights-dialog';
import { getMedGemmaModelImprovementInsights } from '@/ai/flows/med-gemma-model-improvement-insights';
import { chatWithMedGemma, type MedGemmaChatInput } from '@/ai/flows/med-gemma-chat';
import { useToast } from '@/hooks/use-toast';

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export default function EvaluationResultPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { evaluationId } = params;
  const { toast } = useToast();

  const [isInsightsDialogOpen, setInsightsDialogOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);

  const evaluationRef = useMemoFirebase(() => {
    if (!user || !evaluationId) return null;
    return doc(firestore, 'users', user.uid, 'evaluations', evaluationId as string);
  }, [firestore, user, evaluationId]);

  const { data: evaluation, isLoading: isLoadingEvaluation } = useDoc(evaluationRef);
  
  const modelRef = useMemoFirebase(() => {
    if (!user || !evaluation) return null;
    return doc(firestore, 'users', user.uid, 'models', evaluation.modelId);
  }, [firestore, user, evaluation]);
  const { data: model, isLoading: isLoadingModel } = useDoc(modelRef);
  
  const datasetRef = useMemoFirebase(() => {
    if (!user || !evaluation) return null;
    return doc(firestore, 'users', user.uid, 'datasets', evaluation.datasetId);
  }, [firestore, user, evaluation]);
  const { data: dataset, isLoading: isLoadingDataset } = useDoc(datasetRef);


  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [user, isUserLoading, router]);
  
  const handleOpenChat = async () => {
    if (!evaluation) return;

    setInsightsDialogOpen(true);
    // Only fetch initial insights if chat is empty
    if (chatHistory.length > 0) return;

    setIsGeneratingInsights(true);
    setChatHistory([]);

    try {
        const result = await getMedGemmaModelImprovementInsights({
            ...evaluation,
            resourceUsage: `${evaluation.resourceUsage} MB`,
            // Placeholder values as they are not stored
            modelParameters: "Not available",
            modelTestingSummary: "Not available",
        });
        setChatHistory([{ role: 'model', content: result.recommendations }]);
    } catch(error) {
        console.error("Error getting initial insights:", error);
        toast({
            variant: "destructive",
            title: "Failed to get insights",
            description: "An unexpected error occurred while generating insights."
        });
        setChatHistory([{ role: 'model', content: "Failed to generate insights. Please try again later." }]);
    } finally {
        setIsGeneratingInsights(false);
    }
  }

  const handleSendMessage = async (message: string) => {
    if (!evaluation) return;

    const newHistory: ChatMessage[] = [...chatHistory, { role: 'user', content: message }];
    setChatHistory(newHistory);
    setIsGeneratingInsights(true);

    try {
        const chatInput: MedGemmaChatInput = {
             evaluation: {
                ...evaluation,
                resourceUsage: `${evaluation.resourceUsage} MB`,
                modelParameters: "Not available",
                modelTestingSummary: "Not available",
             },
             history: newHistory,
        };

      const result = await chatWithMedGemma(chatInput);
      setChatHistory(prev => [...prev, { role: 'model', content: result.message }]);

    } catch (error) {
        console.error("Error sending message:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to get a response from the AI. Please try again."
        });
        setChatHistory(prev => [...prev, {role: 'model', content: 'Sorry, I encountered an error. Please try again.'}]);
    } finally {
        setIsGeneratingInsights(false);
    }

  }


  if (isUserLoading || isLoadingEvaluation || isLoadingModel || isLoadingDataset || !evaluation || !model || !dataset) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader className="h-12 w-12 animate-spin" />
      </div>
    );
  }
  
  const getStatus = () => {
    if (evaluation.accuracy > 0.9 && evaluation.f1Score > 0.9 && evaluation.demographicParityDifference < 0.1) {
        return { text: "Pass", color: "bg-green-500" };
    }
    if (evaluation.accuracy > 0.8 && evaluation.f1Score > 0.8) {
        return { text: "Needs Review", color: "bg-yellow-500" };
    }
    return { text: "Fail", color: "bg-red-500" };
  }

  const status = getStatus();

  return (
    <>
    <div className="flex min-h-screen flex-col">
      <header className="flex h-16 items-center justify-between border-b bg-background px-4 md:px-6">
        <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => router.back()} size="icon">
                <ArrowLeft />
            </Button>
            <h1 className="text-xl font-semibold">Evaluation Result</h1>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleOpenChat}><Bot className="mr-2 h-4 w-4" /> Chat with MedGemma</Button>
            <Button><Download className="mr-2 h-4 w-4" /> Download Report</Button>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText />
                    {model.modelName}
                  </CardTitle>
                  <CardDescription>
                    Evaluated on {dataset.dataName} on {new Date(evaluation.evaluationDate).toLocaleString()}
                  </CardDescription>
                </div>
                <Badge className={`${status.color} text-white`}>{status.text}</Badge>
              </div>
            </CardHeader>
          </Card>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableBody>
                            <TableRow><TableCell>Accuracy</TableCell><TableCell className="text-right font-medium">{(evaluation.accuracy * 100).toFixed(2)}%</TableCell></TableRow>
                            <TableRow><TableCell>Precision</TableCell><TableCell className="text-right font-medium">{(evaluation.precision * 100).toFixed(2)}%</TableCell></TableRow>
                            <TableRow><TableCell>Recall</TableCell><TableCell className="text-right font-medium">{(evaluation.recall * 100).toFixed(2)}%</TableCell></TableRow>
                            <TableRow><TableCell>Specificity</TableCell><TableCell className="text-right font-medium">{(evaluation.specificity * 100).toFixed(2)}%</TableCell></TableRow>
                            <TableRow><TableCell>F1 Score</TableCell><TableCell className="text-right font-medium">{evaluation.f1Score.toFixed(3)}</TableCell></TableRow>
                            <TableRow><TableCell>ROC-AUC</TableCell><TableCell className="text-right font-medium">{evaluation.rocAuc.toFixed(3)}</TableCell></TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Fairness & Bias</CardTitle>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableBody>
                            <TableRow><TableCell>Equal Opportunity Difference</TableCell><TableCell className="text-right font-medium">{evaluation.equalOpportunityDifference.toFixed(3)}</TableCell></TableRow>
                            <TableRow><TableCell>Demographic Parity Difference</TableCell><TableCell className="text-right font-medium">{evaluation.demographicParityDifference.toFixed(3)}</TableCell></TableRow>
                            <TableRow><TableCell>Disparate Impact Ratio</TableCell><TableCell className="text-right font-medium">{evaluation.disparateImpactRatio.toFixed(3)}</TableCell></TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Operational Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableBody>
                            <TableRow><TableCell>Inference Latency</TableCell><TableCell className="text-right font-medium">{evaluation.inferenceLatency.toFixed(2)} ms</TableCell></TableRow>
                            <TableRow><TableCell>Resource Usage</TableCell><TableCell className="text-right font-medium">{evaluation.resourceUsage.toFixed(2)} MB</TableCell></TableRow>
                            <TableRow><TableCell>Throughput</TableCell><TableCell className="text-right font-medium">{evaluation.throughput.toFixed(2)} req/s</TableCell></TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
    <GetInsightsDialog
        open={isInsightsDialogOpen}
        onOpenChange={setInsightsDialogOpen}
        chatHistory={chatHistory}
        isLoading={isGeneratingInsights}
        onSendMessage={handleSendMessage}
    />
    </>
  );
}
