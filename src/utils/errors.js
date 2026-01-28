 // Custom error classes for the expert system

 export class ValidationError extends Error {
   constructor(message) {
     super(message);
     this.name = 'ValidationError';
     this.status = 400;
   }
 }

 export class BusinessLogicError extends Error {
   constructor(message) {
     super(message);
     this.name = 'BusinessLogicError';
     this.status = 400;
   }
 }

 export class NotFoundError extends Error {
   constructor(message = 'Resource not found') {
     super(message);
     this.name = 'NotFoundError';
     this.status = 404;
   }
 }

 export class InternalServerError extends Error {
   constructor(message = 'Internal server error') {
     super(message);
     this.name = 'InternalServerError';
     this.status = 500;
   }
 }

 // Error handler for API routes
 export function handleApiError(error, defaultStatus = 500) {
   // Log the error for debugging
   console.error('API Error:', error);

   // Determine status code based on error type
   const status = error.status || defaultStatus;

   // Create consistent error response
   return {
     status,
     body: {
       error: {
         message: error.message || 'An unexpected error occurred',
         type: error.name || 'UnknownError',
         timestamp: new Date().toISOString(),
       }
     }
   };
 }

 // Format error response for Next.js API routes
 export function createErrorResponse(error, defaultStatus = 500) {
   const { status, body } = handleApiError(error, defaultStatus);
   
   return new Response(JSON.stringify(body), {
     status,
     headers: {
       'Content-Type': 'application/json',
     },
   });
 }

 export default {
   ValidationError,
   BusinessLogicError,
   NotFoundError,
   InternalServerError,
   handleApiError,
   createErrorResponse,
 };
