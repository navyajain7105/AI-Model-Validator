'use server';

/**
 * @fileOverview An AI agent to generate synthetic healthcare data.
 *
 * - generateSyntheticData - A function that generates synthetic data for model evaluation.
 * - SyntheticDataInput - The input type for the generateSyntheticData function.
 * - SyntheticDataOutput - The return type for the generateSyntheticData function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const SyntheticDataInputSchema = z.object({
  description: z
    .string()
    .describe(
      'Detailed description of the desired synthetic healthcare data, including data types, distributions, and relationships between fields.'
    ),
  amount: z.number().describe('The amount of synthetic data records to generate.'),
});
export type SyntheticDataInput = z.infer<typeof SyntheticDataInputSchema>;

const SyntheticDataOutputSchema = z.object({
  syntheticData: z
    .string()
    .describe(
      'The generated synthetic healthcare data in JSON format, suitable for evaluating AI diagnostic models.'
    ),
});
export type SyntheticDataOutput = z.infer<typeof SyntheticDataOutputSchema>;

export async function generateSyntheticData(
  input: SyntheticDataInput
): Promise<SyntheticDataOutput> {
  return generateSyntheticDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'syntheticDataPrompt',
  input: {schema: SyntheticDataInputSchema},
  output: {schema: SyntheticDataOutputSchema},
  prompt: `You are an expert in generating synthetic healthcare data for evaluating AI diagnostic models.

  Generate {{amount}} synthetic data records based on the following description:
  {{{description}}}

  The output must be valid JSON format.
  Ensure the generated data is realistic and suitable for evaluating AI diagnostic models.
  `,
  // Specify the model and enable JSON mode for reliable output.
  model: googleAI.model('gemini-1.5-flash'),
  config: {
    response: {
      format: 'json',
    },
  },
});

const generateSyntheticDataFlow = ai.defineFlow(
  {
    name: 'generateSyntheticDataFlow',
    inputSchema: SyntheticDataInputSchema,
    outputSchema: SyntheticDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
