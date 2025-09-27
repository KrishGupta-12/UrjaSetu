'use server';

/**
 * @fileOverview AI-powered farm summary report generator.
 *
 * - generateFarmSummaryReport - A function that generates a summary report for a given farm.
 * - GenerateFarmSummaryReportInput - The input type for the generateFarmSummaryReport function.
 * - GenerateFarmSummaryReportOutput - The return type for the generateFarmSummaryReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFarmSummaryReportInputSchema = z.object({
  farmName: z.string().describe('The name of the farm to generate a report for.'),
  monthlyOutputsCsv: z
    .string()
    .describe(
      'The monthly output data for the farm in CSV format, including headers for month and kWh output.'
    ),
});
export type GenerateFarmSummaryReportInput = z.infer<
  typeof GenerateFarmSummaryReportInputSchema
>;

const GenerateFarmSummaryReportOutputSchema = z.object({
  report: z.string().describe('The generated summary report for the farm.'),
});
export type GenerateFarmSummaryReportOutput = z.infer<
  typeof GenerateFarmSummaryReportOutputSchema
>;

export async function generateFarmSummaryReport(
  input: GenerateFarmSummaryReportInput
): Promise<GenerateFarmSummaryReportOutput> {
  return generateFarmSummaryReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFarmSummaryReportPrompt',
  input: {schema: GenerateFarmSummaryReportInputSchema},
  output: {schema: GenerateFarmSummaryReportOutputSchema},
  prompt: `You are an AI assistant specializing in generating summary reports for solar farms.

  Based on the farm's name and monthly output data, generate a comprehensive summary report that highlights key performance metrics, overall health, and any potential issues or areas for improvement.
  Adhere to the output format specified in the schema.

  Farm Name: {{{farmName}}}
  Monthly Output Data (CSV):\n{{#if monthlyOutputsCsv}}{{{monthlyOutputsCsv}}}{{else}}No data provided{{/if}}\n`,
});

const generateFarmSummaryReportFlow = ai.defineFlow(
  {
    name: 'generateFarmSummaryReportFlow',
    inputSchema: GenerateFarmSummaryReportInputSchema,
    outputSchema: GenerateFarmSummaryReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
