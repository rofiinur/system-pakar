 import { NextResponse } from 'next/server';
 import expertSystemService from '../../../services/expertSystemService';
 import { validateDiagnosisRequest } from '../../../utils/validation';
 import { createErrorResponse } from '../../../utils/errors';
 import logger from '../../../utils/logger';
 
 export async function POST(request) {
   const startTime = Date.now();
   
   try {
     // Parse request body
     const body = await request.json();
     
     // Validate input using Zod schema
     const validatedBody = validateDiagnosisRequest(body);
     
     // Execute diagnosis using the service layer
     const result = expertSystemService.diagnoseHardware(validatedBody.symptoms);
     
     // Log successful diagnosis
     logger.logApiRequest('POST', '/api/diagnosis', Date.now() - startTime, 200);
     
     return NextResponse.json(result);
   } catch (error) {
     // Log the error
     logger.error('Error processing diagnosis', { 
       error: error.message, 
       duration: Date.now() - startTime 
     });
     
     // Return consistent error response
     return createErrorResponse(error, 500);
   }
 }
 
 export async function GET() {
   const startTime = Date.now();
   
   try {
     const response = {
       message: 'API Diagnosis Hardware - Gunakan POST untuk menganalisis gejala',
       endpoints: {
         post: '/api/diagnosis (untuk analisis gejala)',
         getSymptoms: '/api/symptoms (untuk mendapatkan daftar gejala)',
         getAllDiagnoses: '/api/diagnoses (untuk mendapatkan semua diagnosis)'
       },
       timestamp: new Date().toISOString()
     };
     
     logger.logApiRequest('GET', '/api/diagnosis', Date.now() - startTime, 200);
     
     return NextResponse.json(response);
   } catch (error) {
     logger.error('Error in diagnosis GET endpoint', { error: error.message });
     return createErrorResponse(error, 500);
   }
 }