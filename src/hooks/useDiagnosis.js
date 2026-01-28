'use client'

import { useState, useCallback } from 'react'
import { diagnoseHardware } from '../lib/expertSystem'

export function useDiagnosis() {
  const [diagnosis, setDiagnosis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [submittedSymptoms, setSubmittedSymptoms] = useState(null)

  const performDiagnosis = useCallback(async (symptoms) => {
    setLoading(true)
    setError(null)
    
    try {
      // Validasi input
      if (!symptoms || typeof symptoms !== 'object') {
        throw new Error('Input gejala tidak valid')
      }

      // Lakukan diagnosis lokal
      const result = diagnoseHardware(symptoms)
      
      setDiagnosis(result)
      setSubmittedSymptoms(symptoms)
      
      // Simpan ke localStorage untuk riwayat
      const history = JSON.parse(localStorage.getItem('diagnosis_history') || '[]')
      history.unshift({
        timestamp: new Date().toISOString(),
        symptoms,
        result
      })
      // Simpan maksimal 10 riwayat
      localStorage.setItem('diagnosis_history', JSON.stringify(history.slice(0, 10)))
      
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setDiagnosis(null)
    setError(null)
    setSubmittedSymptoms(null)
  }, [])

  const getHistory = useCallback(() => {
    try {
      return JSON.parse(localStorage.getItem('diagnosis_history') || '[]')
    } catch {
      return []
    }
  }, [])

  const clearHistory = useCallback(() => {
    localStorage.removeItem('diagnosis_history')
  }, [])

  return {
    diagnosis,
    loading,
    error,
    submittedSymptoms,
    performDiagnosis,
    reset,
    getHistory,
    clearHistory
  }
}