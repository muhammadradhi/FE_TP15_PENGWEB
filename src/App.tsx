import { useCallback, useEffect, useState } from 'react';
import { API_URL, fetchBackendHello } from './lib/api';

type ConnectionState =
  | { status: 'loading' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string };

function App() {
  const [connection, setConnection] = useState<ConnectionState>({
    status: 'loading',
  });

  const checkConnection = useCallback(async () => {
    setConnection({ status: 'loading' });
    try {
      const message = await fetchBackendHello();
      setConnection({ status: 'success', message });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Terjadi kesalahan tidak dikenal';
      setConnection({ status: 'error', message });
    }
  }, []);

  useEffect(() => {
    void checkConnection();
  }, [checkConnection]);

  const isOnline = connection.status === 'success';

  return (
    <main className="page">
      <header className="header">
        <p className="eyebrow">Tugas Pendahuluan Modul 15</p>
        <h1>Development vs Production</h1>
        <p className="subtitle">
          Halaman ini memeriksa koneksi frontend React ke endpoint backend
          NestJS yang tersedia.
        </p>
      </header>

      <section className="card" aria-labelledby="status-title">
        <div className="card-heading">
          <div>
            <h2 id="status-title">Status Backend</h2>
            <p className="endpoint">
              <span>Endpoint</span>
              <code>GET {API_URL.replace(/\/+$/, '')}/</code>
            </p>
          </div>
          <span
            className={`badge ${
              connection.status === 'loading'
                ? 'badge-loading'
                : isOnline
                  ? 'badge-online'
                  : 'badge-offline'
            }`}
          >
            {connection.status === 'loading'
              ? 'Memeriksa'
              : isOnline
                ? 'Terhubung'
                : 'Gagal'}
          </span>
        </div>

        <div className="result" role="status" aria-live="polite">
          {connection.status === 'loading' && (
            <p className="result-text muted">Menghubungi backend...</p>
          )}
          {connection.status === 'success' && (
            <>
              <p className="result-label">Respons backend</p>
              <pre className="result-code">{connection.message}</pre>
            </>
          )}
          {connection.status === 'error' && (
            <>
              <p className="result-label">Error</p>
              <p className="result-text error">{connection.message}</p>
              <p className="result-hint">
                Pastikan backend berjalan dan alamat <code>VITE_API_URL</code>{' '}
                sudah benar.
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          className="button"
          onClick={() => void checkConnection()}
          disabled={connection.status === 'loading'}
        >
          {connection.status === 'loading' ? 'Memeriksa...' : 'Periksa ulang'}
        </button>
      </section>

      <section className="info-grid" aria-label="Informasi konfigurasi">
        <article className="info-card">
          <h3>Konfigurasi API</h3>
          <p>
            Alamat backend dibaca dari variabel lingkungan{' '}
            <code>VITE_API_URL</code>. Nilai cadangannya{' '}
            <code>http://localhost:3001</code>.
          </p>
        </article>
        <article className="info-card">
          <h3>Endpoint Tersedia</h3>
          <p>
            Backend saat ini hanya menyediakan <code>GET /</code> yang
            mengembalikan teks <code>Hello World!</code>.
          </p>
        </article>
      </section>
    </main>
  );
}

export default App;
