"use server";

import { personalizedCybersecurityAdvice, PersonalizedCybersecurityAdviceInput } from '@/ai/flows/personalized-cybersecurity-advice';

export async function getPersonalizedAdvice(input: PersonalizedCybersecurityAdviceInput) {
    try {
        const result = await personalizedCybersecurityAdvice(input);
        return result;
    } catch (error) {
        console.error("Error getting personalized advice:", error);
        throw new Error("Failed to get advice from AI model.");
    }
}
