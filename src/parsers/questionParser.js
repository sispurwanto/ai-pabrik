export function parseQuestion(question) {
  const q = question.toLowerCase();

  /* =====================
     DOMAIN DETECTION
  ===================== */
  let domain = 'produksi';

  if (
    q.includes('absen') ||
    q.includes('karyawan') ||
    q.includes('lembur') ||
    q.includes('hrd') ||
    q.includes('jadwal') ||
    q.includes('kpi') ||
    q.includes('cuti') ||
    q.includes('ijin') ||
    q.includes('gaji')
  ) domain = 'hrd';

  if (
    q.includes('mesin') ||
    q.includes('downtime') ||
    q.includes('maintenance') ||
    q.includes('kerusakan') ||
    q.includes('sparepart') ||
    q.includes('handal')
  ) domain = 'maintenance';

  if (
    q.includes('stok') ||
    q.includes('produksi') ||
    q.includes('return') ||
    q.includes('kadaluarsa') ||
    q.includes('rusak') ||
    q.includes('lokasi') ||
    q.includes('rak')
  ) domain = 'inventory';

  if (
    q.includes('standar') ||
    q.includes('reject') ||
    q.includes('passed') ||
    q.includes('catatan') 
  ) domain = 'quality';

  /* =====================
     INTENT DETECTION
  ===================== */
  let intent = 'monitoring';

  if (
    q.includes('kenapa') ||
    q.includes('mengapa') ||
    q.includes('penyebab')
  ) intent = 'analisis_masalah';

  if (
    q.includes('bandingkan') ||
    q.includes('dibanding')
  ) intent = 'perbandingan';

  if (
    q.includes('prediksi') ||
    q.includes('perkiraan')
  ) intent = 'prediksi';

  /* =====================
     FOCUS EXTRACTION
  ===================== */
  const focus = [];
  if (q.includes('output') || q.includes('produksi')) focus.push('output');
  if (q.includes('downtime')) focus.push('downtime');
  if (q.includes('karyawan') || q.includes('absen')) focus.push('manpower');
  if (q.includes('mesin')) focus.push('machine');

  /* =====================
     SHIFT
  ===================== */
  let shift = null;
  if (q.includes('shift 1')) shift = 1;
  if (q.includes('shift 2')) shift = 2;
  if (q.includes('shift 3')) shift = 3;

  /* =====================
     DATE RANGE
  ===================== */
  let dateRange = 'today';
  if (q.includes('kemarin')) dateRange = 'yesterday';
  if (q.includes('minggu')) dateRange = 'weekly';
  if (q.includes('bulan')) dateRange = 'monthly';

  return {
    originalQuestion: question,
    domain,
    intent,
    focus,
    shift,
    dateRange
  };
}
