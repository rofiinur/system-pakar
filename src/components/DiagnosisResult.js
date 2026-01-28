'use client'

import { getSelectedSymptoms } from '../lib/expertSystem'
import styles from './DiagnosisResult.module.css';
import { WarningIcon, LightbulbIcon, ReloadIcon } from './Icons'

export default function DiagnosisResult({ diagnosis, symptoms, onReset }) {
  const selectedSymptoms = symptoms ? getSelectedSymptoms(symptoms) : []

  if (!diagnosis || !diagnosis.diagnosis) {
    return (
      <div className={styles.noMatchContainer}>
        <div className={styles.noMatchCard}>
          <div className={styles.noMatchIcon}><WarningIcon size={48} color="#f59e0b" /></div>
          <h3 className={styles.noMatchTitle}>
            Tidak Ada Diagnosis Cocok
          </h3>
          <p className={styles.noMatchMessage}>
            {diagnosis?.message || 'Tidak ada diagnosis yang cocok dengan gejala yang diberikan.'}
          </p>
          <div className={styles.suggestionCard}>
            <h4 className={styles.suggestionTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><LightbulbIcon size={20} color="#fbbf24" /> Saran</h4>
            <p className={styles.suggestionText}>
              Jika Anda yakin ada masalah dengan perangkat keras, coba ulangi diagnosis dengan
              gejala yang lebih spesifik. Anda juga bisa berkonsultasi dengan teknisi profesional
              untuk pemeriksaan lebih lanjut.
            </p>
          </div>
          <button
            className={styles.resetButton}
            onClick={onReset}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <ReloadIcon size={18} color="white" /> Coba Lagi
          </button>
        </div>
      </div>
    )
  }

  const { relevantDiagnoses } = diagnosis



  // Warna berdasarkan tingkat kepercayaan - menggunakan variabel CSS untuk tema terang/gelap
  const confidenceColors = {
    'High': 'var(--high-confidence-color, #16a34a)',     // green-600
    'Medium': 'var(--medium-confidence-color, #d97706)',   // amber-600
    'Low': 'var(--low-confidence-color, #dc2626)'       // red-600
  }

  // Gunakan analisis komprehensif dari backend
  const comprehensiveAnalysis = diagnosis.comprehensiveAnalysis;
  const dynamicDescription = comprehensiveAnalysis?.summary || `Anda melaporkan ${symptoms ? Object.keys(symptoms).filter(key => symptoms[key] === 'Ya').length : 0} gejala yang mungkin menunjukkan kombinasi masalah pada perangkat keras Anda.`;

  return (
    <div className={styles.resultContainer}>
      {/* Diagnosis Overview Card */}
      <div className={styles.overviewCard}>
        <div className={styles.overviewHeader}>
          <h3 className={styles.overviewTitle}>
            Hasil Diagnosis ({relevantDiagnoses.length} kemungkinan ditemukan)
          </h3>
          <div className={styles.overviewStats}>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>Total Gejala:</span>
              <span className={styles.statValue}>{selectedSymptoms.length}/13</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statLabel}>Kepastian Tertinggi:</span>
              <span className={styles.statValue}>{relevantDiagnoses[0]?.confidence || 'N/A'}</span>
            </div>
          </div>
        </div>

        <div className={styles.analysisCard}>
          <h4 className={styles.analysisTitle}>Analisis Komprehensif</h4>
          <p className={styles.analysisText}>{dynamicDescription}</p>
        </div>
      </div>

      {/* Diagnosis Detail Cards */}
      {relevantDiagnoses && relevantDiagnoses.length > 0 && (
        <div className={styles.diagnosisList}>
          {relevantDiagnoses.map((relevant, index) => (
            <div key={index} className={styles.diagnosisCard}>
              <div className={styles.diagnosisHeader}>
                <div className={styles.diagnosisInfo}>
                  <div>
                    <h4 className={styles.diagnosisName}>{relevant.rule.name}</h4>
                    <p className={styles.diagnosisDescription}>{relevant.rule.description}</p>
                  </div>
                </div>
                <div className={styles.diagnosisMetrics}>
                  <div className={styles.metricItem}>
                    <span className={styles.metricLabel}>Kepercayaan:</span>
                    <span className={styles.metricValue} style={{ color: confidenceColors[relevant.confidence] }}>{relevant.confidence}</span>
                  </div>
                  <div className={styles.metricItem}>
                    <span className={styles.metricLabel}>Kecocokan:</span>
                    <span className={styles.metricValue}>{Math.round(relevant.score)}%</span>
                  </div>
                </div>
              </div>

              {/* Solusi Card */}
              <div className={styles.solutionCard}>
                <h5 className={styles.solutionTitle}>Solusi yang Direkomendasikan</h5>
                <ol className={styles.solutionList}>
                  {relevant.rule.solutions.map((solution, idx) => (
                    <li key={idx} className={styles.solutionItem}>{solution}</li>
                  ))}
                </ol>
              </div>


            </div>
          ))}
        </div>
      )}

      {/* Selected Symptoms Visualization */}
      <div className={styles.symptomsCard}>
        <h4 className={styles.symptomsTitle}>
          Gejala yang Dipilih ({selectedSymptoms.length} dari 13)
        </h4>
        <div className={styles.symptomsGrid}>
          {selectedSymptoms.length > 0 ? (
            selectedSymptoms.map((symptom) => (
              <span key={symptom.id} className={styles.symptomTag} title={symptom.description}>
                {symptom.label}
              </span>
            ))
          ) : (
            <p className={styles.noSymptomsText}>
              Tidak ada gejala yang dipilih
            </p>
          )}
        </div>
      </div>

      {/* Additional Information Card */}
      <div className={styles.infoCard}>
        <h4 className={styles.infoTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><WarningIcon size={20} color="#93c5fd" /> Informasi Tambahan</h4>
        <p className={styles.infoText}>
          Diagnosis ini didasarkan pada sistem pakar yang menggunakan aturan IF-THEN.
          Hasil ini merupakan saran awal dan bukan diagnosis final. Pastikan untuk
          melakukan pemeriksaan fisik atau berkonsultasi dengan teknisi profesional
          sebelum melakukan perbaikan yang signifikan.
        </p>
      </div>

      {/* Warning Card */}
      {(relevantDiagnoses && relevantDiagnoses.some(r => r.rule.severity === 'Critical' || r.confidence === 'Low')) && (
        <div className={styles.warningCard} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <WarningIcon size={24} color="#f59e0b" />
          <div className={styles.warningContent}>
            <strong>Perhatian:</strong>
            {relevantDiagnoses.some(r => r.rule.severity === 'Critical') && (
              <span> Salah satu diagnosis termasuk kategori kritis. Disarankan untuk segera konsultasi dengan teknisi profesional.</span>
            )}
            {relevantDiagnoses.some(r => r.confidence === 'Low') && (
              <span> Salah satu diagnosis memiliki tingkat kepercayaan rendah. Disarankan untuk melakukan pemeriksaan lebih lanjut oleh teknisi profesional.</span>
            )}
          </div>
        </div>
      )}

      {/* Action Panel */}
      <div className={styles.actionPanel}>
        <button
          className={styles.newDiagnosisButton}
          onClick={onReset}
        >
          Diagnosis Baru
        </button>
        <button
          className={styles.printButton}
          onClick={() => window.print()}
        >
          Cetak Hasil
        </button>
      </div>
    </div>
  )
}