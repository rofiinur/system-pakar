'use client'

import { useState } from 'react'
import { SYMPTOMS } from '../lib/expertSystem'
import styles from './SymptomForm.module.css'
import { WarningIcon, DocumentIcon, SearchIcon, ReloadIcon, CheckIcon, CrossIcon } from './Icons'

export default function SymptomForm({ onDiagnose }) {
  const [symptoms, setSymptoms] = useState({
    G1: null,
    G2: null,
    G3: null,
    G4: null,
    G5: null,
    G6: null,
    G7: null,
    G8: null,
    G9: null,
    G10: null,
    G11: null,
    G12: null,
    G13: null
  })
  const [error, setError] = useState('')

  const handleRadioChange = (symptomId, value) => {
    setSymptoms(prev => ({
      ...prev,
      [symptomId]: value
    }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validasi: semua gejala harus dipilih
    const allSelected = Object.values(symptoms).every(val => val !== null)
    
    if (!allSelected) {
      setError('Silakan pilih semua gejala (ya/tidak) sebelum melanjutkan diagnosis.')
      return
    }

    onDiagnose(symptoms)
  }

  const handleReset = () => {
    setSymptoms({
      G1: null,
      G2: null,
      G3: null,
      G4: null,
      G5: null,
      G6: null,
      G7: null,
      G8: null,
      G9: null,
      G10: null,
      G11: null,
      G12: null,
      G13: null
    })
    setError('')
  }

  const isFormValid = Object.values(symptoms).every(val => val !== null)

  return (
    <form onSubmit={handleSubmit} className="fade-in">
      <div className="info-card" style={{ marginBottom: '24px' }}>
        <h4 style={{ marginBottom: '12px', color: '#93c5fd', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <WarningIcon size={20} color="#93c5fd" /> Petunjuk Penggunaan
        </h4>
        <p style={{ fontSize: '15px', lineHeight: '1.7' }}>
          Jawab pertanyaan berikut sesuai dengan gejala yang dialami komputer/laptop Anda. 
          Pilih <CheckIcon size={16} color="#10b981" /> jika mengalami gejala tersebut, atau <CrossIcon size={16} color="#ef4444" /> jika tidak mengalaminya.
        </p>
      </div>

      <h3 style={{ 
        marginBottom: '24px', 
        color: '#f1f5f9',
        fontSize: '24px',
        fontWeight: '600',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px'
      }}>
        <DocumentIcon size={28} color="#f1f5f9" /> Pilih Gejala yang Dialami
      </h3>

      <div className={styles.symptomsGrid}>
        {SYMPTOMS.map((symptom) => (
          <div key={symptom.id} className={styles.inputGroup}>
            <label>
              <strong style={{ color: '#f1f5f9', fontSize: '15px' }}>{symptom.label}</strong>
              <span style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 'normal',
                color: '#94a3b8',
                marginTop: '6px',
                lineHeight: '1.5'
              }}>
                {symptom.description}
              </span>
            </label>
            <div className={styles.iconButtonGroup}>
              <button
                type="button"
                className={`${styles.iconButton} ${symptoms[symptom.id] === 'Ya' ? styles.yesSelected : ''}`}
                onClick={() => handleRadioChange(symptom.id, 'Ya')}
              >
                <svg className={styles.svgIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                type="button"
                className={`${styles.iconButton} ${symptoms[symptom.id] === 'Tidak' ? styles.noSelected : ''}`}
                onClick={() => handleRadioChange(symptom.id, 'Tidak')}
              >
                <svg className={styles.svgIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div className="warning-card" style={{
          marginBottom: '20px',
          animation: 'fadeIn 0.3s ease-in',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <WarningIcon size={20} color="#f59e0b" />
          <span style={{ fontWeight: '600' }}>{error}</span>
        </div>
      )}

      <div style={{ 
        display: 'flex', 
        gap: '16px', 
        marginTop: '32px',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={!isFormValid}
          style={{
            opacity: isFormValid ? 1 : 0.5,
            cursor: isFormValid ? 'pointer' : 'not-allowed',
            minWidth: '200px'
          }}
        >
          <SearchIcon size={18} color="white" style={{ marginRight: '8px' }} /> Diagnosis Sekarang
        </button>
        <button 
          type="button" 
          className="btn btn-secondary"
          onClick={handleReset}
          style={{ minWidth: '120px' }}
        >
          <ReloadIcon size={18} color="white" style={{ marginRight: '8px' }} /> Reset
        </button>
      </div>

      {!isFormValid && (
        <div style={{
          textAlign: 'center',
          marginTop: '20px',
          fontSize: '14px',
          color: '#94a3b8',
          fontStyle: 'italic'
        }}>
          Pilih semua gejala di atas untuk melanjutkan
        </div>
      )}
    </form>
  )
}
