 import { z } from 'zod';

 // Schema for symptom input
 export const SymptomInputSchema = z.object({
   symptoms: z.record(z.string(), z.enum(['Ya', 'Tidak'])),
 });

 // Schema for single diagnosis request
 export const DiagnosisRequestSchema = z.object({
   symptoms: z.record(z.string(), z.enum(['Ya', 'Tidak']))
}).refine(data => Object.keys(data.symptoms).length >= 1, {
  message: 'At least one symptom must be provided'
});

 // Schema for symptom data
 export const SymptomSchema = z.object({
   id: z.string(),
   label: z.string(),
   description: z.string(),
 });

 // Schema for diagnosis data
 export const DiagnosisSchema = z.object({
   id: z.string(),
   name: z.string(),
   symptoms: z.record(z.string(), z.enum(['Ya', 'Tidak'])),
   description: z.string(),
   solutions: z.array(z.string()),
   severity: z.enum(['Low', 'Medium', 'High', 'Critical']),
 });

 // Validate symptoms input
 export function validateSymptomsInput(input) {
   try {
     return SymptomInputSchema.parse(input);
   } catch (error) {
     throw new Error(`Invalid symptoms input: ${error.errors.map(e => e.message).join(', ')}`);
   }
 }

 // Validate diagnosis request
 export function validateDiagnosisRequest(input) {
   try {
     return DiagnosisRequestSchema.parse(input);
   } catch (error) {
     throw new Error(`Invalid diagnosis request: ${error.errors.map(e => e.message).join(', ')}`);
   }
 }

 // Validate single symptom
 export function validateSymptom(symptom) {
   try {
     return SymptomSchema.parse(symptom);
   } catch (error) {
     throw new Error(`Invalid symptom: ${error.errors.map(e => e.message).join(', ')}`);
   }
 }

 // Validate diagnosis
 export function validateDiagnosis(diagnosis) {
   try {
     return DiagnosisSchema.parse(diagnosis);
   } catch (error) {
     throw new Error(`Invalid diagnosis: ${error.errors.map(e => e.message).join(', ')}`);
   }
 }

 export default {
   validateSymptomsInput,
   validateDiagnosisRequest,
   validateSymptom,
   validateDiagnosis,
   SymptomInputSchema,
   DiagnosisRequestSchema,
   SymptomSchema,
   DiagnosisSchema,
 };
