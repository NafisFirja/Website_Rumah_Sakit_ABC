// 1. Toggle Menu Mobile
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// 2. Filter Kategori Layanan
const filterBtns = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.service-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update tampilan tombol aktif
    filterBtns.forEach(b => {
      b.classList.remove('bg-brand-600', 'text-white', 'shadow-sm');
      b.classList.add('bg-white', 'text-slate-600', 'border', 'border-slate-200');
    });
    btn.classList.add('bg-brand-600', 'text-white', 'shadow-sm');
    btn.classList.remove('bg-white', 'text-slate-600', 'border', 'border-slate-200');

    const selectedFilter = btn.getAttribute('data-filter');

    serviceCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (selectedFilter === 'all' || category === selectedFilter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// 3. Accordion FAQ Interaktif
const faqBtns = document.querySelectorAll('.faq-btn');
faqBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector('i');
    const isOpen = !content.classList.contains('hidden');

    // Tutup semua FAQ lain
    document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
    document.querySelectorAll('.faq-btn i').forEach(i => i.classList.remove('rotate-180'));

    if (!isOpen) {
      content.classList.remove('hidden');
      icon.classList.add('rotate-180');
    }
  });
});

// 4. Modal Pemesanan Layanan
const bookingModal = document.getElementById('booking-modal');
const serviceSelect = document.getElementById('service-select');
const bookingForm = document.getElementById('booking-form');
const bookingConfirmation = document.getElementById('booking-confirmation');
const bookingSummaryBox = document.getElementById('booking-summary-box');
const visitDateInput = document.getElementById('visit-date');

// Set default tanggal hari ini
const today = new Date().toISOString().split('T')[0];
visitDateInput.value = today;
visitDateInput.min = today;

function openBookingModal(serviceName) {
  bookingForm.classList.remove('hidden');
  bookingConfirmation.classList.add('hidden');

  // Pilih layanan otomatis jika cocok dengan opsi
  let found = false;
  for (let i = 0; i < serviceSelect.options.length; i++) {
    if (serviceSelect.options[i].value === serviceName) {
      serviceSelect.selectedIndex = i;
      found = true;
      break;
    }
  }
  if (!found && serviceName) {
    const newOpt = new Option(serviceName, serviceName, true, true);
    serviceSelect.add(newOpt);
  }

  bookingModal.classList.remove('hidden');
  bookingModal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  bookingModal.classList.add('hidden');
  bookingModal.classList.remove('flex');
  document.body.style.overflow = '';
}

// Tutup modal saat klik area backdrop gelap
bookingModal.addEventListener('click', (e) => {
  if (e.target === bookingModal) {
    closeBookingModal();
  }
});

// Proses Submit Form & Redirect ke WhatsApp Rumah Sakit ABC
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const service = serviceSelect.value;
  const name = document.getElementById('patient-name').value.trim();
  const wa = document.getElementById('patient-wa').value.trim();
  const visitType = document.getElementById('visit-type').value;
  const date = visitDateInput.value;
  const notes = document.getElementById('patient-notes').value.trim();

  // Tampilkan ringkasan konfirmasi di modal
  bookingSummaryBox.innerHTML = `
    <p><strong>Layanan:</strong> ${service}</p>
    <p><strong>Nama Pasien:</strong> ${name}</p>
    <p><strong>No. WhatsApp:</strong> ${wa}</p>
    <p><strong>Jenis Pelayanan:</strong> ${visitType}</p>
    <p><strong>Tanggal:</strong> ${date}</p>
    <p><strong>Alamat / Keluhan:</strong> ${notes}</p>
  `;

  bookingForm.classList.add('hidden');
  bookingConfirmation.classList.remove('hidden');

  // Format pesan otomatis ke WhatsApp RS ABC
  const waMessage = `Halo *Rumah Sakit ABC*, saya ingin memesan layanan kesehatan:\n\n` +
    `• *Layanan:* ${service}\n` +
    `• *Nama Pasien:* ${name}\n` +
    `• *No. HP/WA:* ${wa}\n` +
    `• *Jenis:* ${visitType}\n` +
    `• *Tanggal:* ${date}\n` +
    `• *Alamat & Keluhan:* ${notes}\n\n` +
    `Mohon informasi jadwal dan ketersediaan tim medis. Terima kasih.`;

  const waUrl = `https://wa.me/6285129640490?text=${encodeURIComponent(waMessage)}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
});

// 5. Kalkulator Risiko Jantung
const riskForm = document.getElementById('risk-form');
const riskSubmit = document.getElementById('risk-submit');
const riskResult = document.getElementById('risk-result');
const riskState = { gender: null, smoke: null };

document.querySelectorAll('#risk-form [data-group]').forEach(group => {
  const key = group.getAttribute('data-group');
  group.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      riskState[key] = btn.getAttribute('data-value');
      checkRiskForm();
    });
  });
});

function checkRiskForm() {
  const weight = parseFloat(document.getElementById('risk-weight').value);
  const height = parseFloat(document.getElementById('risk-height').value);
  const age = document.getElementById('risk-age').value;
  const bp = document.getElementById('risk-bp').value;
  const ok = riskState.gender && riskState.smoke && weight > 0 && height > 0 && age !== '' && bp !== '';
  riskSubmit.disabled = !ok;
}

['risk-weight', 'risk-height'].forEach(id => document.getElementById(id).addEventListener('input', checkRiskForm));
['risk-age', 'risk-bp'].forEach(id => document.getElementById(id).addEventListener('change', checkRiskForm));

riskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (riskSubmit.disabled) return;

  const weight = parseFloat(document.getElementById('risk-weight').value);
  const height = parseFloat(document.getElementById('risk-height').value) / 100;
  const bmi = weight / (height * height);
  const agePts = parseInt(document.getElementById('risk-age').value, 10);
  const bpPts = parseInt(document.getElementById('risk-bp').value, 10);

  // Skor sederhana: usia, jenis kelamin, merokok, BMI, tekanan darah
  let score = agePts + bpPts;
  if (riskState.gender === 'Laki-laki') score += 1;
  if (riskState.smoke === 'Ya') score += 2;
  if (bmi >= 30) score += 2;
  else if (bmi >= 25) score += 1;

  let level, advice;
  if (score <= 2) {
    level = 'Risiko Rendah';
    advice = 'Pertahankan pola hidup sehat: olahraga rutin, makan seimbang, dan cek kesehatan berkala.';
  } else if (score <= 5) {
    level = 'Risiko Sedang';
    advice = 'Perbaiki gaya hidup dan pertimbangkan pemeriksaan kesehatan lanjutan untuk memantau kondisi jantung Anda.';
  } else {
    level = 'Risiko Tinggi';
    advice = 'Sebaiknya segera konsultasi dengan dokter dan lakukan pemeriksaan jantung yang lebih lengkap.';
  }

  document.getElementById('risk-level').textContent = level;
  document.getElementById('risk-detail').textContent = `Skor: ${score} • BMI: ${bmi.toFixed(1)}`;
  document.getElementById('risk-advice').textContent = advice;
  riskResult.classList.remove('hidden');
  riskResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Tombol "Lihat Paket Medical Check Up": geser ke kartu MCU lalu buka form pemesanan
function goToMedicalCheckUp() {
  // Pastikan kartu MCU terlihat (jika filter layanan sedang aktif)
  const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
  if (allBtn) allBtn.click();
  const card = document.getElementById('paket-mcu');
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.add('ring-4', 'ring-brand-300');
    setTimeout(() => card.classList.remove('ring-4', 'ring-brand-300'), 2500);
  }
}
