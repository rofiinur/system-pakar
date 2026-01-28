 import { NextResponse } from 'next/server';
 import logger from '../../../utils/logger';
 
 export async function GET() {
   try {
     logger.info('Robots configuration request received');
     
     const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://localhost:3000';
     
     const robotsConfig = {
       robots: {
         userAgent: '*',
         allow: ['/'],
         disallow: [
           '/api/private',
           '/admin',
           '/dashboard'
         ],
         sitemap: `${baseUrl}/sitemap.xml`
       },
       rules: [
         {
           userAgent: '*',
           allow: '/',
           disallow: ['/api/private', '/admin']
         },
         {
           userAgent: 'Googlebot',
           allow: '/',
           crawlDelay: 1
         },
         {
           userAgent: 'Bingbot',
           allow: '/',
           crawlDelay: 1
         }
       ],
       lastUpdated: new Date().toISOString(),
       environment: process.env.NODE_ENV || 'development'
     };
     
     return NextResponse.json(robotsConfig);
   } catch (error) {
     logger.error('Error processing robots config request', { error: error.message });
     return NextResponse.json(
       { error: 'Failed to retrieve robots configuration' },
       { status: 500 }
     );
   }
 }