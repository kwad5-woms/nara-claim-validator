import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets';
import { usePortal } from '../context/PortalContext';
import { PIC_REJECT_NOTE, REMARK_PRESETS, REVISE_PRESETS } from '../data/mockData';
import SpkWordPreview, { downloadSpkAsWord } from './SpkWordPreview';

function ModalBackdrop({
  onClose,
  children,
  maxWidth = 'max-w-[540px]',
  panelClassName = 'p-[23px]',
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1730]/55 p-[16px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidth} rounded-[14px] border border-[#e4eaf2] bg-white shadow-xl ${panelClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

function DocumentLightbox({ onClose, title, fileUrl }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const isPdf = typeof fileUrl === 'string' && /\.pdf(\?|$)/i.test(fileUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1730]/75 p-[24px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90vh] max-w-[90vw] items-center justify-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="absolute -top-[14px] -right-[14px] z-10 flex size-[36px] cursor-pointer items-center justify-center rounded-full border border-[#e4eaf2] bg-white text-[#111d32] shadow-md hover:bg-[#f0f4f9]"
        >
          <img alt="" src={assets.modalCross} className="size-[16px]" />
        </button>

        {isPdf ? (
          <iframe
            title={title}
            src={fileUrl}
            className="h-[85vh] w-[min(900px,88vw)] rounded-[10px] bg-white shadow-2xl"
          />
        ) : (
          <img
            alt={title}
            src={fileUrl}
            className="max-h-[85vh] max-w-[88vw] rounded-[10px] bg-white object-contain shadow-2xl"
          />
        )}
      </div>
    </div>
  );
}

function CloseButton({ onClose, useIcon = false }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Tutup"
      className="absolute top-[16px] right-[23px] flex h-[34px] w-[36px] cursor-pointer items-center justify-center rounded-[7px] bg-[#f0f4f9] text-[#53637a] hover:bg-[#e3eaf3]"
    >
      {useIcon ? (
        <img alt="" src={assets.modalCross} className="size-[16px]" />
      ) : (
        <span className="text-[19px] font-medium leading-none">×</span>
      )}
    </button>
  );
}

function SendIcon({ className = 'size-[15px]' }) {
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

export default function ModalHost() {
  const navigate = useNavigate();
  const {
    activeModal,
    closeModal,
    openModal,
    claims,
    newTaskFilter,
    setNewTaskFilter,
    setNewTaskSearch,
    logoutAndReset,
    markClaimValid,
    markClaimNotValid,
    markClaimRevise,
    applyPicDecision,
    sendSpkClaims,
  } = usePortal();

  const [remarkText, setRemarkText] = useState('');
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    if (activeModal?.type === 'remarks' || activeModal?.type === 'revise') {
      setRemarkText('');
    }
    if (activeModal?.type === 'search') {
      setSearchInput('');
    }
  }, [activeModal]);

  const selectedRemarkLines = remarkText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const togglePreset = (preset) => {
    setRemarkText((prev) => {
      const lines = prev
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      const exists = lines.includes(preset);
      const nextLines = exists
        ? lines.filter((line) => line !== preset)
        : [...lines, preset];
      return nextLines.join('\n');
    });
  };

  if (!activeModal) return null;

  const { type, payload } = activeModal;
  const claim = payload?.claimId
    ? claims.find((c) => c.id === payload.claimId) || claims[0]
    : claims[0];

  /* 1. Forgot Password */
  if (type === 'forgot') {
    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[516px]">
        <CloseButton onClose={closeModal} />
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.12px] text-[#0756c9]">
          BANTUAN AKUN
        </p>
        <h2 className="mt-[9px] text-[23px] font-bold leading-[32px] text-[#111d32]">
          Lupa password?
        </h2>
        <p className="mt-[7px] pr-[24px] text-[13px] font-normal leading-[18px] text-[#53637a]">
          Hubungi admin NARAMOB untuk meminta reset password. Akun demo dapat
          langsung digunakan tanpa reset.
        </p>
        <p className="mt-[16px] text-[13px] font-semibold leading-[18px] text-[#0756c9]">
          admin.naramob@naramob.example
        </p>
        <div className="mt-[24px] flex justify-end">
          <button
            type="button"
            onClick={closeModal}
            className="h-[40px] min-w-[162px] cursor-pointer rounded-[7px] bg-[#0866f5] px-[16px] text-[12px] font-semibold leading-[17px] text-white hover:bg-[#0756c9]"
          >
            Kembali ke login
          </button>
        </div>
      </ModalBackdrop>
    );
  }

  /* 2. Logout Confirmation */
  if (type === 'logout') {
    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[505px]">
        <CloseButton onClose={closeModal} />
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.12px] text-[#0756c9]">
          SESI AKUN
        </p>
        <h2 className="mt-[9px] text-[23px] font-bold leading-[32px] text-[#111d32]">
          Keluar dari portal?
        </h2>
        <p className="mt-[7px] pr-[24px] text-[13px] font-normal leading-[18px] text-[#53637a]">
          Anda akan kembali ke login. Data simulasi akan diatur ulang untuk sesi
          berikutnya.
        </p>
        <div className="mt-[28px] flex justify-end gap-[12px]">
          <button
            type="button"
            onClick={closeModal}
            className="h-[40px] min-w-[97px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              logoutAndReset();
              navigate('/login', { replace: true });
            }}
            className="h-[40px] min-w-[124px] cursor-pointer rounded-[7px] bg-[#0866f5] px-[16px] text-[12px] font-semibold leading-[17px] text-white hover:bg-[#0756c9]"
          >
            Ya, keluar
          </button>
        </div>
      </ModalBackdrop>
    );
  }

  /* 3. Search Claims Modal */
  if (type === 'search') {
    const filtered = claims.filter((c) => {
      if (!searchInput.trim()) return true;
      const q = searchInput.trim().toLowerCase();
      return (
        c.id.toLowerCase().includes(q) ||
        c.applicantName.toLowerCase().includes(q)
      );
    });

    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[560px]">
        <CloseButton onClose={closeModal} />
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.12px] text-[#0756c9]">
          TUGAS BARU
        </p>
        <h2 className="mt-[9px] text-[23px] font-bold leading-[32px] text-[#111d32]">
          Cari pengajuan
        </h2>
        <p className="mt-[7px] pr-[24px] text-[13px] font-normal leading-[18px] text-[#53637a]">
          Pilih nomor klaim atau nama pemohon dari data simulasi. Hasil mengikuti
          filter status yang aktif.
        </p>

        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Ketik nomor klaim atau nama pemohon..."
          className="mt-[12px] h-[38px] w-full rounded-[7px] border border-[#dae3f0] bg-[#f8fafd] px-[12px] text-[12px] font-medium text-[#111d32] outline-none focus:border-[#0866f5]"
        />

        <div className="mt-[10px] flex max-h-[260px] flex-col gap-[7px] overflow-y-auto">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setNewTaskSearch(item.id);
                closeModal();
              }}
              className="flex h-[42px] w-full shrink-0 cursor-pointer items-center rounded-[7px] border border-[#e4eaf2] bg-[#f6f9fd] px-[11px] text-left hover:border-[#bfd3f2] hover:bg-[#edf4ff]"
            >
              <span className="w-[168px] text-[12px] font-semibold leading-[17px] text-[#0756c9]">
                {item.id}
              </span>
              <span className="flex-1 text-[12px] font-medium leading-[17px] text-[#111d32]">
                {item.applicantName}
              </span>
              <span className="text-[17px] font-medium leading-none text-[#65758b]">
                ›
              </span>
            </button>
          ))}
        </div>

        <div className="mt-[18px] flex justify-end">
          <button
            type="button"
            onClick={closeModal}
            className="h-[40px] min-w-[92px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            Batal
          </button>
        </div>
      </ModalBackdrop>
    );
  }

  /* 4. Filter Status Modal */
  if (type === 'filter') {
    const options = [
      { key: 'all', label: 'Semua status' },
      { key: 'onlyNew', label: 'NEW' },
      { key: 'onlyReject', label: 'REVISE / REJECT' },
    ];

    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[504px]">
        <CloseButton onClose={closeModal} />
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.12px] text-[#0756c9]">
          TUGAS BARU
        </p>
        <h2 className="mt-[9px] text-[23px] font-bold leading-[32px] text-[#111d32]">
          Filter status
        </h2>
        <p className="mt-[7px] pr-[24px] text-[13px] font-normal leading-[18px] text-[#53637a]">
          Pilih status yang ingin ditampilkan di antrean peninjauan.
        </p>

        <div className="mt-[18px] flex flex-col gap-[8px]">
          {options.map((opt) => {
            const active = newTaskFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setNewTaskFilter(opt.key);
                  closeModal();
                }}
                className={`flex h-[43px] w-full cursor-pointer items-center justify-between rounded-[7px] border px-[12px] text-left ${
                  active
                    ? 'border-[#bfd6fb] bg-[#edf4ff]'
                    : 'border-[#e4eaf2] bg-[#f6f9fd] hover:bg-[#edf4ff]'
                }`}
              >
                <span className="text-[13px] font-semibold leading-[18px] text-[#111d32]">
                  {opt.label}
                </span>
                {active && (
                  <span className="text-[11px] font-bold leading-[15px] text-[#0756c9]">
                    ✓ Aktif
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-[18px] flex justify-end">
          <button
            type="button"
            onClick={closeModal}
            className="h-[40px] min-w-[91px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            Batal
          </button>
        </div>
      </ModalBackdrop>
    );
  }

  /* 5. Photo Preview Modal */
  if (type === 'photo') {
    const damageIndex = payload?.damageIndex ?? 0;
    const damageItem =
      Array.isArray(claim.damages) && claim.damages[damageIndex]
        ? claim.damages[damageIndex]
        : null;
    const photoSrc = damageItem?.photoUrl || claim.photoUrl;
    const photoTitle = damageItem?.title
      ? `Pratinjau foto · ${damageItem.title}`
      : 'Pratinjau foto';
    const photoCaption = damageItem
      ? `Area Kerusakan: ${damageItem.report} · Bagian: ${damageItem.component} · Kondisi: ${damageItem.condition}`
      : claim.damageReport;

    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[706px]">
        <CloseButton onClose={closeModal} useIcon />
        <h2 className="text-[22px] font-bold leading-[30px] text-[#111d32]">
          {photoTitle}
        </h2>
        <p className="mt-[3px] text-[12px] font-normal leading-[17px] text-[#53637a]">
          {damageItem
            ? `${damageItem.report} · ${damageItem.component} · ${damageItem.condition}`
            : 'Bukti visual kerusakan · Foto simulasi'}
        </p>

        <div className="mt-[14px] h-[366px] w-full overflow-hidden rounded-[9px] border border-[#e4eaf2] bg-[#e8f1fc]">
          <img
            alt={`Foto kerusakan ${claim.vehicle}`}
            src={photoSrc}
            className="size-full object-cover"
          />
        </div>

        <div className="mt-[15px] flex items-center justify-between gap-[16px]">
          <p className="text-[12px] font-normal leading-[17px] text-[#53637a]">
            {photoCaption}
          </p>
          <button
            type="button"
            onClick={closeModal}
            className="h-[38px] min-w-[89px] shrink-0 cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            Tutup
          </button>
        </div>
      </ModalBackdrop>
    );
  }

  /* 6. Document Preview Lightbox */
  if (type === 'document') {
    const docKey = payload?.docKey || 'stnk';
    const fallbackDocs = {
      stnk: { title: 'STNK', fileUrl: assets.docStnk },
      sim: { title: 'SIM', fileUrl: assets.docSim },
      police: { title: 'Surat kepolisian', fileUrl: assets.docPolice },
    };
    const fallback = fallbackDocs[docKey] || fallbackDocs.stnk;
    const doc = claim.documents?.[docKey] || fallback;
    const fileUrl = doc.fileUrl || fallback.fileUrl;

    return (
      <DocumentLightbox
        onClose={closeModal}
        title={doc.title || fallback.title}
        fileUrl={fileUrl}
      />
    );
  }

  /* 7. Confirm VALID Modal */
  if (type === 'valid') {
    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[540px]">
        <CloseButton onClose={closeModal} />
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.12px] text-[#0756c9]">
          KONFIRMASI VALIDATOR
        </p>
        <h2 className="mt-[9px] text-[23px] font-bold leading-[32px] text-[#111d32]">
          Tandai klaim VALID?
        </h2>
        <p className="mt-[7px] text-[13px] font-normal leading-[18px] text-[#53637a]">
          Hasil validasi akan dikirim ke PIC Insurance untuk ditinjau.
        </p>

        <div className="mt-[22px] rounded-[7px] bg-[#edf4ff] px-[12px] py-[8px]">
          <p className="text-[12px] font-bold leading-[17px] text-[#0756c9]">
            {claim.id}
          </p>
          <p className="text-[11px] font-medium leading-[15px] text-[#53637a]">
            {claim.applicantName}
          </p>
        </div>

        <div className="mt-[28px] flex justify-end gap-[10px]">
          <button
            type="button"
            onClick={closeModal}
            className="h-[40px] min-w-[92px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              markClaimValid(claim.id);
              closeModal();
            }}
            className="h-[40px] min-w-[137px] cursor-pointer rounded-[7px] bg-[#0866f5] px-[16px] text-[12px] font-semibold leading-[17px] text-white hover:bg-[#0756c9]"
          >
            Kirim ke PIC
          </button>
        </div>
      </ModalBackdrop>
    );
  }

  /* 8. Return Claim / NOT VALID Remarks Modal */
  if (type === 'remarks') {
    const canSubmit = remarkText.trim().length > 0;

    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[620px]">
        <CloseButton onClose={closeModal} />
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.12px] text-[#0756c9]">
          KONFIRMASI VALIDATOR
        </p>
        <h2 className="mt-[9px] text-[23px] font-bold leading-[32px] text-[#111d32]">
          Kembalikan klaim ke pemohon
        </h2>
        <p className="mt-[7px] pr-[24px] text-[13px] font-normal leading-[18px] text-[#53637a]">
          Remarks wajib diisi sebelum hasil NOT VALID dikirim. Anda dapat
          memilih satu atau lebih alasan di bawah.
        </p>

        <label
          htmlFor="remarks-field"
          className="mt-[22px] block text-[12px] font-semibold leading-[17px] text-[#111d32]"
        >
          Remarks *
        </label>
        <textarea
          id="remarks-field"
          rows={3}
          value={remarkText}
          onChange={(e) => setRemarkText(e.target.value)}
          placeholder="Tulis atau pilih satu atau lebih alasan pengembalian…"
          className="mt-[8px] w-full resize-none rounded-[7px] border border-[#dae3f0] bg-[#f8fafd] px-[12px] py-[10px] text-[13px] font-medium leading-[18px] text-[#111d32] placeholder:text-[#53637a] outline-none focus:border-[#0866f5]"
        />

        <div className="mt-[10px] flex flex-col gap-[6px]">
          {REMARK_PRESETS.map((preset) => {
            const selected = selectedRemarkLines.includes(preset);
            return (
              <button
                key={preset}
                type="button"
                onClick={() => togglePreset(preset)}
                className={`flex min-h-[37px] w-full cursor-pointer items-center justify-between gap-[10px] rounded-[7px] border px-[11px] py-[7px] text-left ${
                  selected
                    ? 'border-[#0866f5] bg-[#edf4ff]'
                    : 'border-[#e4eaf2] bg-white hover:bg-[#f6f9fd]'
                }`}
              >
                <span className="flex min-w-0 items-center gap-[9px]">
                  <span
                    className={`flex size-[16px] shrink-0 items-center justify-center rounded-[4px] border text-[11px] font-bold ${
                      selected
                        ? 'border-[#0866f5] bg-[#0866f5] text-white'
                        : 'border-[#c5d2e4] bg-white text-transparent'
                    }`}
                  >
                    ✓
                  </span>
                  <span className="text-[12px] font-semibold leading-[17px] text-[#0756c9]">
                    {preset}
                  </span>
                </span>
                <span className="shrink-0 text-[11px] font-medium leading-[15px] text-[#53637a]">
                  {selected ? 'Dipilih' : 'Pilih'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-[28px] flex justify-end gap-[10px]">
          <button
            type="button"
            onClick={closeModal}
            className="h-[40px] min-w-[91px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={() => {
              if (!canSubmit) return;
              markClaimNotValid(claim.id, remarkText.trim());
              closeModal();
            }}
            className={`h-[40px] min-w-[166px] rounded-[7px] px-[16px] text-[12px] font-semibold leading-[17px] ${
              canSubmit
                ? 'cursor-pointer bg-[#ba3947] text-white hover:bg-[#a52c41]'
                : 'cursor-not-allowed border border-[#e4eaf2] bg-[#e9edf4] text-[#61718a]'
            }`}
          >
            Kembalikan klaim
          </button>
        </div>
      </ModalBackdrop>
    );
  }

  /* 8b. Request Revise Modal */
  if (type === 'revise') {
    const canSubmit = remarkText.trim().length > 0;

    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[620px]">
        <CloseButton onClose={closeModal} />
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.12px] text-[#c2410c]">
          KONFIRMASI REVISI
        </p>
        <h2 className="mt-[9px] text-[23px] font-bold leading-[32px] text-[#111d32]">
          Minta revisi klaim
        </h2>
        <p className="mt-[7px] pr-[24px] text-[13px] font-normal leading-[18px] text-[#53637a]">
          Tulis atau pilih satu atau lebih catatan revisi yang perlu diperbaiki
          oleh pemohon sebelum melanjutkan validasi.
        </p>

        {/* Target Revise Type (Customer Revise only) */}
        <div className="mt-[18px]">
          <div className="flex h-[44px] items-center justify-between rounded-[7px] border border-[#7c3aed] bg-[#f5f0ff] px-[12px]">
            <span className="text-[12px] font-semibold text-[#111d32]">
              Customer Revise
            </span>
            <span className="text-[11px] font-bold text-[#7c3aed]">
              ✓ Dipilih
            </span>
          </div>
        </div>

        <label
          htmlFor="revise-field"
          className="mt-[16px] block text-[12px] font-semibold leading-[17px] text-[#111d32]"
        >
          Catatan revisi *
        </label>
        <textarea
          id="revise-field"
          rows={3}
          value={remarkText}
          onChange={(e) => setRemarkText(e.target.value)}
          placeholder="Tulis atau pilih satu atau lebih catatan revisi…"
          className="mt-[8px] w-full resize-none rounded-[7px] border border-[#dae3f0] bg-[#f8fafd] px-[12px] py-[10px] text-[13px] font-medium leading-[18px] text-[#111d32] placeholder:text-[#53637a] outline-none focus:border-[#c2410c]"
        />

        <div className="mt-[10px] flex flex-col gap-[6px]">
          {REVISE_PRESETS.map((preset) => {
            const selected = selectedRemarkLines.includes(preset);
            return (
              <button
                key={preset}
                type="button"
                onClick={() => togglePreset(preset)}
                className={`flex min-h-[37px] w-full cursor-pointer items-center justify-between gap-[10px] rounded-[7px] border px-[11px] py-[7px] text-left ${
                  selected
                    ? 'border-[#c2410c] bg-[#fff4e8]'
                    : 'border-[#e4eaf2] bg-white hover:bg-[#fafcff]'
                }`}
              >
                <span className="flex min-w-0 items-center gap-[9px]">
                  <span
                    className={`flex size-[16px] shrink-0 items-center justify-center rounded-[4px] border text-[11px] font-bold ${
                      selected
                        ? 'border-[#c2410c] bg-[#c2410c] text-white'
                        : 'border-[#c5d2e4] bg-white text-transparent'
                    }`}
                  >
                    ✓
                  </span>
                  <span className="text-[12px] font-semibold leading-[17px] text-[#111d32]">
                    {preset}
                  </span>
                </span>
                <span className="shrink-0 text-[11px] font-medium leading-[15px] text-[#c2410c]">
                  {selected ? 'Dipilih' : 'Pilih'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-[24px] flex justify-end gap-[10px]">
          <button
            type="button"
            onClick={closeModal}
            className="h-[40px] min-w-[91px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={() => {
              if (!canSubmit) return;
              markClaimRevise(claim.id, remarkText.trim(), 'CUSTOMER REVISE');
              closeModal();
            }}
            className={`h-[40px] min-w-[152px] rounded-[7px] px-[16px] text-[12px] font-semibold leading-[17px] ${
              canSubmit
                ? 'cursor-pointer bg-[#c2410c] text-white hover:bg-[#a33509]'
                : 'cursor-not-allowed border border-[#e4eaf2] bg-[#e9edf4] text-[#61718a]'
            }`}
          >
            Kirim Revisi
          </button>
        </div>
      </ModalBackdrop>
    );
  }

  /* 9. PIC Insurance Decision Simulation Modal */
  if (type === 'pic') {
    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[605px]">
        <CloseButton onClose={closeModal} />
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.12px] text-[#0756c9]">
          SIMULASI PIC INSURANCE
        </p>
        <h2 className="mt-[9px] text-[23px] font-bold leading-[32px] text-[#111d32]">
          Keputusan PIC Insurance
        </h2>
        <p className="mt-[7px] text-[13px] font-normal leading-[18px] text-[#53637a]">
          Pilih hasil tinjauan untuk menguji alur persetujuan atau pengembalian.
        </p>

        <div className="mt-[20px] rounded-[7px] bg-[#edf4ff] px-[12px] py-[8px]">
          <p className="text-[12px] font-bold leading-[17px] text-[#0756c9]">
            {claim.id}
          </p>
          <p className="text-[11px] font-medium leading-[15px] text-[#53637a]">
            {claim.applicantName}
          </p>
        </div>

        <div className="mt-[16px] rounded-[8px] bg-[#fff4e8] px-[12px] py-[10px]">
          <p className="text-[11px] font-bold leading-[15px] text-[#97430e]">
            Catatan jika ditolak
          </p>
          <p className="mt-[5px] text-[12px] font-medium leading-[17px] text-[#874217]">
            {PIC_REJECT_NOTE}
          </p>
        </div>

        <div className="mt-[34px] flex flex-wrap items-center justify-between gap-[12px]">
          <button
            type="button"
            onClick={closeModal}
            className="h-[40px] min-w-[90px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            Batal
          </button>
          <div className="flex items-center gap-[13px]">
            <button
              type="button"
              onClick={() => {
                applyPicDecision(claim.id, 'REJECT');
                closeModal();
                navigate('/tugas-baru');
              }}
              className="h-[40px] min-w-[130px] cursor-pointer rounded-[7px] border border-[#f3cdd4] bg-[#fff0f1] px-[14px] text-[12px] font-semibold leading-[17px] text-[#a52c41] hover:bg-[#ffe3e6]"
            >
              PIC REJECT
            </button>
            <button
              type="button"
              onClick={() => {
                applyPicDecision(claim.id, 'APPROVED');
                closeModal();
              }}
              className="h-[40px] min-w-[144px] cursor-pointer rounded-[7px] bg-[#0866f5] px-[16px] text-[12px] font-semibold leading-[17px] text-white hover:bg-[#0756c9]"
            >
              PIC APPROVED
            </button>
          </div>
        </div>
      </ModalBackdrop>
    );
  }

  /* 10. SPK Preview Modal (Word Document Format) */
  if (type === 'spk') {
    return (
      <ModalBackdrop
        onClose={closeModal}
        maxWidth="max-w-[860px]"
        panelClassName="flex max-h-[92vh] flex-col overflow-hidden p-0"
      >
        {/* Word-style Viewer Top Bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#e4eaf2] bg-white px-[20px] py-[14px]">
          <div className="flex items-center gap-[12px]">
            <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[8px] bg-[#185abd] text-[15px] font-bold text-white">
              W
            </span>
            <div>
              <h2 className="text-[16px] font-bold leading-[22px] text-[#111d32]">
                {claim.spkNumber}.docx
              </h2>
              <p className="text-[11px] font-normal leading-[15px] text-[#53637a]">
                Pratinjau Dokumen Word · Surat Perintah Kerja ({claim.id})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label="Tutup"
            className="flex h-[34px] w-[36px] cursor-pointer items-center justify-center rounded-[7px] bg-[#f0f4f9] text-[#53637a] hover:bg-[#e3eaf3]"
          >
            <img alt="" src={assets.modalCross} className="size-[16px]" />
          </button>
        </div>

        {/* Scrollable Word Page Canvas */}
        <div className="flex-1 overflow-y-auto bg-[#e6ecf4] px-[16px] py-[20px] sm:px-[28px] sm:py-[28px]">
          <SpkWordPreview claim={claim} />
        </div>

        {/* Viewer Footer Actions */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-[12px] border-t border-[#e4eaf2] bg-white px-[20px] py-[14px]">
          <button
            type="button"
            onClick={() => downloadSpkAsWord(claim)}
            className="inline-flex h-[38px] cursor-pointer items-center justify-center gap-[8px] rounded-[7px] border border-[#bfd3f2] bg-[#edf4ff] px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#dfecff]"
          >
            <svg
              className="size-[15px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Unduh Word (.doc)</span>
          </button>

          <div className="flex items-center gap-[10px]">
            <button
              type="button"
              onClick={closeModal}
              className="h-[38px] min-w-[90px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => openModal('sendSpk', { claimIds: [claim.id] })}
              className="inline-flex h-[38px] min-w-[146px] cursor-pointer items-center justify-center gap-[8px] rounded-[7px] bg-[#0866f5] px-[14px] text-[12px] font-semibold leading-[17px] text-white hover:bg-[#0756c9]"
            >
              <SendIcon className="size-[15px]" />
              <span>Kirim SPK</span>
            </button>
          </div>
        </div>
      </ModalBackdrop>
    );
  }

  /* 11a. Confirm Send SPK Modal (Single or Bulk) */
  if (type === 'sendSpk') {
    const ids = payload?.claimIds || [claim.id];
    const targets = claims.filter((c) => ids.includes(c.id));

    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[560px]">
        <CloseButton onClose={closeModal} />
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.12px] text-[#0756c9]">
          KONFIRMASI PENGIRIMAN SPK
        </p>
        <h2 className="mt-[9px] text-[23px] font-bold leading-[32px] text-[#111d32]">
          {targets.length > 1
            ? `Kirim ${targets.length} SPK terpilih?`
            : 'Kirim SPK ke bengkel rekanan?'}
        </h2>
        <p className="mt-[7px] text-[13px] font-normal leading-[18px] text-[#53637a]">
          Pastikan daftar Surat Perintah Kerja di bawah sudah sesuai sebelum dikirim.
        </p>

        <div className="mt-[18px] flex max-h-[210px] flex-col gap-[8px] overflow-y-auto">
          {targets.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-[7px] bg-[#edf4ff] px-[12px] py-[9px]"
            >
              <div>
                <p className="text-[12px] font-bold leading-[17px] text-[#0756c9]">
                  {item.id} · {item.spkNumber}
                </p>
                <p className="text-[11px] font-medium leading-[15px] text-[#53637a]">
                  {item.applicantName}
                </p>
              </div>
              <span className="text-[11px] font-semibold text-[#111d32]">
                {item.workshop}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-[26px] flex justify-end gap-[10px]">
          <button
            type="button"
            onClick={closeModal}
            className="h-[40px] min-w-[92px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              sendSpkClaims(ids);
              if (typeof payload?.onSent === 'function') {
                payload.onSent();
              }
              openModal('spkSent', { claimIds: ids });
            }}
            className="inline-flex h-[40px] min-w-[148px] cursor-pointer items-center justify-center gap-[8px] rounded-[7px] bg-[#0866f5] px-[16px] text-[12px] font-semibold leading-[17px] text-white hover:bg-[#0756c9]"
          >
            <SendIcon className="size-[15px]" />
            <span>
              {targets.length > 1
                ? `Kirim ${targets.length} SPK`
                : 'Ya, Kirim SPK'}
            </span>
          </button>
        </div>
      </ModalBackdrop>
    );
  }

  /* 11b. SPK Sent Success Modal */
  if (type === 'spkSent' || type === 'printed') {
    const ids = payload?.claimIds || [claim.id];
    const sentTargets = claims.filter((c) => ids.includes(c.id));

    return (
      <ModalBackdrop onClose={closeModal} maxWidth="max-w-[530px]">
        <CloseButton onClose={closeModal} />
        <p className="text-[10px] font-bold leading-[14px] tracking-[1.12px] text-[#13804f]">
          SIMULASI PENGIRIMAN
        </p>
        <h2 className="mt-[9px] text-[23px] font-bold leading-[32px] text-[#111d32]">
          {sentTargets.length > 1
            ? `${sentTargets.length} SPK berhasil dikirim`
            : 'SPK berhasil dikirim'}
        </h2>
        <p className="mt-[7px] text-[13px] font-normal leading-[18px] text-[#53637a]">
          Simulasi pengiriman SPK ke bengkel rekanan berhasil. Status pada daftar
          telah diperbarui.
        </p>

        <div className="mt-[18px] flex max-h-[200px] flex-col gap-[8px] overflow-y-auto">
          {sentTargets.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-[7px] bg-[#e8f7ed] px-[12px] py-[9px]"
            >
              <div>
                <p className="text-[12px] font-bold leading-[17px] text-[#176b49]">
                  {item.id} · {item.spkNumber}
                </p>
                <p className="text-[11px] font-medium leading-[15px] text-[#53637a]">
                  {item.applicantName} — {item.workshop}
                </p>
              </div>
              <span className="text-[11px] font-bold text-[#13804f]">
                Terkirim ✓
              </span>
            </div>
          ))}
        </div>

        <div className="mt-[26px] flex justify-end">
          <button
            type="button"
            onClick={closeModal}
            className="h-[40px] min-w-[96px] cursor-pointer rounded-[7px] bg-[#0866f5] px-[16px] text-[12px] font-semibold leading-[17px] text-white hover:bg-[#0756c9]"
          >
            Selesai
          </button>
        </div>
      </ModalBackdrop>
    );
  }

  return null;
}
