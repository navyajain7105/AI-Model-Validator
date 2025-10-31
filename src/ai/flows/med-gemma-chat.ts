'use server';

/**
 * @fileOverview Provides a conversational chatbot experience using MedGemma for model improvement insights.
 *
 * - chatWithMedGemma - A function that takes conversation history and evaluation metrics and returns the next chat message.
 * - MedGemmaChatInput - The input type for the chatWithMedGemma function.
 * - MedGemmaChatOutput - The return type for the chatWithMedGemma function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const MedGemmaChatInputSchema = z.object({
  evaluation: z.object({
    accuracy: z.number(),
    precision: z.number(),
    recall: z.number(),
    specificity: z.number(),
    f1Score: z.number(),
    rocAuc: z.number(),
    equalOpportunityDifference: z.number(),
    demographicParityDifference: z.number(),
    disparateImpactRatio: z.number(),
    inferenceLatency: z.number(),
    resourceUsage: z.string(),
    throughput: z.number(),
    modelParameters: z.string(),
    modelTestingSummary: z.string(),
  }),
  history: z.array(ChatMessageSchema),
});
export type MedGemmaChatInput = z.infer<typeof MedGemmaChatInputSchema>;

const MedGemmaChatOutputSchema = z.object({
  message: z.string().describe('The next message from the AI in the conversation.'),
});
export type MedGemmaChatOutput = z.infer<typeof MedGemmaChatOutputSchema>;

export async function chatWithMedGemma(input: MedGemmaChatInput): Promise<MedGemmaChatOutput> {
  return medGemmaChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'medGemmaChatPrompt',
  input: { schema: MedGemmaChatInputSchema },
  output: { schema: MedGemmaChatOutputSchema },
  prompt: `You are an AI model optimization expert specializing in healthcare diagnostic systems. You are acting as a chatbot assistant.
  
You have been provided with the evaluation metrics of a user's model. Your goal is to answer the user's questions and provide helpful, actionable advice based on these metrics.

Here are the model's evaluation metrics:
Accuracy: {{{evaluation.accuracy}}}
Precision: {{{evaluation.precision}}}
Recall: {{{evaluation.recall}}}
Specificity: {{{evaluation.specificity}}}
F1 Score: {{{evaluation.f1Score}}}
ROC AUC: {{{evaluation.rocAuc}}}
Equal Opportunity Difference: {{{evaluation.equalOpportunityDifference}}}
Demographic Parity Difference: {{{evaluation.demographicParityDifference}}}
Disparate Impact Ratio: {{{evaluation.disparateImpactRatio}}}
Inference Latency: {{{evaluation.inferenceLatency}}} ms
Resource Usage: {{{evaluation.resourceUsage}}}
Throughput: {{{evaluation.throughput}}}
Model Parameters: {{{evaluation.modelParameters}}}
Model Testing Summary: {{{evaluation.modelTestingSummary}}}

Conversation History:
{{#each history}}
**{{role}}**: {{content}}
{{/each}}

Based on the provided metrics and the conversation history, provide a helpful and concise response to the last user message. Address the user directly.
`,
});

const medGemmaChatFlow = ai.defineFlow(
  {
    name: 'medGemmaChatFlow',
    inputSchema: MedGemmaChatInputSchema,
    outputSchema: MedGemmaChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return { message: output!.message };
  }
);
