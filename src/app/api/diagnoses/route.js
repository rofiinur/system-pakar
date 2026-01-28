 import { NextResponse } from 'next/server';
 import expertSystemService from '../../../services/expertSystemService';
 import { createErrorResponse } from '../../../utils/errors';
 import logger from '../../../utils/logger';
 
 export async function GET() {
   const startTime = Date.now();
   
   try {
     const diagnoses = expertSystemService.getAllDiagnoses();
     
     logger.logApiRequest('GET', '/api/diagnoses', Date.now() - startTime, 200);
     
     return NextResponse.json({
       diagnoses,
       count: diagnoses.length,
       timestamp: new Date().toISOString()
     });
   } catch (error) {
     logger.error('Error retrieving diagnoses', { error: error.message });
     return createErrorResponse(error, 500);
   }
 }