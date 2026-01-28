 import { Diagnosis } from '../models/Diagnosis';
 import { Symptom } from '../models/Symptom';
 import { BusinessLogicError, ValidationError } from '../utils/errors';
 import logger from '../utils/logger';
 
 /**
  * Expert System Service
  * Handles diagnosis logic with improved algorithms and error handling
  */
 export class ExpertSystemService {
   /**
    * Get all available symptoms
    * @returns {Array<Symptom>} List of all symptoms
    */
   getAllSymptoms() {
     try {
       const symptoms = Symptom.getAllSymptoms();
       logger.debug('Retrieved all symptoms', { count: symptoms.length });
       return symptoms;
     } catch (error) {
       logger.error('Failed to retrieve symptoms', { error: error.message });
       throw new BusinessLogicError('Failed to retrieve symptoms');
     }
   }
 
   /**
    * Get all available diagnoses
    * @returns {Array<Diagnosis>} List of all diagnoses
    */
   getAllDiagnoses() {
     try {
       const diagnoses = Diagnosis.getAllDiagnoses();
       logger.debug('Retrieved all diagnoses', { count: diagnoses.length });
       return diagnoses;
     } catch (error) {
       logger.error('Failed to retrieve diagnoses', { error: error.message });
       throw new BusinessLogicError('Failed to retrieve diagnoses');
     }
   }
 
   /**
    * Get a specific diagnosis by ID
    * @param {string} diagnosisId - The diagnosis ID
    * @returns {Diagnosis} The diagnosis object
    */
   getDiagnosisById(diagnosisId) {
     if (!diagnosisId) {
       throw new ValidationError('Diagnosis ID is required');
     }
 
     const diagnosis = Diagnosis.findById(diagnosisId);
     
     if (!diagnosis) {
       throw new BusinessLogicError(`Diagnosis with ID ${diagnosisId} not found`);
     }
 
     logger.debug('Retrieved diagnosis by ID', { diagnosisId });
     return diagnosis;
   }
 
   /**
    * Get a specific symptom by ID
    * @param {string} symptomId - The symptom ID
    * @returns {Symptom} The symptom object
    */
   getSymptomById(symptomId) {
     if (!symptomId) {
       throw new ValidationError('Symptom ID is required');
     }
 
     const symptom = Symptom.findById(symptomId);
     
     if (!symptom) {
       throw new BusinessLogicError(`Symptom with ID ${symptomId} not found`);
     }
 
     logger.debug('Retrieved symptom by ID', { symptomId });
     return symptom;
   }
 
   /**
    * Validate symptoms input
    * @param {Object} symptomsInput - Object with symptom IDs as keys and 'Ya'/'Tidak' as values
    * @returns {boolean} True if valid
    */
   validateSymptomsInput(symptomsInput) {
     if (!symptomsInput || typeof symptomsInput !== 'object') {
       throw new ValidationError('Symptoms must be a valid object');
     }
 
     const allSymptoms = Symptom.getAllSymptoms();
     const allSymptomIds = allSymptoms.map(s => s.id);
 
     // Validate each symptom ID exists and value is 'Ya' or 'Tidak'
     for (const [symptomId, value] of Object.entries(symptomsInput)) {
       if (!allSymptomIds.includes(symptomId)) {
         throw new ValidationError(`Invalid symptom ID: ${symptomId}`);
       }
 
       if (!['Ya', 'Tidak'].includes(value)) {
         throw new ValidationError(`Invalid value for symptom ${symptomId}: ${value}`);
       }
     }
 
     return true;
   }
 
   /**
    * Generate detailed analysis based on selected symptoms
    * @param {Object} symptoms - Symptoms input
    * @returns {Object} Comprehensive analysis
    */
   generateComprehensiveAnalysis(symptoms) {
     const selectedSymptoms = this.getSelectedSymptoms(symptoms);
     const symptomCount = selectedSymptoms.length;
     
     // Group symptoms by category
     const categories = {
       'Daya': ['G1'],
       'Tampilan': ['G2', 'G12'],
       'Pendinginan': ['G3'],
       'Performa': ['G4'],
       'Audio': ['G5'],
       'I/O': ['G6', 'G7', 'G8', 'G9', 'G10'],
       'Penyimpanan': ['G11'],
       'BIOS': ['G13']
     };
     
     // Calculate symptoms per category
     const categoryCounts = {};
     selectedSymptoms.forEach(symptom => {
       for (const [category, symptomIds] of Object.entries(categories)) {
         if (symptomIds.includes(symptom.id)) {
           if (!categoryCounts[category]) {
             categoryCounts[category] = [];
           }
           categoryCounts[category].push(symptom);
         }
       }
     });
     
     // Generate analysis description
     let analysis = '';
     
     if (symptomCount === 1) {
       analysis = `Anda melaporkan 1 gejala: ${selectedSymptoms[0].label}. `;
       analysis += `Gejala ini menunjukkan adanya kemungkinan masalah pada ${selectedSymptoms[0].description.toLowerCase()}. `;
     } else if (symptomCount <= 3) {
       const symptomLabels = selectedSymptoms.map(s => s.label).join(', ');
       analysis = `Anda melaporkan ${symptomCount} gejala: ${symptomLabels}. `;
       analysis += `Kombinasi gejala ini menunjukkan adanya kemungkinan masalah pada beberapa komponen perangkat keras. `;
     } else {
       analysis = `Anda melaporkan ${symptomCount} gejala yang tersebar di berbagai komponen perangkat keras. `;
       
       const affectedCategories = Object.keys(categoryCounts);
       if (affectedCategories.length > 0) {
         analysis += `Gejala-gejala ini memengaruhi `;
         const categoryDescriptions = [];
         
         for (const [category, symptomsInCategory] of Object.entries(categoryCounts)) {
           if (symptomsInCategory.length === 1) {
             categoryDescriptions.push(`${category} (${symptomsInCategory[0].label})`);
           } else {
             categoryDescriptions.push(`${category} (${symptomsInCategory.length} gejala)`);
           }
         }
         
         analysis += `${categoryDescriptions.join(', ')}. `;
       }
       
       if (symptomCount >= 6) {
         analysis += `Jumlah gejala yang banyak menunjukkan adanya kemungkinan kerusakan multipel atau masalah sistemik pada perangkat Anda. `;
       }
     }
     
     analysis += `Berdasarkan kombinasi gejala yang Anda alami, sistem merekomendasikan untuk melakukan pemeriksaan menyeluruh terhadap komponen-komponen yang terkait.`;
     
     return {
       summary: analysis,
       symptomCount,
       categories: categoryCounts,
       recommendations: this.generateRecommendations(categoryCounts, symptomCount)
     };
   }
 
   /**
    * Get selected symptoms from input
    * @param {Object} symptoms - Symptoms input
    * @returns {Array<Symptom>} List of selected symptoms
    */
   getSelectedSymptoms(symptoms) {
     const selected = [];
     for (const [id, value] of Object.entries(symptoms || {})) {
       if (value === 'Ya') {
         const symptom = Symptom.findById(id);
         if (symptom) {
           selected.push(symptom);
         }
       }
     }
     return selected;
   }
 
   /**
    * Generate recommendations based on category counts
    * @param {Object} categoryCounts - Categories and their symptoms
    * @param {number} symptomCount - Total number of symptoms
    * @returns {Array<string>} List of recommendations
    */
   generateRecommendations(categoryCounts, symptomCount) {
     const recommendations = [];
     
     if (symptomCount >= 5) {
       recommendations.push("Melakukan pemeriksaan menyeluruh oleh teknisi profesional");
       recommendations.push("Mempertimbangkan penggantian komponen secara bertahap");
     }
     
     if (categoryCounts['Daya']) {
       recommendations.push("Memeriksa sistem daya (baterai, charger, konektor)");
     }
     
     if (categoryCounts['Tampilan']) {
       recommendations.push("Memeriksa kabel fleksibel layar dan kartu grafis");
     }
     
     if (categoryCounts['Pendinginan']) {
       recommendations.push("Membersihkan sistem pendingin dan mengganti thermal paste");
     }
     
     if (categoryCounts['Performa']) {
       recommendations.push("Memeriksa RAM dan sistem pendingin");
     }
     
     if (categoryCounts['Penyimpanan']) {
       recommendations.push("Melakukan backup data penting segera");
     }
     
     if (categoryCounts['BIOS']) {
       recommendations.push("Melakukan reset BIOS atau update firmware");
     }
     
     if (recommendations.length === 0) {
       recommendations.push("Melakukan pemeriksaan menyeluruh oleh teknisi");
     }
     
     return recommendations;
   }
 
   /**
    * Main diagnosis algorithm with improved scoring
    * @param {Object} symptomsInput - Symptoms input from user
    * @returns {Object} Diagnosis result with confidence levels
    */
   diagnoseHardware(symptomsInput) {
     // Validate input first
     this.validateSymptomsInput(symptomsInput);
     
     const startTime = Date.now();
     
     // Get all available diagnoses
     const allDiagnoses = Diagnosis.getAllDiagnoses();
     
     // Array to store diagnosis scores
     const diagnosisScores = [];
     
     // Process each diagnosis rule
     for (const rule of allDiagnoses) {
       let score = 0;
       let maxPossibleScore = 0;
       let matchedSymptoms = 0;
       let totalRelevantSymptoms = 0;
       let positiveMatches = 0;
       let positiveMismatches = 0;
       let negativeMatches = 0;
       let negativeMismatches = 0;
 
       // Iterate through all symptoms in the rule
       for (const [symptomId, expectedValue] of Object.entries(rule.symptoms)) {
         const actualValue = symptomsInput[symptomId];
         
         // Only consider symptoms that were provided by the user
         if (actualValue !== undefined) {
           totalRelevantSymptoms++;
           
           if (expectedValue === 'Ya') {
             // Positive symptom
             if (actualValue === 'Ya') {
               // Match! Add higher weight
               score += 2;
               positiveMatches++;
               matchedSymptoms++;
             } else {
               // Mismatch - penalty
               score -= 3;
               positiveMismatches++;
             }
           } else if (expectedValue === 'Tidak') {
             // Negative symptom
             if (actualValue === 'Tidak') {
               // Match! Add lower weight
               score += 1;
               negativeMatches++;
               matchedSymptoms++;
             } else {
               // Mismatch - lighter penalty
               score -= 1;
               negativeMismatches++;
             }
           }
           
           // Add to maximum possible score
           maxPossibleScore += expectedValue === 'Ya' ? 2 : 1;
         } else {
           // If symptom not provided, still add to max score calculation
           maxPossibleScore += expectedValue === 'Ya' ? 2 : 1;
         }
       }
       
       // Normalize score to 0-100 range
       let normalizedScore = 0;
       if (maxPossibleScore > 0) {
         normalizedScore = Math.max(0, (score / maxPossibleScore) * 100);
       }
       
       // Calculate match percentage based on relevant symptoms
       const matchPercentage = totalRelevantSymptoms > 0 
         ? Math.round((matchedSymptoms / totalRelevantSymptoms) * 100) 
         : 0;
 
       diagnosisScores.push({
         rule,
         score: normalizedScore,
         matchPercentage,
         positiveMatches,
         positiveMismatches,
         negativeMatches,
         negativeMismatches,
         totalRelevantSymptoms,
         matchedSymptoms,
         maxPossibleScore
       });
     }
 
     // Sort by score (descending)
     diagnosisScores.sort((a, b) => b.score - a.score);
 
     // Filter valid diagnoses (positive scores)
     const validDiagnoses = diagnosisScores.filter(d => d.score > 0);
 
     // Handle case where no diagnosis matches
     if (validDiagnoses.length === 0) {
       const result = {
         diagnosis: null,
         message: 'Tidak ada diagnosis yang cocok dengan gejala yang diberikan.',
         confidence: 'Low',
         matchPercentage: 0,
         partialMatch: false,
         details: {},
         relevantDiagnoses: []
       };
       
       logger.logDiagnosis(result, symptomsInput);
       logger.info('Diagnosis completed - no matches', { duration: Date.now() - startTime });
       
       return result;
     }
 
     // Get top diagnosis
     const topDiagnosis = validDiagnoses[0];
 
     // Determine confidence level
     let confidence = 'Low';
     if (topDiagnosis.score >= 75) {
       confidence = 'High';
     } else if (topDiagnosis.score >= 40) {
       confidence = 'Medium';
     }
 
     // Get selected symptom count
     const selectedSymptomCount = Object.values(symptomsInput).filter(value => value === 'Ya').length;
 
     // Filter relevant diagnoses
     const relevantDiagnoses = validDiagnoses
       .filter(d => {
         // Include diagnoses with positive score OR
         // diagnoses with some matching symptoms (min 2) even with low score
         return d.score > 0 || (d.matchedSymptoms >= 2 && selectedSymptomCount > 2);
       })
       .map(d => ({
         rule: d.rule,
         confidence: this.calculateConfidenceFromScore(d.score),
         matchRatio: d.matchPercentage / 100,
         score: d.score,
         matchedSymptomsCount: d.matchedSymptoms
       }))
       // Sort again by score
       .sort((a, b) => b.score - a.score);
 
     // Get selected symptom details
     const selectedSymptomDetails = this.getSelectedSymptoms(symptomsInput);
 
     // Generate comprehensive analysis
     const comprehensiveAnalysis = this.generateComprehensiveAnalysis(symptomsInput);
 
     const result = {
       diagnosis: topDiagnosis.rule,
       symptoms: symptomsInput,
       confidence: confidence,
       matchPercentage: Math.round(topDiagnosis.score),
       partialMatch: topDiagnosis.positiveMismatches > 0,
       comprehensiveAnalysis,
       relevantDiagnoses,
       details: {
         matchedSymptoms: topDiagnosis.matchedSymptoms,
         totalRelevantSymptoms: topDiagnosis.totalRelevantSymptoms,
         positiveMatches: topDiagnosis.positiveMatches,
         positiveMismatches: topDiagnosis.positiveMismatches,
         negativeMatches: topDiagnosis.negativeMatches,
         negativeMismatches: topDiagnosis.negativeMismatches,
         totalScore: topDiagnosis.score,
         foundMatchingDiagnosis: true,
         allSymptomsMatch: topDiagnosis.positiveMismatches === 0 && topDiagnosis.negativeMismatches === 0,
         allPositiveSymptomsMatched: topDiagnosis.positiveMismatches === 0,
         inputSymptomsMatched: topDiagnosis.matchedSymptoms,
         inputSymptomsMismatched: topDiagnosis.positiveMismatches + topDiagnosis.negativeMismatches,
         priorityScore: topDiagnosis.score,
         selectedSymptomDetails: selectedSymptomDetails
       }
     };
 
     logger.logDiagnosis(result, symptomsInput);
     logger.info('Diagnosis completed successfully', { 
       duration: Date.now() - startTime,
       confidence: result.confidence,
       diagnosisId: result.diagnosis?.id 
     });
 
     return result;
   }
 
   /**
    * Calculate confidence level from score
    * @param {number} score - Score from 0-100
    * @returns {string} Confidence level
    */
   calculateConfidenceFromScore(score) {
     if (score >= 75) return 'High';
     if (score >= 40) return 'Medium';
     return 'Low';
   }
 }
 
 // Create singleton instance
 const expertSystemService = new ExpertSystemService();
 
 export default expertSystemService;
