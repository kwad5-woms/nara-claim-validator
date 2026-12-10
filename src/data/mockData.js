import { assets } from '../assets';
import mobileMockData from './mobileMockData.json';

export const DEMO_USER = {
  name: 'Ayu Wulandari',
  username: 'ayu.validator',
  password: 'DemoClaim26',
  role: 'Validator Klaim',
  department: 'Operasional',
  unit: 'Operasional Asuransi',
  email: 'ayu.wulandari@naramob.example',
};

export const REMARK_PRESETS = [
  'Dokumen pendukung belum lengkap.',
  'Nomor polisi tidak sesuai dengan STNK.',
  'Foto kerusakan tidak cukup jelas.',
];

export const REVISE_PRESETS = [
  'Foto kerusakan sisi terdampak perlu diambil lebih dekat dan jelas.',
  'Mohon unggah ulang foto STNK karena tulisan kurang terbaca.',
  'Lengkapi bukti foto tampak keseluruhan kendaraan beserta pelat nomor.',
];

export const PIC_REJECT_NOTE =
  'Mohon perjelas foto kerusakan dan lengkapi bukti pendukung.';

export const LEAD_TIME_BUCKETS = [
  { key: 'same_day', label: 'Same Day' },
  { key: '1_day', label: '1 Day' },
  { key: '2_day', label: '2 Day' },
  { key: '3_day', label: '3 Day' },
  { key: 'gt_3_day', label: '> 3 Day' },
];

export const MOBILE_MASTER_DATA = mobileMockData.masterData;
export const MOBILE_CUSTOMER = mobileMockData.customer;

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const MONTHS_FULL = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

function parseIsoParts(iso) {
  if (!iso || typeof iso !== 'string') return null;
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!match) return null;
  return {
    year: match[1],
    monthIdx: Number(match[2]) - 1,
    day: match[3],
    hour: match[4],
    minute: match[5],
  };
}

function formatDateShort(iso) {
  const p = parseIsoParts(iso);
  if (!p) return '—';
  return `${p.day} ${MONTHS_SHORT[p.monthIdx]} ${p.year}`;
}

function formatDateFull(iso) {
  const p = parseIsoParts(iso);
  if (!p) return '—';
  return `${p.day} ${MONTHS_FULL[p.monthIdx]} ${p.year}`;
}

function formatDateTimeWib(iso) {
  const p = parseIsoParts(iso);
  if (!p) return '—';
  return `${p.day} ${MONTHS_FULL[p.monthIdx]} ${p.year} · ${p.hour}.${p.minute} WIB`;
}

function formatPhone(rawPhone) {
  if (!rawPhone) return '—';
  const digits = String(rawPhone).replace(/\D/g, '');
  if (digits.length === 12) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 8)} ${digits.slice(8)}`;
  }
  return rawPhone;
}

function computeLeadTimeBucket(startIso, endIso) {
  if (!startIso || !endIso) return 'same_day';
  const start = new Date(startIso).getTime();
  const end = new Date(endIso).getTime();
  if (Number.isNaN(start) || Number.isNaN(end)) return 'same_day';
  const diffDays = Math.floor((end - start) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'same_day';
  if (diffDays === 1) return '1_day';
  if (diffDays === 2) return '2_day';
  if (diffDays === 3) return '3_day';
  return 'gt_3_day';
}

function mapMobileClaim(item, customer) {
  const suffix = item.nomorKlaim.split('-').pop() || '0000';
  const timeline = Array.isArray(item.timeline) ? item.timeline : [];
  const validationStep = timeline.find((t) => t.tahap === 'Claim Validation');
  const spkStep = timeline.find((t) => t.tahap === 'Surat Perintah Kerja (SPK)');

  let status = 'IN PROGRESS';
  let validationResult = null;
  let validatedDate = '—';
  let spkSent = false;
  let spkSentAt = null;

  if (item.status === 'Revise') {
    status = 'CUSTOMER REVISE';
  } else if (item.status === 'Rejected') {
    status = 'NOT VALID';
    validationResult = 'NOT VALID';
    validatedDate = formatDateFull(validationStep?.waktu || item.tanggalPengajuan);
  } else if (item.status === 'Close') {
    status = 'APPROVED';
    validationResult = 'VALID';
    validatedDate = formatDateFull(validationStep?.waktu || item.tanggalPengajuan);
    spkSent = spkStep?.status === 'Completed';
    spkSentAt = spkSent ? formatDateFull(spkStep?.waktu) : null;
  } else if (
    item.status === 'In Progress' &&
    item.tahapSaatIni === 'Claim Approval'
  ) {
    status = 'VALID';
    validationResult = 'VALID';
    validatedDate = formatDateFull(validationStep?.waktu || item.tanggalPengajuan);
  } else {
    status = 'IN PROGRESS';
  }

  const damages = (item.kerusakan || []).map((dmg, idx) => ({
    id: `dmg-${suffix}-${idx + 1}`,
    title: `Kerusakan #${idx + 1}`,
    report: dmg.area,
    component: dmg.komponen,
    condition: dmg.kondisi,
    photoUrl:
      Array.isArray(dmg.foto) && dmg.foto.length > 0
        ? dmg.foto[0]
        : assets.damagePhoto,
  }));

  const damageSummary = damages
    .map((d) => `${d.report} (${d.component} - ${d.condition})`)
    .join(', ');
  const affectedComponents = [
    ...new Set(damages.map((d) => d.component)),
  ].join(' · ');

  const lat = item.laporanKejadian?.latitude;
  const lng = item.laporanKejadian?.longitude;
  const gpsCoordinates =
    typeof lat === 'number' && typeof lng === 'number'
      ? `${lat < 0 ? `−${Math.abs(lat).toFixed(5)}` : lat.toFixed(5)}, ${lng.toFixed(5)}`
      : 'Tidak tersedia';

  const applicantAddress = [
    customer?.alamatLengkap,
    customer?.kecamatan,
    customer?.kotaKabupaten,
    customer?.provinsi,
    customer?.kodePos,
  ]
    .filter(Boolean)
    .join(', ');

  const leadTimeBucket = computeLeadTimeBucket(
    item.tanggalPengajuan,
    validationStep?.waktu || item.tanggalPengajuan
  );

  return {
    id: item.nomorKlaim,
    spkNumber: `SPK-2026-${suffix}`,
    applicantName: customer?.namaLengkap || 'Pemohon',
    phone: formatPhone(customer?.nomorTelepon),
    nik: customer?.nik || 'Tidak tersedia',
    applicantAddress: applicantAddress || 'Tidak tersedia',
    policyNumber: item.kendaraan?.nomorPolis || '—',
    vehicle: item.kendaraan?.merekModel || '—',
    vehicleYearColor:
      item.kendaraan?.tahun && item.kendaraan?.warna
        ? `${item.kendaraan.tahun} / ${item.kendaraan.warna}`
        : 'Tidak tersedia',
    ownershipStatus: item.kendaraan?.statusKepemilikan || 'Tidak tersedia',
    chassisNumber: item.kendaraan?.nomorRangka || 'Tidak tersedia',
    engineNumber: item.kendaraan?.nomorMesin || 'Tidak tersedia',
    plateNumber: item.kendaraan?.nomorPolisi || '—',
    submittedDateShort: formatDateShort(item.tanggalPengajuan),
    submittedDateFull: formatDateFull(item.tanggalPengajuan),
    incidentTime: formatDateTimeWib(item.laporanKejadian?.waktuKejadian),
    incidentType: item.laporanKejadian?.jenisKejadian || 'Kecelakaan',
    thirdPartyInvolved: Boolean(item.laporanKejadian?.pihakKetiga),
    incidentLocation: item.laporanKejadian?.lokasi || '—',
    gpsCoordinates,
    chronology: item.laporanKejadian?.kronologi || '—',
    damageReport: damageSummary || '—',
    affectedComponents: affectedComponents || '—',
    vehicleCondition: damages[0]?.condition || '—',
    damages,
    workshop: item.bengkel?.nama || '—',
    workshopAddress: item.bengkel?.alamat || '—',
    workshopSubtitle: item.wilayahBengkel
      ? `Bengkel rekanan · ${item.wilayahBengkel}`
      : 'Bengkel rekanan asuransi',
    status,
    leadTimeBucket,
    validationResult,
    validatedDate,
    remarks:
      item.catatanValidator ||
      (status === 'VALID' || status === 'APPROVED'
        ? 'Dokumen lengkap dan sesuai.'
        : '—'),
    spkSent,
    spkSentAt,
    photoUrl: damages[0]?.photoUrl || assets.damagePhoto,
    documents: {
      stnk: { title: 'STNK', code: `STNK-${suffix}`, fileUrl: assets.docStnk },
      sim: { title: 'SIM', code: `SIM-A-${suffix}`, fileUrl: assets.docSim },
      police: {
        title: 'Surat kepolisian',
        code: `LP-2026-${suffix}`,
        fileUrl: assets.docPolice,
      },
    },
    timeline,
  };
}

const MOBILE_CLAIMS = mobileMockData.claims.map((item) =>
  mapMobileClaim(item, mobileMockData.customer)
);

const EXISTING_SAMPLE_CLAIMS = [
  {
    id: 'CLM-2026-1049',
    spkNumber: 'SPK-2026-1049',
    applicantName: 'Bagas Mahendra',
    phone: '0812 0000 1049',
    nik: '3174021405910002',
    applicantAddress:
      'Jl. Kemang Selatan VIII No. 14, Mampang Prapatan, Jakarta Selatan, DKI Jakarta, 12730',
    policyNumber: 'POL-26-38149',
    vehicle: 'Honda CR-V Turbo',
    vehicleYearColor: '2023 / Hitam',
    ownershipStatus: 'Pribadi',
    chassisNumber: 'MHRRW1850PJ104901',
    engineNumber: 'L15B7104901',
    plateNumber: 'B 1829 BGM',
    submittedDateShort: '22 Agu 2026',
    submittedDateFull: '22 Agustus 2026',
    incidentTime: '22 Agustus 2026 · 08.15 WIB',
    incidentType: 'Ditabrak',
    thirdPartyInvolved: true,
    incidentLocation: 'Jl. Rasuna Said, Kuningan, Jakarta Selatan',
    gpsCoordinates: '−6.22150, 106.83210',
    chronology:
      'Kendaraan terserempet angkutan umum saat berbelok di persimpangan Kuningan sehingga beberapa panel sisi kiri mengalami goresan dan penyok.',
    damageReport:
      'Samping Kiri (Pintu - Penyok), Depan (Lampu - Pecah), Samping Kiri (Velg - Baret)',
    affectedComponents: 'Pintu · Lampu · Velg',
    vehicleCondition: 'Penyok',
    damages: [
      {
        id: 'dmg-1049-1',
        title: 'Kerusakan #1',
        report: 'Samping Kiri',
        component: 'Pintu',
        condition: 'Penyok',
        photoUrl: assets.damagePhoto,
      },
      {
        id: 'dmg-1049-2',
        title: 'Kerusakan #2',
        report: 'Depan',
        component: 'Lampu',
        condition: 'Pecah',
        photoUrl: assets.damagePhoto,
      },
      {
        id: 'dmg-1049-3',
        title: 'Kerusakan #3',
        report: 'Samping Kiri',
        component: 'Velg',
        condition: 'Baret',
        photoUrl: assets.damagePhoto,
      },
    ],
    workshop: 'Bengkel AutoCare Cilandak',
    workshopAddress: 'Jl. TB Simatupang No. 8, Cilandak',
    workshopSubtitle: 'Bengkel rekanan · Jakarta Selatan',
    status: 'NEW',
    leadTimeBucket: 'same_day',
    validationResult: null,
    validatedDate: '—',
    remarks: '—',
    spkSent: false,
    spkSentAt: null,
    photoUrl: assets.damagePhoto,
    documents: {
      stnk: { title: 'STNK', code: 'STNK-1049', fileUrl: assets.docStnk },
      sim: { title: 'SIM', code: 'SIM-A-1049', fileUrl: assets.docSim },
      police: {
        title: 'Surat kepolisian',
        code: 'LP-2026-1049',
        fileUrl: assets.docPolice,
      },
    },
  },
  {
    id: 'CLM-2026-1048',
    spkNumber: 'SPK-2026-1048',
    applicantName: 'Citra Lestari',
    phone: '0812 0000 1048',
    nik: '3172065208940003',
    applicantAddress:
      'Jl. Kelapa Gading Permai Blok C4 No. 9, Kelapa Gading, Jakarta Utara, DKI Jakarta, 14240',
    policyNumber: 'POL-26-38148',
    vehicle: 'Toyota Raize GR Sport',
    vehicleYearColor: '2024 / Merah',
    ownershipStatus: 'Pribadi',
    chassisNumber: 'MHKAA1BA0RJ104802',
    engineNumber: '1KR-VET104802',
    plateNumber: 'B 2104 CTR',
    submittedDateShort: '22 Agu 2026',
    submittedDateFull: '22 Agustus 2026',
    incidentTime: '21 Agustus 2026 · 20.40 WIB',
    incidentType: 'Tergelincir',
    thirdPartyInvolved: false,
    incidentLocation: 'Jl. Boulevard Barat, Kelapa Gading, Jakarta Utara',
    gpsCoordinates: '−6.15380, 106.89240',
    chronology:
      'Kendaraan menyenggol separator parkir saat hujan lebat sehingga pintu kanan dan velg depan kanan tergores.',
    damageReport: 'Samping Kanan (Pintu - Penyok), Samping Kanan (Velg - Baret)',
    affectedComponents: 'Pintu · Velg',
    vehicleCondition: 'Penyok',
    damages: [
      {
        id: 'dmg-1048-1',
        title: 'Kerusakan #1',
        report: 'Samping Kanan',
        component: 'Pintu',
        condition: 'Penyok',
        photoUrl: assets.damagePhoto,
      },
      {
        id: 'dmg-1048-2',
        title: 'Kerusakan #2',
        report: 'Samping Kanan',
        component: 'Velg',
        condition: 'Baret',
        photoUrl: assets.damagePhoto,
      },
    ],
    workshop: 'Bengkel AutoCare Sudirman',
    workshopAddress: 'Jl. Jend. Sudirman No. 45, Jakarta Pusat',
    workshopSubtitle: 'Bengkel rekanan · Jakarta Pusat',
    status: 'NEW',
    leadTimeBucket: '2_day',
    validationResult: null,
    validatedDate: '—',
    remarks: '—',
    spkSent: false,
    spkSentAt: null,
    photoUrl: assets.damagePhoto,
    documents: {
      stnk: { title: 'STNK', code: 'STNK-1048', fileUrl: assets.docStnk },
      sim: { title: 'SIM', code: 'SIM-A-1048', fileUrl: assets.docSim },
      police: {
        title: 'Surat kepolisian',
        code: 'LP-2026-1048',
        fileUrl: assets.docPolice,
      },
    },
  },
  {
    id: 'CLM-2026-1047',
    spkNumber: 'SPK-2026-1047',
    applicantName: 'Reza Kurniawan',
    phone: '0812 0000 1047',
    nik: '3173051903890004',
    applicantAddress:
      'Jl. Kebon Jeruk Baru Blok B2 No. 5, Kebon Jeruk, Jakarta Barat, DKI Jakarta, 11530',
    policyNumber: 'POL-26-38147',
    vehicle: 'Wuling Almaz RS',
    vehicleYearColor: '2022 / Putih',
    ownershipStatus: 'Keluarga',
    chassisNumber: 'MK3AA2BC0NJ104703',
    engineNumber: 'LJO104703',
    plateNumber: 'B 1650 RZK',
    submittedDateShort: '21 Agu 2026',
    submittedDateFull: '21 Agustus 2026',
    incidentTime: '20 Agustus 2026 · 15.10 WIB',
    incidentType: 'Ditabrak',
    thirdPartyInvolved: true,
    incidentLocation: 'Jl. Panjang, Kebon Jeruk, Jakarta Barat',
    gpsCoordinates: '−6.19120, 106.76890',
    chronology:
      'Ditabrak dari belakang oleh sepeda motor saat berhenti di lampu merah.',
    damageReport: 'Belakang (Bumper - Pecah), Belakang (Lampu - Lepas)',
    affectedComponents: 'Bumper · Lampu',
    vehicleCondition: 'Pecah',
    damages: [
      {
        id: 'dmg-1047-1',
        title: 'Kerusakan #1',
        report: 'Belakang',
        component: 'Bumper',
        condition: 'Pecah',
        photoUrl: assets.damagePhoto,
      },
      {
        id: 'dmg-1047-2',
        title: 'Kerusakan #2',
        report: 'Belakang',
        component: 'Lampu',
        condition: 'Lepas',
        photoUrl: assets.damagePhoto,
      },
    ],
    workshop: 'Bengkel Mitra Alam Sutera',
    workshopAddress: 'Jl. Alam Sutera Boulevard No. 3, Tangerang Selatan',
    workshopSubtitle: 'Bengkel rekanan · Tangerang Selatan',
    status: 'REVISE',
    leadTimeBucket: '3_day',
    validationResult: null,
    validatedDate: '—',
    remarks: 'PIC: Tambahkan foto close-up bagian bumper belakang.',
    spkSent: false,
    spkSentAt: null,
    photoUrl: assets.damagePhoto,
    documents: {
      stnk: { title: 'STNK', code: 'STNK-1047', fileUrl: assets.docStnk },
      sim: { title: 'SIM', code: 'SIM-A-1047', fileUrl: assets.docSim },
      police: {
        title: 'Surat kepolisian',
        code: 'LP-2026-1047',
        fileUrl: assets.docPolice,
      },
    },
  },
  {
    id: 'CLM-2026-1038',
    spkNumber: 'SPK-2026-1038',
    applicantName: 'Sinta Maharani',
    phone: '0812 0000 1038',
    nik: '3174074811920005',
    applicantAddress:
      'Jl. Gandaria Tengah III No. 18, Kebayoran Baru, Jakarta Selatan, DKI Jakarta, 12130',
    policyNumber: 'POL-26-3838',
    vehicle: 'Suzuki Ertiga',
    vehicleYearColor: '2023 / Silver',
    ownershipStatus: 'Pribadi',
    chassisNumber: 'MHYKZE81SPJ103804',
    engineNumber: 'K15B103804',
    plateNumber: 'B 1219 SNA',
    submittedDateShort: '18 Agu 2026',
    submittedDateFull: '18 Agustus 2026',
    incidentTime: '17 Agustus 2026 · 17.30 WIB',
    incidentType: 'Menabrak',
    thirdPartyInvolved: false,
    incidentLocation: 'Jl. Iskandar Muda, Jakarta Selatan',
    gpsCoordinates: '−6.24420, 106.78390',
    chronology:
      'Kendaraan menyenggol tiang pembatas saat bermanuver di persimpangan sempit.',
    damageReport: 'Samping Kanan (Pintu - Penyok)',
    affectedComponents: 'Pintu',
    vehicleCondition: 'Penyok',
    damages: [
      {
        id: 'dmg-1038-1',
        title: 'Kerusakan #1',
        report: 'Samping Kanan',
        component: 'Pintu',
        condition: 'Penyok',
        photoUrl: assets.damagePhoto,
      },
    ],
    workshop: 'Bengkel Mitra Pancoran',
    workshopAddress: 'Jl. Pasar Minggu No. 21, Pancoran',
    workshopSubtitle: 'Bengkel rekanan · Jakarta Selatan',
    status: 'APPROVED',
    leadTimeBucket: '2_day',
    validationResult: 'VALID',
    validatedDate: '20 Agustus 2026',
    remarks: 'Dokumen lengkap dan sesuai.',
    spkSent: false,
    spkSentAt: null,
    photoUrl: assets.damagePhoto,
    documents: {
      stnk: { title: 'STNK', code: 'STNK-1038', fileUrl: assets.docStnk },
      sim: { title: 'SIM', code: 'SIM-A-1038', fileUrl: assets.docSim },
      police: {
        title: 'Surat kepolisian',
        code: 'LP-2026-1038',
        fileUrl: assets.docPolice,
      },
    },
  },
  {
    id: 'CLM-2026-1037',
    spkNumber: 'SPK-2026-1037',
    applicantName: 'Hendra Wijaya',
    phone: '0812 0000 1037',
    nik: '3175042706880006',
    applicantAddress:
      'Jl. Cipinang Indah Raya No. 22, Jatinegara, Jakarta Timur, DKI Jakarta, 13420',
    policyNumber: 'POL-26-38137',
    vehicle: 'Hyundai Stargazer',
    vehicleYearColor: '2024 / Hitam',
    ownershipStatus: 'Pribadi',
    chassisNumber: 'MF3KS81B0RJ103705',
    engineNumber: 'G4FL103705',
    plateNumber: 'B 2450 HWD',
    submittedDateShort: '18 Agu 2026',
    submittedDateFull: '18 Agustus 2026',
    incidentTime: '17 Agustus 2026 · 13.15 WIB',
    incidentType: 'Menabrak',
    thirdPartyInvolved: false,
    incidentLocation: 'Jl. MT Haryono, Jakarta Timur',
    gpsCoordinates: '−6.24310, 106.86850',
    chronology:
      'Bumper depan dan lampu depan kanan terbentur pembatas jalur saat hujan deras.',
    damageReport: 'Depan (Lampu - Pecah), Depan (Bumper - Penyok)',
    affectedComponents: 'Lampu · Bumper',
    vehicleCondition: 'Pecah',
    damages: [
      {
        id: 'dmg-1037-1',
        title: 'Kerusakan #1',
        report: 'Depan',
        component: 'Lampu',
        condition: 'Pecah',
        photoUrl: assets.damagePhoto,
      },
      {
        id: 'dmg-1037-2',
        title: 'Kerusakan #2',
        report: 'Depan',
        component: 'Bumper',
        condition: 'Penyok',
        photoUrl: assets.damagePhoto,
      },
    ],
    workshop: 'Bengkel Mitra Kemayoran',
    workshopAddress: 'Jl. Benyamin Sueb No. 12, Kemayoran',
    workshopSubtitle: 'Bengkel rekanan · Jakarta Pusat',
    status: 'APPROVED',
    leadTimeBucket: 'gt_3_day',
    validationResult: 'VALID',
    validatedDate: '22 Agustus 2026',
    remarks: 'Seluruh bukti kerusakan dan polis terverifikasi.',
    spkSent: false,
    spkSentAt: null,
    photoUrl: assets.damagePhoto,
    documents: {
      stnk: { title: 'STNK', code: 'STNK-1037', fileUrl: assets.docStnk },
      sim: { title: 'SIM', code: 'SIM-A-1037', fileUrl: assets.docSim },
      police: {
        title: 'Surat kepolisian',
        code: 'LP-2026-1037',
        fileUrl: assets.docPolice,
      },
    },
  },
];

const mobileClaimIds = new Set(MOBILE_CLAIMS.map((c) => c.id.toLowerCase()));
const mobileApplicantNames = new Set(
  MOBILE_CLAIMS.map((c) => c.applicantName.trim().toLowerCase())
);
const mobilePlates = new Set(
  MOBILE_CLAIMS.map((c) => c.plateNumber.trim().toLowerCase())
);

const DEDUPED_EXISTING_CLAIMS = EXISTING_SAMPLE_CLAIMS.filter(
  (c) =>
    !mobileClaimIds.has(c.id.toLowerCase()) &&
    !mobileApplicantNames.has(c.applicantName.trim().toLowerCase()) &&
    !mobilePlates.has(c.plateNumber.trim().toLowerCase())
);

export const INITIAL_CLAIMS = [...MOBILE_CLAIMS, ...DEDUPED_EXISTING_CLAIMS];

export const STATUS_TONE = {
  NEW: '#0866f5',
  REJECT: '#a34312',
  REVISE: '#c2410c',
  'CUSTOMER REVISE': '#7c3aed',
  'IN PROGRESS': '#925307',
  VALID: '#13804f',
  APPROVED: '#13804f',
  'SPK TERKIRIM': '#0756c9',
  'NOT VALID': '#ba3947',
};
