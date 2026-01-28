'use client'

import { useState, useEffect } from 'react'
import DiagnosisResult from '../../components/DiagnosisResult'
import { diagnoseHardware, SYMPTOMS } from '../../lib/expertSystem'
import { SearchIcon, ChartIcon, LightbulbIcon } from '../../components/Icons'

// Function to get diagnosis data from localStorage
const getStoredDiagnosis = () => {
  if (typeof window !== 'undefined') {
    const storedData = localStorage.getItem('currentDiagnosis');
    if (storedData) {
      const parsed = JSON.parse(storedData);
      return {
        diagnosis: parsed.diagnosis || null,
        symptoms: parsed.symptoms || null
      };
    }
  }
  return { diagnosis: null, symptoms: null };
};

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

export default function ResultPage() {
  const [diagnosis, setDiagnosis] = useState(null);
  const [submittedSymptoms, setSubmittedSymptoms] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load diagnosis data from localStorage on component mount
  useEffect(() => {
    const storedData = getStoredDiagnosis();
    setDiagnosis(storedData.diagnosis);
    setSubmittedSymptoms(storedData.symptoms);
    setIsLoading(false);
  }, []);

  const handleReset = () => {
    setDiagnosis(null);
    setSubmittedSymptoms(null);
    clearStoredDiagnosis();
  };

  // If no diagnosis is available, show a message directing to home page
  if (!diagnosis && !submittedSymptoms && !isLoading) {
    return (
      <div className="container">
        <div className="fade-in">
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <a href="/" className="nav-link" style={{ display: 'inline-block', marginBottom: '16px' }}>
              ← Kembali ke Beranda
            </a>
          </div>
          <h1 style={{
            textAlign: 'center',
            marginBottom: '12px',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontSize: '36px',
            fontWeight: '800',
            textShadow: '0 0 30px rgba(99, 102, 241, 0.3)'
          }}>
            Hasil Diagnosis Hardware
          </h1>
          <p style={{
            textAlign: 'center',
            color: '#94a3b8',
            marginBottom: '32px',
            fontSize: '18px',
            fontWeight: '500'
          }}>
            Dapatkan diagnosis profesional untuk masalah perangkat keras Anda
          </p>

          <div className="card" style={{
            padding: '32px',
            borderRadius: '20px',
            textAlign: 'center'
          }}>
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}><SearchIcon size={48} color="#93c5fd" /></div>
              <h3 style={{ color: '#93c5fd', fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>
                Belum Ada Data Diagnosis
              </h3>
              <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#cbd5e1', marginBottom: '24px' }}>
                Silakan lakukan diagnosis terlebih dahulu di halaman utama untuk melihat hasilnya di sini.
              </p>
            </div>

            <a
              href="/"
              style={{
                display: 'inline-block',
                padding: '12px 24px',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 10px 20px rgba(99, 102, 241, 0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Mulai Diagnosis Sekarang
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="fade-in">
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <a href="/" className="nav-link" style={{ display: 'inline-block', marginBottom: '16px' }}>
            ← Kembali ke Beranda
          </a>
        </div>
        <h1 style={{
          textAlign: 'center',
          marginBottom: '12px',
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontSize: '36px',
          fontWeight: '800',
          textShadow: '0 0 30px rgba(99, 102, 241, 0.3)'
        }}>
          Hasil Diagnosis Hardware
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#94a3b8',
          marginBottom: '32px',
          fontSize: '18px',
          fontWeight: '500'
        }}>
          Dapatkan diagnosis profesional untuk masalah perangkat keras Anda
        </p>

        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card" style={{
            padding: '32px',
            borderRadius: '20px',
            marginBottom: '0',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.2)'
          }}>
            <DiagnosisResult
              diagnosis={diagnosis}
              symptoms={submittedSymptoms}
              onReset={handleReset}
            />
          </div>

          {/* Quick Stats */}
          {diagnosis?.relevantDiagnoses && diagnosis.relevantDiagnoses.length > 0 && (
            <div className="card" style={{ padding: '24px', borderRadius: '16px' }}>
              <h3 style={{
                marginBottom: '16px',
                color: '#f1f5f9',
                fontSize: '20px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <span style={{
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px'
                }}><ChartIcon size={16} color="white" /></span>
                Ringkasan Hasil
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <div style={{
                  padding: '16px',
                  background: 'rgba(16, 185, 129, 0.1)',
                  borderRadius: '12px',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}>
                  <div style={{ color: '#6ee7b7', fontSize: '14px', marginBottom: '4px' }}>Total Gejala</div>
                  <div style={{ color: '#f1f5f9', fontSize: '24px', fontWeight: 'bold' }}>
                    {Object.values(submittedSymptoms).filter(v => v === 'Ya').length}
                  </div>
                </div>
                <div style={{
                  padding: '16px',
                  background: 'rgba(245, 158, 11, 0.1)',
                  borderRadius: '12px',
                  border: '1px solid rgba(245, 158, 11, 0.2)'
                }}>
                  <div style={{ color: '#fbbf24', fontSize: '14px', marginBottom: '4px' }}>Kemungkinan</div>
                  <div style={{ color: '#f1f5f9', fontSize: '24px', fontWeight: 'bold' }}>
                    {diagnosis.relevantDiagnoses.length} diagnosis
                  </div>
                </div>
                <div style={{
                  padding: '16px',
                  background: 'rgba(99, 102, 241, 0.1)',
                  borderRadius: '12px',
                  border: '1px solid rgba(99, 102, 241, 0.2)'
                }}>
                  <div style={{ color: '#a5b4fc', fontSize: '14px', marginBottom: '4px' }}>Tingkat Kepastian</div>
                  <div style={{ color: '#f1f5f9', fontSize: '24px', fontWeight: 'bold' }}>
                    {diagnosis.relevantDiagnoses.map(d => d.confidence).join(', ')}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Helpful Information */}
        <div style={{ marginTop: '32px' }} className="fade-in">
          <div className="card" style={{ padding: '24px', borderRadius: '16px' }}>
            <h3 style={{
              marginBottom: '16px',
              color: '#f1f5f9',
              fontSize: '20px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px'
              }}><LightbulbIcon size={16} color="white" /></span>
              Panduan Diagnosis
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
              <div style={{
                padding: '16px',
                background: 'rgba(99, 102, 241, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                borderLeft: '4px solid #6366f1'
              }}>
                <h4 style={{ color: '#a5b4fc', marginBottom: '8px', fontSize: '16px', fontWeight: '600' }}>1. Jujur & Akurat</h4>
                <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: '1.6' }}>
                  Jawab pertanyaan dengan jujur dan akurat sesuai dengan gejala yang benar-benar Anda alami.
                </p>
              </div>
              <div style={{
                padding: '16px',
                background: 'rgba(139, 92, 246, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(139, 92, 246, 0.2)',
                borderLeft: '4px solid #8b5cf6'
              }}>
                <h4 style={{ color: '#c4b5fd', marginBottom: '8px', fontSize: '16px', fontWeight: '600' }}>2. Perhatikan Detail</h4>
                <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: '1.6' }}>
                  Perhatikan setiap detail gejala untuk hasil diagnosis yang lebih akurat.
                </p>
              </div>
              <div style={{
                padding: '16px',
                background: 'rgba(245, 158, 11, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                borderLeft: '4px solid #f59e0b'
              }}>
                <h4 style={{ color: '#fbbf24', marginBottom: '8px', fontSize: '16px', fontWeight: '600' }}>3. Konsultasi Profesional</h4>
                <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: '1.6' }}>
                  Konsultasikan dengan teknisi profesional untuk penanganan lebih lanjut.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}