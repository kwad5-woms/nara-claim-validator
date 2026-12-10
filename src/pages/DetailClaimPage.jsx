import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { assets } from '../assets';
import StatusBadge from '../components/StatusBadge';
import { usePortal } from '../context/PortalContext';

const DOC_LIST = [
  { key: 'stnk', label: 'STNK' },
  { key: 'sim', label: 'SIM' },
  { key: 'police', label: 'Surat kepolisian' },
];

function ReviseIcon({ className = 'size-[16px]' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

export default function DetailClaimPage() {
  const { claimId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { claims, openModal } = usePortal();

  const claim = claims.find((c) => c.id === claimId) || claims[0];
  const backTarget = location.state?.from || '/sedang-divalidasi';

  if (!claim) {
    return (
      <div className="rounded-[12px] border border-[#e4eaf2] bg-white p-[24px]">
        <p className="text-[15px] font-semibold text-[#111d32]">
          Data klaim tidak ditemukan.
        </p>
      </div>
    );
  }

  const damageItems =
    Array.isArray(claim.damages) && claim.damages.length > 0
      ? claim.damages
      : [
          {
            id: `dmg-${claim.id}-1`,
            title: 'Kerusakan #1',
            report: claim.damageReport,
            component: claim.affectedComponents,
            condition: claim.vehicleCondition,
            photoUrl: claim.photoUrl,
          },
        ];

  return (
    <div>
      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate(backTarget)}
        className="inline-flex h-[38px] cursor-pointer items-center gap-[8px] rounded-[7px] border border-[#e4eaf2] bg-white px-[11px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
      >
        <img alt="" src={assets.backBlue} className="size-[17px]" />
        <span>Kembali</span>
      </button>

      {/* Title & Status */}
      <div className="mt-[8px] flex flex-wrap items-center gap-[18px]">
        <h1 className="text-[29px] font-bold leading-[40px] text-[#111d32]">
          {claim.id}
        </h1>
        <StatusBadge status={claim.status} size="lg" />
      </div>
      <p className="mt-[1px] text-[14px] font-normal leading-[19px] text-[#53637a]">
        Detail pengajuan dan bukti pendukung
      </p>

      {/* Top 2-Column Info Grid (01, 02 on left | Bukti pendukung, Bengkel tujuan on right) */}
      <div className="mt-[18px] grid grid-cols-1 gap-[16px] xl:grid-cols-[683fr_443fr]">
        {/* Left Column */}
        <div className="flex flex-col gap-[14px]">
          {/* 01 Pemohon dan kendaraan */}
          <section className="rounded-[11px] border border-[#e4eaf2] bg-white px-[20px] pt-[14px] pb-[18px]">
            <h2 className="text-[15px] font-semibold leading-[21px] text-[#111d32]">
              01 &nbsp;·&nbsp; Pemohon dan kendaraan
            </h2>
            <div className="mt-[12px] grid grid-cols-1 gap-x-[20px] gap-y-[14px] sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Nama pemohon
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.applicantName}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Nomor telepon
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.phone}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Nomor polis
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.policyNumber}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Kendaraan
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.vehicle}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Nomor polisi
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.plateNumber}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Tanggal pengajuan
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.submittedDateFull}
                </p>
              </div>
            </div>

            <div className="my-[14px] h-px bg-[#e4eaf2]" />

            <div className="grid grid-cols-1 gap-x-[20px] gap-y-[14px] sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Tahun / Warna
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.vehicleYearColor || 'Tidak tersedia'}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Kepemilikan
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.ownershipStatus || 'Tidak tersedia'}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  NIK
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.nik || 'Tidak tersedia'}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Nomor Rangka
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.chassisNumber || 'Tidak tersedia'}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Nomor Mesin
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.engineNumber || 'Tidak tersedia'}
                </p>
              </div>
            </div>

            <div className="mt-[14px]">
              <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                Alamat Pemohon
              </p>
              <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                {claim.applicantAddress || 'Tidak tersedia'}
              </p>
            </div>
          </section>

          {/* 02 Kejadian dan lokasi */}
          <section className="flex-1 rounded-[11px] border border-[#e4eaf2] bg-white px-[20px] pt-[14px] pb-[18px]">
            <h2 className="text-[15px] font-semibold leading-[21px] text-[#111d32]">
              02 &nbsp;·&nbsp; Kejadian dan lokasi
            </h2>
            <div className="mt-[12px] grid grid-cols-1 gap-x-[20px] gap-y-[12px] sm:grid-cols-[205fr_250fr_159fr]">
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Waktu kejadian
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.incidentTime}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Lokasi kejadian
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.incidentLocation}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Koordinat GPS
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.gpsCoordinates}
                </p>
              </div>
            </div>

            <div className="my-[15px] h-px bg-[#e4eaf2]" />

            <div className="space-y-[12px]">
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Jenis Kejadian
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.incidentType || '—'}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Melibatkan Pihak Ketiga
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.thirdPartyInvolved ? 'Ya' : 'Tidak'}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold leading-[14px] text-[#65758b] uppercase">
                  Kronologi Kejadian
                </p>
                <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                  {claim.chronology}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-[14px]">
          {/* Bukti pendukung */}
          <section className="rounded-[11px] border border-[#e4eaf2] bg-white px-[18px] pt-[14px] pb-[18px]">
            <h2 className="text-[15px] font-semibold leading-[21px] text-[#111d32]">
              Bukti pendukung
            </h2>
            <p className="mt-[3px] text-[12px] font-normal leading-[17px] text-[#53637a]">
              Pratinjau dokumen yang dilampirkan.
            </p>
            <div className="mt-[10px] flex flex-col gap-[7px]">
              {DOC_LIST.map((doc) => {
                const docData = claim.documents?.[doc.key];
                const isPdf =
                  typeof docData?.fileUrl === 'string' &&
                  /\.pdf(\?|$)/i.test(docData.fileUrl);

                return (
                  <button
                    key={doc.key}
                    type="button"
                    onClick={() =>
                      openModal('document', { claimId: claim.id, docKey: doc.key })
                    }
                    className="flex h-[48px] w-full cursor-pointer items-center rounded-[7px] border border-[#e4eaf2] bg-[#f7f9fc] px-[7px] text-left hover:border-[#c8d8ee] hover:bg-[#eff5fe]"
                  >
                    <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[6px] bg-[#e9f2ff]">
                      <img alt="" src={assets.docFile} className="size-[17px]" />
                    </span>
                    <span className="ml-[10px] min-w-0 flex-1">
                      <span className="block text-[12px] font-semibold leading-[17px] text-[#111d32]">
                        {doc.label}
                      </span>
                      <span className="block text-[10px] font-normal leading-[14px] text-[#65758b]">
                        {isPdf ? 'PDF' : 'JPG'} · Dokumen terunggah
                      </span>
                    </span>
                    <img
                      alt=""
                      src={assets.docView}
                      className="mr-[7px] size-[18px] shrink-0"
                    />
                  </button>
                );
              })}
            </div>
          </section>

          {/* Bengkel tujuan */}
          <section className="flex-1 rounded-[11px] border border-[#e4eaf2] bg-white px-[18px] pt-[14px] pb-[18px]">
            <h2 className="text-[15px] font-semibold leading-[21px] text-[#111d32]">
              Bengkel tujuan
            </h2>
            <div className="mt-[12px] flex items-start gap-[10px]">
              <img
                alt=""
                src={assets.pinBlue}
                className="mt-[2px] size-[20px] shrink-0"
              />
              <div>
                <p className="text-[14px] font-semibold leading-[19px] text-[#111d32]">
                  {claim.workshop}
                </p>
                {claim.workshopAddress && claim.workshopAddress !== '—' && (
                  <p className="mt-[3px] text-[11px] font-normal leading-[15px] text-[#53637a]">
                    {claim.workshopAddress}
                  </p>
                )}
                <p className="mt-[2px] text-[10px] font-normal leading-[14px] text-[#65758b]">
                  {claim.workshopSubtitle}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Unified Section 03: Kerusakan, Kondisi & Foto (flows left-to-right, then wraps down) */}
      <section className="mt-[16px] rounded-[11px] border border-[#e4eaf2] bg-white px-[20px] pt-[15px] pb-[20px]">
        <div className="flex flex-wrap items-center justify-between gap-[10px]">
          <div>
            <div className="flex items-center gap-[10px]">
              <h2 className="text-[15px] font-semibold leading-[21px] text-[#111d32]">
                03 &nbsp;·&nbsp; Kerusakan, kondisi &amp; foto
              </h2>
              <span className="inline-flex h-[22px] items-center rounded-[6px] bg-[#edf4ff] px-[9px] text-[11px] font-semibold text-[#0756c9]">
                {damageItems.length} laporan kerusakan
              </span>
            </div>
            <p className="mt-[3px] text-[12px] font-normal leading-[17px] text-[#53637a]">
              Tinjau setiap area kerusakan, bagian, kondisi, dan bukti foto pendukung.
            </p>
          </div>
        </div>

        <div className="mt-[14px] grid grid-cols-1 gap-[14px] md:grid-cols-2 xl:grid-cols-3">
          {damageItems.map((dmg, idx) => (
            <article
              key={dmg.id || idx}
              className="flex flex-col overflow-hidden rounded-[10px] border border-[#e4eaf2] bg-[#fafcff]"
            >
              {/* Damage Photo */}
              <button
                type="button"
                onClick={() =>
                  openModal('photo', {
                    claimId: claim.id,
                    damageIndex: idx,
                  })
                }
                className="group relative block h-[168px] w-full cursor-pointer overflow-hidden border-b border-[#e4eaf2] bg-[#ebf1fa]"
              >
                <img
                  alt={`${dmg.title || `Kerusakan #${idx + 1}`} — ${claim.vehicle}`}
                  src={dmg.photoUrl || claim.photoUrl}
                  className="size-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                />
                <span className="absolute top-[10px] left-[10px] rounded-[5px] bg-[#111d32]/80 px-[8px] py-[3px] text-[10px] font-semibold leading-[14px] text-white backdrop-blur-[2px]">
                  {dmg.title || `Kerusakan #${idx + 1}`}
                </span>
                <span className="absolute right-[12px] bottom-[12px] inline-flex h-[32px] items-center justify-center gap-[7px] rounded-[7px] bg-white px-[12px] text-[12px] font-semibold leading-[17px] text-[#0756c9] shadow-sm">
                  <img alt="" src={assets.viewBlue} className="size-[16px]" />
                  <span>Lihat foto</span>
                </span>
              </button>

              {/* Damage Description & Condition */}
              <div className="flex flex-1 flex-col justify-between gap-[12px] p-[14px]">
                <div>
                  <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                    Area Kerusakan
                  </p>
                  <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                    {dmg.report}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-[12px] border-t border-[#e4eaf2] pt-[10px]">
                  <div>
                    <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                      Bagian
                    </p>
                    <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                      {dmg.component}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                      Kondisi
                    </p>
                    <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                      {dmg.condition}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 04 Catatan tindak lanjut */}
      <section className="mt-[16px] rounded-[11px] border border-[#e4eaf2] bg-white px-[20px] pt-[14px] pb-[16px]">
        <h2 className="text-[15px] font-semibold leading-[21px] text-[#111d32]">
          04 &nbsp;·&nbsp; Catatan tindak lanjut
        </h2>
        <p className="mt-[8px] whitespace-pre-line text-[12px] font-normal leading-[17px] text-[#53637a]">
          {claim.remarks}
        </p>
        <p className="mt-[12px] text-[10px] font-medium leading-[14px] text-[#65758b]">
          Validator / PIC Insurance
        </p>
      </section>

      {/* Bottom Validator Action Bar */}
      <div className="mt-[16px] flex min-h-[66px] flex-wrap items-center justify-between gap-[12px] rounded-[10px] border border-[#e4eaf2] bg-white px-[20px] py-[12px]">
        {claim.status === 'IN PROGRESS' && (
          <>
            <div>
              <p className="text-[13px] font-semibold leading-[18px] text-[#111d32]">
                Keputusan validasi
              </p>
              <p className="mt-[2px] text-[11px] font-normal leading-[15px] text-[#65758b]">
                Pastikan data dan bukti sudah diperiksa.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-[10px]">
              <button
                type="button"
                onClick={() => openModal('remarks', { claimId: claim.id })}
                className="inline-flex h-[38px] min-w-[126px] cursor-pointer items-center justify-center gap-[8px] rounded-[7px] border border-[#f3cdd4] bg-[#fff0f1] px-[14px] text-[12px] font-semibold leading-[17px] text-[#a52c41] hover:bg-[#ffe3e6]"
              >
                <img alt="" src={assets.crossRed} className="size-[17px]" />
                <span>NOT VALID</span>
              </button>
              <button
                type="button"
                onClick={() => openModal('revise', { claimId: claim.id })}
                className="inline-flex h-[38px] min-w-[120px] cursor-pointer items-center justify-center gap-[8px] rounded-[7px] border border-[#f5cba7] bg-[#fff4e8] px-[14px] text-[12px] font-semibold leading-[17px] text-[#c2410c] hover:bg-[#ffe8d1]"
              >
                <ReviseIcon className="size-[16px]" />
                <span>REVISE</span>
              </button>
              <button
                type="button"
                onClick={() => openModal('valid', { claimId: claim.id })}
                className="inline-flex h-[38px] min-w-[120px] cursor-pointer items-center justify-center gap-[8px] rounded-[7px] bg-[#0866f5] px-[16px] text-[12px] font-semibold leading-[17px] text-white hover:bg-[#0756c9]"
              >
                <img alt="" src={assets.checkWhite} className="size-[17px]" />
                <span>VALID</span>
              </button>
            </div>
          </>
        )}

        {claim.status === 'VALID' && (
          <>
            <div>
              <p className="text-[13px] font-semibold leading-[18px] text-[#111d32]">
                Menunggu keputusan PIC Insurance
              </p>
              <p className="mt-[2px] text-[11px] font-normal leading-[15px] text-[#65758b]">
                Gunakan simulasi keputusan PIC untuk melanjutkan alur.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openModal('pic', { claimId: claim.id })}
              className="inline-flex h-[38px] w-[170px] cursor-pointer items-center justify-center rounded-[7px] bg-[#0866f5] text-[12px] font-semibold leading-[17px] text-white hover:bg-[#0756c9]"
            >
              Simulasi PIC
            </button>
          </>
        )}

        {claim.status !== 'IN PROGRESS' && claim.status !== 'VALID' && (
          <>
            <div>
              <p className="text-[13px] font-semibold leading-[18px] text-[#111d32]">
                Informasi hasil validasi
              </p>
              <p className="mt-[2px] text-[11px] font-normal leading-[15px] text-[#65758b]">
                Klaim ini sudah memiliki keputusan.
              </p>
            </div>
            {claim.status === 'APPROVED' && (
              <button
                type="button"
                onClick={() => navigate(`/detail-spk/${claim.id}`)}
                className="inline-flex h-[38px] cursor-pointer items-center gap-[8px] rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
              >
                <span>Buka Detail SPK</span>
                <img alt="" src={assets.tableChevBlue} className="size-[14px]" />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
