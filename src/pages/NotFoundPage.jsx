import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div>
      <h2>404 - Halaman Tidak Ditemukan</h2>
      <p>Halaman yang kamu cari tidak tersedia.</p>

      <Link to="/">Kembali ke Beranda</Link>
    </div>
  );
}

export default NotFoundPage;