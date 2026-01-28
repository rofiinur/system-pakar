// Konstanta untuk aplikasi sistem pakar

export const APP_NAME = 'Sistem Pakar Diagnosis Hardware'
export const APP_VERSION = '1.0.0'
export const APP_DESCRIPTION = 'Sistem pakar untuk diagnosis masalah perangkat keras komputer/laptop'

export const SEVERITY_LEVELS = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical'
}

export const SEVERITY_COLORS = {
  Low: '#10b981',
  Medium: '#f59e0b',
  High: '#ef4444',
  Critical: '#dc2626'
}

export const CONFIDENCE_LEVELS = {
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low'
}

export const YES_NO_OPTIONS = [
  { value: 'Ya', label: 'Ya' },
  { value: 'Tidak', label: 'Tidak' }
]

export const ERROR_MESSAGES = {
  INVALID_INPUT: 'Input gejala tidak valid',
  NO_MATCH: 'Tidak ada diagnosis yang cocok dengan gejala yang diberikan',
  NETWORK_ERROR: 'Terjadi kesalahan jaringan',
  UNKNOWN_ERROR: 'Terjadi kesalahan yang tidak terduga'
}

export const SUCCESS_MESSAGES = {
  DIAGNOSIS_COMPLETE: 'Diagnosis berhasil dilakukan',
  DATA_SAVED: 'Data berhasil disimpan'
}

export const API_ENDPOINTS = {
  DIAGNOSIS: '/api/diagnosis',
  SYMPTOMS: '/api/symptoms',
  HEALTH: '/api/health',
  BASE: '/api'
}

export const LOCAL_STORAGE_KEYS = {
  DIAGNOSIS_HISTORY: 'diagnosis_history',
  USER_PREFERENCES: 'user_preferences',
  SESSION_DATA: 'session_data'
}

export const PRINT_OPTIONS = {
  title: 'Hasil Diagnosis Hardware',
  styles: {
    fontSize: '12pt',
    margin: '1cm'
  }
}

export const THEME = {
  colors: {
    primary: '#667eea',
    secondary: '#764ba2',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    light: '#f3f4f6',
    dark: '#1f2937'
  },
  gradients: {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    danger: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
  }
}

export const VALIDATION_RULES = {
  MIN_SYMPTOMS: 1,
  MAX_SYMPTOMS: 6,
  REQUIRED_FIELDS: ['G1', 'G2', 'G3', 'G4', 'G5', 'G6']
}

export const PRINTABLE_FIELDS = [
  'name',
  'description',
  'severity',
  'solutions',
  'symptoms',
  'confidence'
]