'use server';
/**
 * @fileOverview AI-powered villa recommendation flow.
 *
 * - recommendVilla - A function that recommends a villa based on user preferences.
 * - RecommendVillaInput - The input type for the recommendVilla function.
 * - RecommendVillaOutput - The return type for the recommendVilla function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendVillaInputSchema = z.object({
  searchHistory: z
    .string()
    .describe('The user search history, as a string of previous search terms.'),
  preferences: z
    .string()
    .describe('The user preferences, such as preferred location and amenities.'),
  specifiedNeeds: z
    .string()
    .describe('The user specified needs, such as number of bedrooms and price range.'),
});
export type RecommendVillaInput = z.infer<typeof RecommendVillaInputSchema>;

const RecommendVillaOutputSchema = z.object({
  villaId: z.string().describe('The ID of the recommended villa.'),
  reason: z.string().describe('The reason why this villa is recommended.'),
});
export type RecommendVillaOutput = z.infer<typeof RecommendVillaOutputSchema>;

export async function recommendVilla(input: RecommendVillaInput): Promise<RecommendVillaOutput> {
  return recommendVillaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendVillaPrompt',
  input: {schema: RecommendVillaInputSchema},
  output: {schema: RecommendVillaOutputSchema},
  prompt: `You are an AI villa recommendation expert. Given the user's search history, preferences, and specified needs, recommend a villa that best fits their requirements.

Search History: {{{searchHistory}}}
Preferences: {{{preferences}}}
Specified Needs: {{{specifiedNeeds}}}

Based on the above information, which villa would you recommend and why? Provide the villa ID and the reason for your recommendation.

VILLA_ID: <villa_id>
REASON: <reason>`,
});

const recommendVillaFlow = ai.defineFlow(
  {
    name: 'recommendVillaFlow',
    inputSchema: RecommendVillaInputSchema,
    outputSchema: RecommendVillaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
