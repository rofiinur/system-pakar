 import { NextResponse } from 'next/server';
 import logger from '../../../utils/logger';
 
 export async function GET() {
   try {
     logger.info('Health check request received');
     
     const healthResponse = {
       status: 'healthy',
       timestamp: new Date().toISOString(),
       service: 'Sistem Pakar Diagnosis Hardware',
       version: '1.0.0',
       uptime: process.uptime(),
       memoryUsage: process.memoryUsage()
     };
     
     return NextResponse.json(healthResponse);
   } catch (error) {
     logger.error('Health check failed', { error: error.message });
     return NextResponse.json(
       { 
         status: 'unhealthy',
         error: 'Health check failed',
         timestamp: new Date().toISOString()
       },
       { status: 500 }
     );
   }
 }