'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/synthetic-data-generation.ts';
import '@/ai/flows/med-gemma-model-improvement-insights.ts';
import '@/ai/flows/run-evaluation.ts';
import '@/ai/flows/med-gemma-chat.ts';
