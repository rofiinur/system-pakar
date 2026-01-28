import './globals.css'

export const metadata = {
  title: 'Sistem Pakar Diagnosis Hardware',
  description: 'Sistem pakar untuk diagnosis masalah perangkat keras komputer/laptop',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <div style={{
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
          minHeight: '100vh',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative background elements */}
          <div style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
            borderRadius: '50%',
            zIndex: 0,
            pointerEvents: 'none'
          }}></div>
          <div style={{
            position: 'absolute',
            bottom: '-30%',
            left: '-15%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
            borderRadius: '50%',
            zIndex: 0,
            pointerEvents: 'none'
          }}></div>
          
          {/* Navigation Header */}
          <nav style={{
            position: 'relative',
            zIndex: 10,
            padding: '20px 0',
            borderBottom: '1px solid rgba(148, 163, 184, 0.1)'
          }}>
            <div style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: 'white'
                }}>H</div>
                <span style={{
                  color: '#e2e8f0',
                  fontWeight: '700',
                  fontSize: '18px'
                }}>Hardware Diagnostics</span>
              </div>
              <div style={{
                display: 'flex',
                gap: '20px'
              }}>
                <a href="/" className="nav-link">
                  Beranda
                </a>
                <a href="/result" className="nav-link">
                  Hasil Diagnosis
                </a>
              </div>
            </div>
          </nav>
          
          <main style={{ position: 'relative', zIndex: 1 }}>
            {children}
          </main>
          
          {/* Footer */}
          <footer style={{
            position: 'relative',
            zIndex: 1,
            padding: '30px 0',
            marginTop: '60px',
            borderTop: '1px solid rgba(148, 163, 184, 0.1)'
          }}>
            <div style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 20px',
              textAlign: 'center',
              color: '#64748b',
              fontSize: '14px'
            }}>
              <p style={{ marginBottom: '8px' }}>© 2026 Sistem Pakar Diagnosis Hardware. All rights reserved.</p>
              <p style={{ fontSize: '12px', opacity: 0.7 }}>Berkembang dengan 💜 menggunakan Next.js</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}