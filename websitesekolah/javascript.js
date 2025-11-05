// ===== Efek klik pada galeri =====
document.querySelectorAll('.galeri-container img').forEach(img => {
  img.addEventListener('click', () => {
    alert(`Kamu membuka gambar: ${img.alt}`);
  });
});

// ===== Validasi Form Kontak =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nama = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const pesan = document.getElementById('pesan').value.trim();

  if (!nama || !email || !pesan) {
    alert('Semua kolom wajib diisi!');
    return;
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    alert('Masukkan email yang valid!');
    return;
  }

  alert('Pesan Anda berhasil dikirim. Terima kasih!');
  this.reset();
});
