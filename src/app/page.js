'use client'

import { useState } from 'react'
import SymptomForm from '../components/SymptomForm'
import DiagnosisResult from '../components/DiagnosisResult'
import { diagnoseHardware, SYMPTOMS } from '../lib/expertSystem'
import { SearchIcon } from '../components/Icons'

// Function to store diagnosis data in localStorage
const storeDiagnosis = (diagnosis, symptoms) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('currentDiagnosis', JSON.stringify({
      diagnosis,
      symptoms
    }));
  }
};

// Function to clear stored diagnosis
const clearStoredDiagnosis = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('currentDiagnosis');
  }
};

export default function Home() {
  const [diagnosis, setDiagnosis] = useState(null)
  const [submittedSymptoms, setSubmittedSymptoms] = useState(null)

  const handleDiagnose = (symptoms) => {
    console.log('Input symptoms:', symptoms)
    const result = diagnoseHardware(symptoms)
    console.log('Diagnosis result:', result)
    setDiagnosis(result)
    setSubmittedSymptoms(symptoms)

    // Store the diagnosis data in localStorage for the result page
    storeDiagnosis(result, symptoms)
  }

  const handleReset = () => {
    setDiagnosis(null)
    setSubmittedSymptoms(null)

    // Clear the stored diagnosis data
    clearStoredDiagnosis()
  }

  return (
    <div className="container">
      <div className="fade-in">
        <h1 style={{
          textAlign: 'center',
          marginBottom: '8px',
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontSize: '32px',
          fontWeight: '800',
          textShadow: '0 0 30px rgba(99, 102, 241, 0.3)'
        }}>
          Sistem Pakar Diagnosis Hardware
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#94a3b8',
          marginBottom: '32px',
          fontSize: '18px',
          fontWeight: '500'
        }}>
          Identifikasi masalah perangkat keras komputer/laptop Anda
        </p>


        {!diagnosis ? (
          <SymptomForm onDiagnose={handleDiagnose} />
        ) : (
          <DiagnosisResult
            diagnosis={diagnosis}
            symptoms={submittedSymptoms}
            onReset={handleReset}
          />
        )}
      </div>

      <div style={{ marginTop: '32px' }} className="fade-in">
        <h3 style={{ marginBottom: '16px', color: '#f1f5f9', fontWeight: '600' }}>📋 Gejala yang Dapat Didiagnosis</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
          {SYMPTOMS.map((symptom, index) => (
            <div key={index} className="card" style={{
              padding: '16px',
              fontSize: '14px',
              borderRadius: '12px',
              border: '1px solid rgba(99, 102, 241, 0.2)',
              background: 'rgba(51, 65, 85, 0.3)',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                marginBottom: '8px' 
              }}>
                <span style={{
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {symptom.id}
                </span>
              </div>
              <p style={{ 
                color: '#cbd5e1', 
                lineHeight: '1.5',
                fontWeight: '500'
              }}>
                {symptom.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '32px' }} className="fade-in">
        <h3 style={{ marginBottom: '16px', color: '#f1f5f9', fontWeight: '600' }}>🎯 Cara Kerja Sistem</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          <div className="card" style={{ 
            padding: '20px', 
            borderLeft: '4px solid #6366f1',
            background: 'rgba(99, 102, 241, 0.1)'
          }}>
            <h4 style={{ color: '#a5b4fc', marginBottom: '12px', fontSize: '16px', fontWeight: '600' }}>
              1. Input Gejala
            </h4>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#cbd5e1' }}>
              Pengguna memasukkan gejala-gejala yang dialami pada perangkat keras komputer/laptop.
            </p>
          </div>
          <div className="card" style={{ 
            padding: '20px', 
            borderLeft: '4px solid #8b5cf6',
            background: 'rgba(139, 92, 246, 0.1)'
          }}>
            <h4 style={{ color: '#c4b5fd', marginBottom: '12px', fontSize: '16px', fontWeight: '600' }}>
              2. Analisis Sistem
            </h4>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#cbd5e1' }}>
              Sistem menganalisis gejala menggunakan aturan IF-THEN berdasarkan basis pengetahuan.
            </p>
          </div>
          <div className="card" style={{ 
            padding: '20px', 
            borderLeft: '4px solid #a855f7',
            background: 'rgba(168, 85, 247, 0.1)'
          }}>
            <h4 style={{ color: '#d8b4fe', marginBottom: '12px', fontSize: '16px', fontWeight: '600' }}>
              3. Hasil Diagnosis
            </h4>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#cbd5e1' }}>
              Sistem memberikan diagnosis kerusakan hardware beserta solusi yang direkomendasikan.
            </p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '32px' }} className="fade-in">
        <h3 style={{ marginBottom: '16px', color: '#f1f5f9', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '10px' }}><SearchIcon size={24} color="#f1f5f9" /> Jenis-jenis Diagnosis</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          <div className="card" style={{ 
            padding: '20px', 
            borderLeft: '4px solid #10b981',
            background: 'rgba(16, 185, 129, 0.1)'
          }}>
            <h4 style={{ color: '#6ee7b7', marginBottom: '12px', fontSize: '16px', fontWeight: '600' }}>Hardware Umum</h4>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#cbd5e1' }}>
              Baterai, layar, kipas, RAM, hard disk, speaker, dan port USB.
            </p>
          </div>
          <div className="card" style={{ 
            padding: '20px', 
            borderLeft: '4px solid #f59e0b',
            background: 'rgba(245, 158, 11, 0.1)'
          }}>
            <h4 style={{ color: '#fbbf24', marginBottom: '12px', fontSize: '16px', fontWeight: '600' }}>Komponen Inti</h4>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#cbd5e1' }}>
              Motherboard, prosesor, kartu grafis, dan BIOS.
            </p>
          </div>
          <div className="card" style={{ 
            padding: '20px', 
            borderLeft: '4px solid #6366f1',
            background: 'rgba(99, 102, 241, 0.1)'
          }}>
            <h4 style={{ color: '#a5b4fc', marginBottom: '12px', fontSize: '16px', fontWeight: '600' }}>Perangkat Tambahan</h4>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#cbd5e1' }}>
              Keyboard, touchpad, WiFi adapter, dan kamera.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}