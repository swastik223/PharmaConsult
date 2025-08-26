'use server';
/**
 * @fileOverview An AI agent that suggests alternative medicines based on
 * availability and properties.
 *
 * - suggestMedicineAlternatives - A function that handles the suggestion process.
 * - SuggestMedicineAlternativesInput - The input type for the suggestMedicineAlternatives function.
 * - SuggestMedicineAlternativesOutput - The return type for the suggestMedicineAlternatives function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMedicineAlternativesInputSchema = z.object({
  medicineName: z.string().describe('The name of the medicine that is unavailable.'),
  patientDescription: z
    .string()
    .describe('The description of the patient, including their medical history and current symptoms.'),
});
export type SuggestMedicineAlternativesInput = z.infer<
  typeof SuggestMedicineAlternativesInputSchema
>;

const SuggestMedicineAlternativesOutputSchema = z.object({
  alternatives: z
    .array(z.string())
    .describe('An array of alternative medicines that are suitable for the patient.'),
});
export type SuggestMedicineAlternativesOutput = z.infer<
  typeof SuggestMedicineAlternativesOutputSchema
>;

export async function suggestMedicineAlternatives(
  input: SuggestMedicineAlternativesInput
): Promise<SuggestMedicineAlternativesOutput> {
  return suggestMedicineAlternativesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMedicineAlternativesPrompt',
  input: {schema: SuggestMedicineAlternativesInputSchema},
  output: {schema: SuggestMedicineAlternativesOutputSchema},
  prompt: `You are a helpful AI assistant specializing in suggesting alternative medicines.

The patient is looking for {{medicineName}}, but it is unavailable.

Given the following patient description: {{{patientDescription}}}

Please suggest a few alternative medicines that are similar in properties and uses to the original medicine. Return only the names of the medicines. Enclose your entire response in a JSON array. Do not return any other preamble.`,
});

const suggestMedicineAlternativesFlow = ai.defineFlow(
  {
    name: 'suggestMedicineAlternativesFlow',
    inputSchema: SuggestMedicineAlternativesInputSchema,
    outputSchema: SuggestMedicineAlternativesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
