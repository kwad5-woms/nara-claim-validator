import { useNavigate, useParams } from 'react-router-dom';
import { assets } from '../assets';
import { usePortal } from '../context/PortalContext';

function SendIcon({ className = 'size-[16px]' }) {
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
      <path d="M22 2L11 13" />
      <path d="M22 2L15 22L11 13L2 9L22 2Z" />
    </svg>
  );
}

export default function DetailSpkPage() {
  const { claimId } = useParams();
  const navigate = useNavigate();
  const { claims, openModal } = usePortal();

  const claim =
    claims.find((c) => c.id === claimId) ||
    claims.find((c) => c.status === 'APPROVED') ||
    claims[0];

  return (
    <div>
      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate('/proses-kirim-spk')}
        className="inline-flex h-[38px] cursor-pointer items-center gap-[8px] rounded-[7px] border border-[#e4eaf2] bg-white px-[11px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
      >
        <img alt="" src={assets.backBlue} className="size-[17px]" />
        <span>Kembali</span>
      </button>

      {/* Header + Action Buttons */}
      <div className="mt-[11px] flex flex-wrap items-start justify-between gap-[16px]">
        <div>
          <h1 className="text-[31px] font-bold leading-[42px] text-[#111d32]">
            Detail SPK
          </h1>
          <p className="mt-[2px] text-[14px] font-normal leading-[19px] text-[#53637a]">
            Tinjau surat perintah kerja sebelum dikirimkan kepada bengkel rekanan.
          </p>
        </div>

        <div className="mt-[9px] flex items-center gap-[13px]">
          <button
            type="button"
            onClick={() => openModal('spk', { claimId: claim.id })}
            className="inline-flex h-[38px] w-[144px] cursor-pointer items-center justify-center gap-[8px] rounded-[7px] border border-[#e4eaf2] bg-white text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            <img alt="" src={assets.viewBlue} className="size-[17px]" />
            <span>Pratinjau SPK</span>
          </button>
          <button
            type="button"
            onClick={() => openModal('sendSpk', { claimIds: [claim.id] })}
            className="inline-flex h-[38px] w-[166px] cursor-pointer items-center justify-center gap-[8px] rounded-[7px] bg-[#0866f5] text-[12px] font-semibold leading-[17px] text-white hover:bg-[#0756c9]"
          >
            <SendIcon className="size-[16px]" />
            <span>{claim.spkSent ? 'Kirim Ulang SPK' : 'Kirim SPK'}</span>
          </button>
        </div>
      </div>

      {/* Main Content 2-Column */}
      <div className="mt-[18px] grid grid-cols-1 items-start gap-[16px] xl:grid-cols-[740fr_388fr]">
        {/* Left SPK Card */}
        <section className="rounded-[11px] border border-[#e4eaf2] bg-white px-[20px] pt-[14px] pb-[26px]">
          <h2 className="text-[15px] font-semibold leading-[21px] text-[#111d32]">
            Surat perintah kerja
          </h2>

          {/* Blue Header Box */}
          <div className="mt-[14px] rounded-[8px] bg-[#ecf4ff] px-[15px] py-[14px]">
            <p className="text-[10px] font-bold leading-[14px] tracking-[1.05px] text-[#0756c9]">
              NARAMOB &nbsp;&nbsp;/&nbsp;&nbsp; DOKUMEN SIMULASI
            </p>
            <p className="mt-[9px] text-[24px] font-bold leading-[33px] text-[#111d32]">
              {claim.spkNumber}
            </p>
            <p className="mt-[2px] text-[11px] font-medium leading-[15px] text-[#53637a]">
              {claim.id}
            </p>
          </div>

          {/* 2-Column Metadata */}
          <div className="mt-[22px] grid grid-cols-1 gap-x-[24px] gap-y-[18px] px-[2px] sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                Nama pemohon
              </p>
              <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                {claim.applicantName}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                Nomor polis
              </p>
              <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                {claim.policyNumber}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                Kendaraan
              </p>
              <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                {claim.vehicle}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                Nomor polisi
              </p>
              <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                {claim.plateNumber}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                Bengkel tujuan
              </p>
              <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                {claim.workshop}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                Tanggal validasi
              </p>
              <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                {claim.validatedDate}
              </p>
            </div>
          </div>

          <div className="my-[22px] h-px bg-[#e4eaf2]" />

          {/* Scope of work */}
          <div className="space-y-[16px] px-[2px]">
            <div>
              <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                Lingkup pekerjaan
              </p>
              <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                {claim.damageReport}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold leading-[14px] text-[#65758b]">
                Komponen yang ditangani
              </p>
              <p className="mt-[3px] text-[12px] font-medium leading-[17px] text-[#111d32]">
                {claim.affectedComponents}
              </p>
            </div>
          </div>
        </section>

        {/* Right Publishing Status Card */}
        <section className="rounded-[11px] border border-[#e4eaf2] bg-white px-[20px] pt-[14px] pb-[24px]">
          <h2 className="text-[15px] font-semibold leading-[21px] text-[#111d32]">
            Status penerbitan
          </h2>
          <div className="mt-[14px] flex h-[45px] items-center gap-[10px] rounded-[7px] bg-[#e8f7ed] px-[11px]">
            <img alt="" src={assets.checkGreen} className="size-[18px] shrink-0" />
            <span className="text-[12px] font-bold leading-[17px] text-[#176b49]">
              {claim.spkSent
                ? 'SPK TERKIRIM · Dikirim ke bengkel rekanan'
                : 'APPROVED · Disetujui PIC Insurance'}
            </span>
          </div>
          <p className="mt-[16px] text-[12px] font-normal leading-[17px] text-[#53637a]">
            Periksa nomor SPK, data kendaraan, dan bengkel tujuan sebelum mengirim.
          </p>
        </section>
      </div>
    </div>
  );
}
