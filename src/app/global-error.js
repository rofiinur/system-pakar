'use client'

import { WarningIcon } from '../components/Icons'

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body>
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
            <WarningIcon size={32} color="white" /> Kesalahan Global
          </h2>
          <p style={{ fontSize: '16px', opacity: '0.9', marginBottom: '20px' }}>
            {error.message || 'Terjadi kesalahan yang tidak terduga'}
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
      </body>
    </html>
  )
}