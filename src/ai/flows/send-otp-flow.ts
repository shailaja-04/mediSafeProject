'use server';

/**
 * @fileOverview Simulates sending an OTP to a user's email address.
 *
 * - sendOtp - A function that generates and "sends" an OTP.
 * - SendOtpInput - The input type for the sendOtp function.
 * - SendOtpOutput - The return type for the sendOtp function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SendOtpInputSchema = z.object({
  email: z.string().email().describe('The email address to send the OTP to.'),
});
export type SendOtpInput = z.infer<typeof SendOtpInputSchema>;

const SendOtpOutputSchema = z.object({
  otp: z.string().length(6).describe('The 6-digit One-Time Password.'),
});
export type SendOtpOutput = z.infer<typeof SendOtpOutputSchema>;

export async function sendOtp(input: SendOtpInput): Promise<SendOtpOutput> {
  return sendOtpFlow(input);
}

const sendOtpFlow = ai.defineFlow(
  {
    name: 'sendOtpFlow',
    inputSchema: SendOtpInputSchema,
    outputSchema: SendOtpOutputSchema,
  },
  async (input) => {
    // In a real application, you would integrate with an email sending service (e.g., SendGrid, AWS SES) here.
    // For this prototype, we'll generate a random 6-digit OTP and log it to the console for testing.

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    console.log(`
    ================================================
    ======            OTP SIMULATION            ======
    ================================================
    
      Sending OTP to: ${input.email}
      Your OTP is: ${otp}
      
    ================================================
    `);

    return { otp };
  }
);
