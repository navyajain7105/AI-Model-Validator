'use server';

/**
 * @fileOverview A flow to run an evaluation on a model and dataset.
 *
 * - runEvaluation - A function that takes a model and dataset and returns evaluation metrics.
 * - RunEvaluationInput - The input type for the runEvaluation function.
 * - RunEvaluationOutput - The return type for the runEvaluation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RunEvaluationInputSchema = z.object({
    modelName: z.string().describe('The name of the model being evaluated.'),
    datasetName: z.string().describe('The name of the dataset being used for evaluation.'),
});
export type RunEvaluationInput = z.infer<typeof RunEvaluationInputSchema>;

const RunEvaluationOutputSchema = z.object({
  accuracy: z.number().describe("The accuracy of the model on the dataset."),
  precision: z.number().describe("The precision of the model on the dataset."),
  recall: z.number().describe("The recall of the model on the dataset."),
  specificity: z.number().describe("The specificity of the model on the dataset."),
  f1Score: z.number().describe("The F1 score of the model on the dataset."),
  rocAuc: z.number().describe("The ROC-AUC score of the model on the dataset."),
  equalOpportunityDifference: z.number().describe("The equal opportunity difference metric."),
  demographicParityDifference: z.number().describe("The demographic parity difference metric."),
  disparateImpactRatio: z.number().describe("The disparate impact ratio metric."),
  inferenceLatency: z.number().describe("The inference latency of the model."),
  resourceUsage: z.number().describe("The resource usage during model inference."),
  throughput: z.number().describe("The throughput of the model."),
  modelParameters: z.string().describe('The parameters used in the model training.'),
  modelTestingSummary: z.string().describe('A summary of the model testing results.'),
});
export type RunEvaluationOutput = z.infer<typeof RunEvaluationOutputSchema>;

export async function runEvaluation(input: RunEvaluationInput): Promise<RunEvaluationOutput> {
    return runEvaluationFlow(input);
}

// This prompt is a placeholder. In a real scenario, this would involve complex logic
// to actually run a model against a dataset. For this demo, we will generate
// plausible but random metrics.
const prompt = ai.definePrompt({
    name: 'runEvaluationPrompt',
    input: { schema: RunEvaluationInputSchema },
    output: { schema: RunEvaluationOutputSchema },
    prompt: `You are an AI model evaluator. For the model '{{{modelName}}}' and dataset '{{{datasetName}}}', generate realistic but randomized evaluation metrics. The metrics should be plausible for a medical diagnostic AI. For example, accuracy should be high, but not perfect. Fairness metrics should be low, indicating little bias. Latency should be in a reasonable range for a real-time system. Also generate a plausible model parameters string and model testing summary.
    
    Return the results in the requested JSON format. Do not add any commentary.
    - accuracy: between 0.85 and 0.98
    - precision: between 0.80 and 0.97
    - recall: between 0.82 and 0.99
    - specificity: between 0.88 and 0.99
    - f1Score: calculated from precision and recall
    - rocAuc: between 0.90 and 0.99
    - equalOpportunityDifference: between 0.01 and 0.1
    - demographicParityDifference: between 0.01 and 0.1
    - disparateImpactRatio: between 0.8 and 1.2
    - inferenceLatency: between 50 and 500
    - resourceUsage: between 256 and 2048 (representing MB of RAM)
    - throughput: between 10 and 100 (predictions per second)
    - modelParameters: A string summarizing parameters like 'optimizer=Adam, learning_rate=0.001, epochs=50'. Be creative.
    - modelTestingSummary: A one-sentence summary like 'The model performed well on the test set, showing high accuracy and recall.' Be creative.
    `,
    config: {
        responseMimeType: 'application/json',
    }
});


const runEvaluationFlow = ai.defineFlow(
    {
        name: 'runEvaluationFlow',
        inputSchema: RunEvaluationInputSchema,
        outputSchema: RunEvaluationOutputSchema,
    },
    async (input) => {
        const { output } = await prompt(input);
        return output!;
    }
);
