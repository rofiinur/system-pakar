 import { NextResponse } from 'next/server';
 import expertSystemService from '../../../services/expertSystemService';
 import { createErrorResponse } from '../../../utils/errors';
 import logger from '../../../utils/logger';
 
 export async function GET() {
   const startTime = Date.now();
   
   try {
     const symptoms = expertSystemService.getAllSymptoms();
     
     logger.logApiRequest('GET', '/api/symptoms', Date.now() - startTime, 200);
     
     return NextResponse.json({
       symptoms,
       count: symptoms.length,
       timestamp: new Date().toISOString()
     });
   } catch (error) {
     logger.error('Error retrieving symptoms', { error: error.message });
     return createErrorResponse(error, 500);
   }
 }