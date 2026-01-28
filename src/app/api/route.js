 import { NextResponse } from 'next/server'
 import logger from '../../utils/logger';
 
 
 
 export async function GET() {
   try {
     logger.info('Health check request received');
     
     return NextResponse.json({
       message: 'Sistem Pakar Diagnosis Hardware API',
       version: '1.0.0',
       status: 'healthy',
       endpoints: {
         diagnosis: 'POST /api/diagnosis',
         symptoms: 'GET /api/symptoms',
         diagnoses: 'GET /api/diagnoses',
         health: 'GET /api/health'
       },
       timestamp: new Date().toISOString()
     })
   } catch (error) {
     logger.error('Error in root API route', { error: error.message });
     return NextResponse.json(
       { error: 'Internal server error' },
       { status: 500 }
     )
   }
 }
 
 export async function POST(request) {
   try {
     const body = await request.json()
     return NextResponse.json({
       message: 'API endpoint ready',
       received: body,
       timestamp: new Date().toISOString()
     })
   } catch (error) {
     return NextResponse.json(
       { error: 'Invalid request' },
       { status: 400 }
     )
   }
 }