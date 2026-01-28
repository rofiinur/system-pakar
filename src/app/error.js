'use client'

import { useEffect } from 'react'
import { WarningIcon } from '../components/Icons'

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Error occurred:', error)
  }, [error])

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)',
      color: 'white',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h2 style={{ fontSize: '32px', margin: '0 0 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
        <WarningIcon size={32} color="white" /> Terjadi Kesalahan
      </h2>
      <p style={{ fontSize: '16px', opacity: '0.9', marginBottom: '20px' }}>
        {error.message || 'Something went wrong!'}
      </p>
      <button
        onClick={reset}
        style={{
          padding: '12px 24px',
          background: 'white',
          color: '#f5576c',
          borderRadius: '8px',
          fontWeight: '600',
          border: 'none',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        Coba Lagi
      </button>
    </div>
  )
}