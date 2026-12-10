import { assets } from '../assets';

export function getSpkDocumentData(claim) {
  const spkDate =
    claim.validatedDate && claim.validatedDate !== '—'
      ? claim.validatedDate
      : claim.submittedDateFull || '20 Agustus 2026';

  const incidentDate = claim.incidentTime
    ? claim.incidentTime.split('·')[0].trim()
    : claim.submittedDateFull || '—';

  const rawWorkshop = claim.workshop || 'Bengkel Rekanan';
  const workshopDisplayName = /^bengkel\b/i.test(rawWorkshop)
    ? rawWorkshop
    : `Bengkel ${rawWorkshop}`;
  const workshopUpperTitle = workshopDisplayName.toUpperCase();
  const workshopAddress =
    claim.workshopAddress || 'Jl. Raya Otomotif No. 10, Jakarta';

  const damages =
    Array.isArray(claim.damages) && claim.damages.length > 0
      ? claim.damages
      : [
          {
            id: `${claim.id}-1`,
            report: 'Depan',
            component: 'Bumper',
            condition: 'Penyok',
          },
        ];

  return {
    spkDate,
    incidentDate,
    workshopDisplayName,
    workshopUpperTitle,
    workshopAddress,
    damages,
  };
}

async function resolveLogoDataUri() {
  try {
    const res = await fetch(assets.logoSamping);
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result || assets.logoSamping);
      reader.readAsDataURL(blob);
    });
  } catch {
    return new URL(assets.logoSamping, window.location.origin).href;
  }
}

export async function downloadSpkAsWord(claim) {
  const {
    spkDate,
    incidentDate,
    workshopDisplayName,
    workshopUpperTitle,
    workshopAddress,
    damages,
  } = getSpkDocumentData(claim);

  const logoSrc = await resolveLogoDataUri();

  const damageRows = damages
    .map(
      (dmg, idx) => `
      <tr>
        <td style="border:1px solid #334155;padding:6px 8px;text-align:left;width:48px;">${idx + 1}</td>
        <td style="border:1px solid #334155;padding:6px 8px;">${dmg.component} (${dmg.report})</td>
        <td style="border:1px solid #334155;padding:6px 8px;">${dmg.condition}</td>
      </tr>`
    )
    .join('');

  const html = `
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${claim.spkNumber}</title>
  <style>
    body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; color: #111827; line-height: 1.45; margin: 28px 36px; }
    h1 { margin: 0; font-size: 16pt; letter-spacing: 0.5px; }
    .center { text-align: center; }
    .section-title { color: #0070c0; font-weight: bold; font-size: 11pt; margin: 14px 0 6px; }
    table.meta { border-collapse: collapse; width: 100%; margin-top: 4px; }
    table.meta td { padding: 2px 0; vertical-align: top; }
    table.damages { border-collapse: collapse; width: 100%; margin-top: 6px; }
    table.damages th { background: #364966; color: #ffffff; border: 1px solid #334155; padding: 6px 8px; text-align: left; }
    ol { margin: 4px 0 10px 20px; padding: 0; }
    ol li { margin-bottom: 3px; }
  </style>
</head>
<body>
  <div style="text-align:right;font-size:9pt;color:#64748b;">Difasilitasi melalui</div>
  <table style="width:100%;border-collapse:collapse;margin-top:8px;">
    <tr>
      <td style="vertical-align:middle;text-align:left;">
        <div style="font-size:13pt;font-weight:bold;color:#334155;">PT ASURANSI ABCX</div>
        <div style="font-size:9.5pt;color:#64748b;">Jl. Jenderal Sudirman Kav. 52-53, Jakarta Selatan | (021) 555-0199</div>
      </td>
      <td style="vertical-align:middle;text-align:right;">
        <img src="${logoSrc}" alt="NARAMOB" width="150" />
      </td>
    </tr>
  </table>

  <div class="center" style="margin-top:16px;">
    <h1>SURAT PERINTAH KERJA</h1>
    <div style="font-size:10.5pt;color:#475569;font-weight:600;">PENANGANAN KLAIM KENDARAAN BERMOTOR</div>
  </div>

  <div style="margin-top:16px;">
    <div><b>Nomor SPK:</b> ${claim.spkNumber}</div>
    <div><b>Nomor Klaim:</b> ${claim.id}</div>
    <div><b>Nomor Polis:</b> ${claim.policyNumber}</div>
    <div><b>Tanggal SPK:</b> ${spkDate}</div>
  </div>

  <div style="margin-top:14px;">
    <div><b>Kepada Yth.</b></div>
    <div style="margin-left:14px;">Pimpinan ${workshopDisplayName}</div>
    <div style="margin-left:14px;">${workshopAddress}</div>
  </div>

  <p style="margin-top:12px;">Dengan hormat,</p>
  <p>Sehubungan dengan pengajuan klaim kendaraan bermotor yang telah mendapatkan persetujuan penanganan dari PT Asuransi ABCX, dengan ini kami menugaskan bengkel untuk menerima dan melakukan pemeriksaan kendaraan dengan informasi sebagai berikut:</p>

  <div class="section-title">1. IDENTITAS TERTANGGUNG DAN KENDARAAN</div>
  <table class="meta">
    <tr><td style="width:210px;">Nama Tertanggung</td><td>: ${claim.applicantName}</td></tr>
    <tr><td>Nomor Polisi</td><td>: ${claim.plateNumber}</td></tr>
    <tr><td>Merek / Tipe</td><td>: ${claim.vehicle}</td></tr>
    <tr><td>Tahun / Warna</td><td>: ${claim.vehicleYearColor || '2023 / Silver'}</td></tr>
    <tr><td>Tanggal Kejadian</td><td>: ${incidentDate}</td></tr>
    <tr><td>Jenis Kejadian</td><td>: ${claim.incidentType || 'Kecelakaan'}</td></tr>
  </table>

  <div class="section-title">2. RINCIAN KERUSAKAN YANG DILAPORKAN</div>
  <table class="damages">
    <thead>
      <tr>
        <th style="width:48px;">No.</th>
        <th>Bagian Kendaraan</th>
        <th>Rincian Kerusakan</th>
      </tr>
    </thead>
    <tbody>${damageRows}</tbody>
  </table>

  <div class="section-title">3. PERINTAH KERJA</div>
  <ol>
    <li>Menerima kendaraan dari tertanggung.</li>
    <li>Melakukan pemeriksaan terhadap bagian kendaraan yang dilaporkan mengalami kerusakan.</li>
    <li>Memverifikasi kesesuaian kerusakan dengan laporan klaim.</li>
    <li>Menyusun estimasi biaya dan kebutuhan perbaikan berdasarkan hasil pemeriksaan.</li>
    <li>Menyampaikan hasil pemeriksaan dan estimasi biaya kepada pihak asuransi melalui platform NARAMOB.</li>
    <li>Melaksanakan perbaikan setelah mendapatkan persetujuan dari pihak asuransi.</li>
  </ol>

  <p><b>Catatan:</b> Rincian kerusakan di atas merupakan laporan awal tertanggung dan bukan merupakan persetujuan pekerjaan perbaikan. Hasil pemeriksaan serta estimasi biaya wajib mendapatkan persetujuan pihak asuransi sebelum perbaikan dilakukan.</p>
  <p>Demikian Surat Perintah Kerja ini diterbitkan untuk dilaksanakan sebagaimana mestinya.</p>

  <div style="text-align:right;margin-top:14px;">Jakarta, ${spkDate}</div>
  <table style="width:100%;margin-top:8px;text-align:center;">
    <tr>
      <td style="width:50%;vertical-align:top;">
        <div><b>Diterbitkan oleh,</b></div>
        <div><b>PT ASURANSI ABCX</b></div>
        <div style="height:54px;"></div>
        <div>(Rendra Pratama)</div>
        <div>Jabatan: PIC Insurance</div>
      </td>
      <td style="width:50%;vertical-align:top;">
        <div><b>Diterima oleh,</b></div>
        <div><b>${workshopUpperTitle}</b></div>
        <div style="height:54px;"></div>
        <div>(Kepala Bengkel)</div>
        <div>Jabatan: Kepala Bengkel</div>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${claim.spkNumber}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function SpkWordPreview({ claim }) {
  const {
    spkDate,
    incidentDate,
    workshopDisplayName,
    workshopUpperTitle,
    workshopAddress,
    damages,
  } = getSpkDocumentData(claim);

  return (
    <div className="mx-auto w-full max-w-[740px] rounded-[4px] border border-[#cbd5e1] bg-white px-[28px] py-[32px] font-sans text-[12.5px] leading-[1.55] text-[#111827] shadow-[0_6px_24px_rgba(15,23,42,0.12)] sm:px-[48px] sm:py-[40px]">
      {/* Top-right Facilitator Label */}
      <p className="text-right text-[10.5px] font-normal text-[#64748b]">
        Difasilitasi melalui
      </p>

      {/* Two-Column Letterhead: Company Left, NARAMOB Logo Right */}
      <div className="mt-[10px] flex flex-wrap items-center justify-between gap-[16px]">
        <div className="text-left">
          <p className="text-[15px] font-semibold tracking-[0.3px] text-[#334155]">
            PT ASURANSI ABCX
          </p>
          <p className="mt-[2px] text-[11px] text-[#64748b]">
            Jl. Jenderal Sudirman Kav. 52-53, Jakarta Selatan | (021) 555-0199
          </p>
        </div>

        <div className="flex h-[48px] shrink-0 items-center justify-end overflow-hidden">
          <img
            alt="NARAMOB"
            src={assets.logoSamping}
            className="w-[172px] max-w-none object-contain"
          />
        </div>
      </div>

      {/* Centered Document Title */}
      <div className="mt-[22px] text-center">
        <h3 className="text-[20px] font-bold tracking-[0.6px] text-[#111827]">
          SURAT PERINTAH KERJA
        </h3>
        <p className="mt-[2px] text-[12px] font-semibold tracking-[0.5px] text-[#64748b]">
          PENANGANAN KLAIM KENDARAAN BERMOTOR
        </p>
      </div>

      {/* SPK Reference Numbers */}
      <div className="mt-[20px] space-y-[2px] text-[12.5px]">
        <p>
          <span className="font-bold">Nomor SPK:</span> {claim.spkNumber}
        </p>
        <p>
          <span className="font-bold">Nomor Klaim:</span> {claim.id}
        </p>
        <p>
          <span className="font-bold">Nomor Polis:</span> {claim.policyNumber}
        </p>
        <p>
          <span className="font-bold">Tanggal SPK:</span> {spkDate}
        </p>
      </div>

      {/* Recipient */}
      <div className="mt-[14px] text-[12.5px]">
        <p className="font-bold">Kepada Yth.</p>
        <p className="pl-[16px]">Pimpinan {workshopDisplayName}</p>
        <p className="pl-[16px] text-[#334155]">{workshopAddress}</p>
      </div>

      {/* Greeting & Opening */}
      <div className="mt-[14px] space-y-[8px]">
        <p>Dengan hormat,</p>
        <p>
          Sehubungan dengan pengajuan klaim kendaraan bermotor yang telah
          mendapatkan persetujuan penanganan dari PT Asuransi ABCX, dengan ini
          kami menugaskan bengkel untuk menerima dan melakukan pemeriksaan
          kendaraan dengan informasi sebagai berikut:
        </p>
      </div>

      {/* Section 1 */}
      <div className="mt-[16px]">
        <p className="text-[12.5px] font-bold text-[#0070c0]">
          1. IDENTITAS TERTANGGUNG DAN KENDARAAN
        </p>
        <div className="mt-[6px] space-y-[2px]">
          {[
            ['Nama Tertanggung', claim.applicantName],
            ['Nomor Polisi', claim.plateNumber],
            ['Merek / Tipe', claim.vehicle],
            ['Tahun / Warna', claim.vehicleYearColor || '2023 / Silver'],
            ['Tanggal Kejadian', incidentDate],
            ['Jenis Kejadian', claim.incidentType || 'Kecelakaan'],
          ].map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-[170px_1fr] sm:grid-cols-[230px_1fr]"
            >
              <span>{label}</span>
              <span>: {value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2 */}
      <div className="mt-[16px]">
        <p className="text-[12.5px] font-bold text-[#0070c0]">
          2. RINCIAN KERUSAKAN YANG DILAPORKAN
        </p>
        <div className="mt-[6px] overflow-x-auto">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-[#364966] text-left text-white">
                <th className="w-[54px] border border-[#334155] px-[10px] py-[6px] font-semibold">
                  No.
                </th>
                <th className="border border-[#334155] px-[10px] py-[6px] font-semibold">
                  Bagian Kendaraan
                </th>
                <th className="border border-[#334155] px-[10px] py-[6px] font-semibold">
                  Rincian Kerusakan
                </th>
              </tr>
            </thead>
            <tbody>
              {damages.map((dmg, idx) => (
                <tr key={dmg.id || idx} className="bg-white">
                  <td className="border border-[#94a3b8] px-[10px] py-[5px]">
                    {idx + 1}
                  </td>
                  <td className="border border-[#94a3b8] px-[10px] py-[5px]">
                    {dmg.component} ({dmg.report})
                  </td>
                  <td className="border border-[#94a3b8] px-[10px] py-[5px]">
                    {dmg.condition}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3 */}
      <div className="mt-[16px]">
        <p className="text-[12.5px] font-bold text-[#0070c0]">
          3. PERINTAH KERJA
        </p>
        <ol className="mt-[6px] list-decimal space-y-[2px] pl-[20px]">
          <li>Menerima kendaraan dari tertanggung.</li>
          <li>
            Melakukan pemeriksaan terhadap bagian kendaraan yang dilaporkan
            mengalami kerusakan.
          </li>
          <li>Memverifikasi kesesuaian kerusakan dengan laporan klaim.</li>
          <li>
            Menyusun estimasi biaya dan kebutuhan perbaikan berdasarkan hasil
            pemeriksaan.
          </li>
          <li>
            Menyampaikan hasil pemeriksaan dan estimasi biaya kepada pihak
            asuransi melalui platform NARAMOB.
          </li>
          <li>
            Melaksanakan perbaikan setelah mendapatkan persetujuan dari pihak
            asuransi.
          </li>
        </ol>
      </div>

      {/* Note & Closing */}
      <div className="mt-[12px] space-y-[8px]">
        <p>
          <span className="font-bold">Catatan:</span> Rincian kerusakan di atas
          merupakan laporan awal tertanggung dan bukan merupakan persetujuan
          pekerjaan perbaikan. Hasil pemeriksaan serta estimasi biaya wajib
          mendapatkan persetujuan pihak asuransi sebelum perbaikan dilakukan.
        </p>
        <p>
          Demikian Surat Perintah Kerja ini diterbitkan untuk dilaksanakan
          sebagaimana mestinya.
        </p>
      </div>

      {/* Date & Signatures */}
      <p className="mt-[14px] text-right">Jakarta, {spkDate}</p>
      <div className="mt-[6px] grid grid-cols-2 gap-[24px] text-center">
        <div>
          <p className="font-bold">Diterbitkan oleh,</p>
          <p className="font-bold">PT ASURANSI ABCX</p>
          <div className="h-[56px]" />
          <p>(Rendra Pratama)</p>
          <p className="text-[11.5px] text-[#334155]">Jabatan: PIC Insurance</p>
        </div>
        <div>
          <p className="font-bold">Diterima oleh,</p>
          <p className="font-bold">{workshopUpperTitle}</p>
          <div className="h-[56px]" />
          <p>(Kepala Bengkel)</p>
          <p className="text-[11.5px] text-[#334155]">
            Jabatan: Kepala Bengkel
          </p>
        </div>
      </div>
    </div>
  );
}
