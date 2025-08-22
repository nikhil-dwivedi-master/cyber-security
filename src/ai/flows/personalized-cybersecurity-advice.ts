// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview A personalized cybersecurity advice AI agent.
 *
 * - personalizedCybersecurityAdvice - A function that handles the personalized cybersecurity advice process.
 * - PersonalizedCybersecurityAdviceInput - The input type for the personalizedCybersecurityAdvice function.
 * - PersonalizedCybersecurityAdviceOutput - The return type for the personalizedCybersecurityAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCybersecurityAdviceInputSchema = z.object({
  profile: z.string().describe('A brief profile of the user\'s online habits and concerns.'),
});
export type PersonalizedCybersecurityAdviceInput = z.infer<typeof PersonalizedCybersecurityAdviceInputSchema>;

const PersonalizedCybersecurityAdviceOutputSchema = z.object({
  advice: z.string().describe('Personalized and actionable cybersecurity advice based on the user profile.'),
});
export type PersonalizedCybersecurityAdviceOutput = z.infer<typeof PersonalizedCybersecurityAdviceOutputSchema>;

export async function personalizedCybersecurityAdvice(input: PersonalizedCybersecurityAdviceInput): Promise<PersonalizedCybersecurityAdviceOutput> {
  return personalizedCybersecurityAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCybersecurityAdvicePrompt',
  input: {schema: PersonalizedCybersecurityAdviceInputSchema},
  output: {schema: PersonalizedCybersecurityAdviceOutputSchema},
  prompt: `You are a cybersecurity expert. Provide personalized and actionable cybersecurity advice based on the user's profile:

User Profile: {{{profile}}}

Advice:`,
});

const personalizedCybersecurityAdviceFlow = ai.defineFlow(
  {
    name: 'personalizedCybersecurityAdviceFlow',
    inputSchema: PersonalizedCybersecurityAdviceInputSchema,
    outputSchema: PersonalizedCybersecurityAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
