'use server';

/**
 * @fileOverview Provides insights on how to improve a healthcare diagnostic model's performance using MedGemma LLM.
 *
 * - getMedGemmaModelImprovementInsights - A function that takes model evaluation metrics and returns recommendations on how to improve the model's performance.
 * - MedGemmaModelImprovementInsightsInput - The input type for the getMedGemmaModelImprovementInsights function.
 * - MedGemmaModelImprovementInsightsOutput - The return type for the getMedGemmaModelImprovementInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MedGemmaModelImprovementInsightsInputSchema = z.object({
  accuracy: z.number().describe('The accuracy of the model.'),
  precision: z.number().describe('The precision of the model.'),
  recall: z.number().describe('The recall of the model.'),
  specificity: z.number().describe('The specificity of the model.'),
  f1Score: z.number().describe('The F1 score of the model.'),
  rocAuc: z.number().describe('The ROC AUC of the model.'),
  equalOpportunityDifference: z.number().describe('The equal opportunity difference of the model.'),
  demographicParityDifference: z.number().describe('The demographic parity difference of the model.'),
  disparateImpactRatio: z.number().describe('The disparate impact ratio of the model.'),
  inferenceLatency: z.number().describe('The inference latency of the model in milliseconds.'),
  resourceUsage: z.string().describe('The resource usage of the model (e.g., CPU, memory).'),
  throughput: z.number().describe('The throughput of the model (e.g., predictions per second).'),
  modelParameters: z.string().describe('The parameters used in the model training.'),
  modelTestingSummary: z.string().describe('A summary of the model testing results.'),
});
export type MedGemmaModelImprovementInsightsInput = z.infer<typeof MedGemmaModelImprovementInsightsInputSchema>;

const MedGemmaModelImprovementInsightsOutputSchema = z.object({
  recommendations: z.string().describe('Recommendations on how to improve the model performance.'),
});
export type MedGemmaModelImprovementInsightsOutput = z.infer<typeof MedGemmaModelImprovementInsightsOutputSchema>;

export async function getMedGemmaModelImprovementInsights(input: MedGemmaModelImprovementInsightsInput): Promise<MedGemmaModelImprovementInsightsOutput> {
  return medGemmaModelImprovementInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'medGemmaModelImprovementInsightsPrompt',
  input: {schema: MedGemmaModelImprovementInsightsInputSchema},
  output: {schema: MedGemmaModelImprovementInsightsOutputSchema},
  prompt: `You are an AI model optimization expert specializing in healthcare diagnostic systems. Given the following model evaluation metrics, provide specific recommendations on how to improve the model's performance. Include optimal parameter settings and a summary of relevant model testing results in your recommendations.\n\nModel Evaluation Metrics:\nAccuracy: {{{accuracy}}}\nPrecision: {{{precision}}}\nRecall: {{{recall}}}\nSpecificity: {{{specificity}}}\nF1 Score: {{{f1Score}}}\nROC AUC: {{{rocAuc}}}\nEqual Opportunity Difference: {{{equalOpportunityDifference}}}\nDemographic Parity Difference: {{{demographicParityDifference}}}\nDisparate Impact Ratio: {{{disparateImpactRatio}}}\nInference Latency: {{{inferenceLatency}}} ms\nResource Usage: {{{resourceUsage}}}\nThroughput: {{{throughput}}}\nModel Parameters: {{{modelParameters}}}\nModel Testing Summary: {{{modelTestingSummary}}}\n\nRecommendations:`,
});

const medGemmaModelImprovementInsightsFlow = ai.defineFlow(
  {
    name: 'medGemmaModelImprovementInsightsFlow',
    inputSchema: MedGemmaModelImprovementInsightsInputSchema,
    outputSchema: MedGemmaModelImprovementInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
