import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '72px', margin: '0 0 20px 0' }}>404</h1>
      <h2 style={{ fontSize: '24px', margin: '0 0 10px 0' }}>Halaman Tidak Ditemukan</h2>
      <p style={{ fontSize: '16px', opacity: '0.9', marginBottom: '30px' }}>
        Halaman yang Anda cari tidak ada atau telah dipindahkan.
      </p>
      <Link href="/" style={{
        padding: '12px 24px',
        background: 'white',
        color: '#667eea',
        borderRadius: '8px',
        fontWeight: '600',
        textDecoration: 'none',
        transition: 'transform 0.2s'
      }}>
        Kembali ke Beranda
      </Link>
    </div>
  )
}