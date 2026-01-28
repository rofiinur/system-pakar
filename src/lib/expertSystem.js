// Redirect to the new service layer for backward compatibility
import expertSystemService from '../services/expertSystemService';

// Export the same functions as before for backward compatibility
export const diagnoseHardware = expertSystemService.diagnoseHardware.bind(expertSystemService);
export const getSelectedSymptoms = expertSystemService.getSelectedSymptoms.bind(expertSystemService);
export const getDiagnosisInfo = expertSystemService.getDiagnosisById.bind(expertSystemService);
export const getAllDiagnoses = expertSystemService.getAllDiagnoses.bind(expertSystemService);
export const SYMPTOMS = expertSystemService.getAllSymptoms();

// Export the service itself for direct use
export default expertSystemService;
