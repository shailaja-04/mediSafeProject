'use server';

/**
 * @fileOverview Generates medication recommendations for a patient based on their health records and reported problems.
 *
 * - generateMedicationRecommendation - A function that generates medication recommendations.
 * - MedicationRecommendationInput - The input type for the generateMedicationRecommendation function.
 * - MedicationRecommendationOutput - The return type for the generateMedicationRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MedicationRecommendationInputSchema = z.object({
  patientHealthRecords: z.string().describe('The complete health records of the patient.'),
  reportedProblems: z.string().describe('The problems reported by the patient or caretaker.'),
});
export type MedicationRecommendationInput = z.infer<typeof MedicationRecommendationInputSchema>;

const MedicationRecommendationOutputSchema = z.object({
  medicationRecommendation: z.string().describe('The medication recommendations for the patient.'),
  reasoning: z.string().describe('The reasoning behind the medication recommendations.'),
});
export type MedicationRecommendationOutput = z.infer<typeof MedicationRecommendationOutputSchema>;

export async function generateMedicationRecommendation(
  input: MedicationRecommendationInput
): Promise<MedicationRecommendationOutput> {
  return medicationRecommendationFlow(input);
}

const medicationRecommendationPrompt = ai.definePrompt({
  name: 'medicationRecommendationPrompt',
  input: {schema: MedicationRecommendationInputSchema},
  output: {schema: MedicationRecommendationOutputSchema},
  prompt: `You are an expert doctor specializing in providing medication recommendations based on patient health records and reported problems.

  Given the following patient health records and reported problems, generate medication recommendations and explain your reasoning.

  Patient Health Records: {{{patientHealthRecords}}}
  Reported Problems: {{{reportedProblems}}}

  Medication Recommendation Output Format:
  {
   "medicationRecommendation": "",
   "reasoning": ""
  }
  `,
});

const medicationRecommendationFlow = ai.defineFlow(
  {
    name: 'medicationRecommendationFlow',
    inputSchema: MedicationRecommendationInputSchema,
    outputSchema: MedicationRecommendationOutputSchema,
  },
  async input => {
    const {output} = await medicationRecommendationPrompt(input);
    return output!;
  }
);
