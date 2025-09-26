// src/ai/flows/personalized-health-recommendations.ts
'use server';
/**
 * @fileOverview Generates personalized health recommendations based on the user's BMI category.
 *
 * - generateHealthRecommendations - A function that generates health recommendations.
 * - HealthRecommendationsInput - The input type for the generateHealthRecommendations function.
 * - HealthRecommendationsOutput - The return type for the generateHealthRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HealthRecommendationsInputSchema = z.object({
  bmiCategory: z
    .string()
    .describe("The user's BMI category (e.g., Underweight, Normal weight, Overweight, Obese)."),
});
export type HealthRecommendationsInput = z.infer<typeof HealthRecommendationsInputSchema>;

const HealthRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe("Personalized health recommendations based on the BMI category, including advice on diet and exercise."),
});
export type HealthRecommendationsOutput = z.infer<typeof HealthRecommendationsOutputSchema>;

export async function generateHealthRecommendations(
  input: HealthRecommendationsInput
): Promise<HealthRecommendationsOutput> {
  return generateHealthRecommendationsFlow(input);
}

const healthRecommendationsPrompt = ai.definePrompt({
  name: 'healthRecommendationsPrompt',
  input: {schema: HealthRecommendationsInputSchema},
  output: {schema: HealthRecommendationsOutputSchema},
  prompt: `You are a health and fitness expert. Generate personalized health recommendations based on the user's BMI category.

  BMI Category: {{{bmiCategory}}}

  Provide specific and actionable advice on diet and exercise tailored to this BMI category. Focus on general guidance.`,
});

const generateHealthRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateHealthRecommendationsFlow',
    inputSchema: HealthRecommendationsInputSchema,
    outputSchema: HealthRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await healthRecommendationsPrompt(input);
    return output!;
  }
);
