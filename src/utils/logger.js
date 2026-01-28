 // Structured logging utility for the expert system

 const LOG_LEVELS = {
   ERROR: 0,
   WARN: 1,
   INFO: 2,
   DEBUG: 3,
 };

 class Logger {
   constructor(level = 'INFO') {
     this.level = LOG_LEVELS[level.toUpperCase()] || LOG_LEVELS.INFO;
   }

   _shouldLog(level) {
     return LOG_LEVELS[level] <= this.level;
   }

   _log(level, message, meta = {}) {
     if (this._shouldLog(level)) {
       const logEntry = {
         timestamp: new Date().toISOString(),
         level,
         message,
         ...meta,
       };
       
       if (level === 'ERROR') {
         console.error(logEntry);
       } else if (level === 'WARN') {
         console.warn(logEntry);
       } else {
         console.log(logEntry);
       }
     }
   }

   error(message, meta = {}) {
     this._log('ERROR', message, meta);
   }

   warn(message, meta = {}) {
     this._log('WARN', message, meta);
   }

   info(message, meta = {}) {
     this._log('INFO', message, meta);
   }

   debug(message, meta = {}) {
     this._log('DEBUG', message, meta);
   }

   // Specialized logging for diagnosis operations
   logDiagnosis(diagnosisResult, symptoms) {
     this.info('Diagnosis completed', {
       diagnosisId: diagnosisResult.diagnosis?.id,
       confidence: diagnosisResult.confidence,
       matchPercentage: diagnosisResult.matchPercentage,
       symptomCount: Object.keys(symptoms || {}).length,
     });
   }

   // Specialized logging for API requests
   logApiRequest(method, path, duration, statusCode) {
     this.info('API Request', {
       method,
       path,
       duration,
       statusCode,
     });
   }
 }

 // Create a singleton logger instance
 const logger = new Logger(process.env.LOG_LEVEL || 'INFO');

 export default logger;

 export { Logger };
