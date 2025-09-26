"use server";

import { generateHealthRecommendations, HealthRecommendationsInput, HealthRecommendationsOutput } from "@/ai/flows/personalized-health-recommendations";

export async function getHealthRecommendationsAction(
  input: HealthRecommendationsInput
): Promise<HealthRecommendationsOutput> {
  try {
    const output = await generateHealthRecommendations(input);
    return output;
  } catch (error) {
    console.error("Error generating health recommendations:", error);
    throw new Error("Failed to generate health recommendations.");
  }
}
