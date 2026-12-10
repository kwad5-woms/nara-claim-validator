import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets';
import StatusBadge from '../components/StatusBadge';
import { usePortal } from '../context/PortalContext';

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

export default function ProsesCetakSpkPage() {
  const navigate = useNavigate();
  const { claims, openModal } = usePortal();
  const [selectedIds, setSelectedIds] = useState([]);

  const approvedClaims = useMemo(
    () => claims.filter((claim) => claim.status === 'APPROVED'),
    [claims]
  );

  // Keep selectedIds synced if claims change or after sending
  useEffect(() => {
    const validIds = new Set(approvedClaims.map((c) => c.id));
    setSelectedIds((prev) => prev.filter((id) => validIds.has(id)));
  }, [approvedClaims]);

  const allSelected =
    approvedClaims.length > 0 && selectedIds.length === approvedClaims.length;
  const someSelected =
    selectedIds.length > 0 && selectedIds.length < approvedClaims.length;

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(approvedClaims.map((c) => c.id));
    }
  };

  const toggleSelectOne = (claimId) => {
    setSelectedIds((prev) =>
      prev.includes(claimId)
        ? prev.filter((id) => id !== claimId)
        : [...prev, claimId]
    );
  };

  const handleBulkSend = () => {
    if (selectedIds.length === 0) return;
    openModal('sendSpk', {
      claimIds: selectedIds,
      onSent: () => setSelectedIds([]),
    });
  };

  const handleSingleSend = (claimId) => {
    openModal('sendSpk', {
      claimIds: [claimId],
      onSent: () =>
        setSelectedIds((prev) => prev.filter((id) => id !== claimId)),
    });
  };

  return (
    <div>
      {/* Header */}
      <p className="text-[10px] font-bold leading-[14px] tracking-[1.55px] text-[#0756c9]">
        PENERBITAN SPK
      </p>
      <h1 className="mt-[6px] text-[31px] font-bold leading-[42px] text-[#111d32]">
        Proses Kirim SPK
      </h1>
      <p className="mt-[3px] text-[14px] font-normal leading-[19px] text-[#53637a]">
        Kelola dan kirim surat perintah kerja untuk klaim yang telah disetujui PIC Insurance.
      </p>

      {/* Banner */}
      <div className="mt-[20px] flex min-h-[80px] items-center gap-[15px] rounded-[10px] border border-[#d9e8ff] bg-[#eaf3ff] px-[15px] py-[14px]">
        <div className="flex size-[43px] shrink-0 items-center justify-center rounded-[8px] bg-[#d6e8ff]">
          <img alt="" src={assets.bannerPrinter} className="size-[21px]" />
        </div>
        <div>
          <p className="text-[15px] font-semibold leading-[21px] text-[#124179]">
            Klaim siap kirim
          </p>
          <p className="mt-[4px] text-[12px] font-normal leading-[17px] text-[#315781]">
            Centang daftar klaim untuk kirim SPK sekaligus, atau gunakan tombol kirim pada masing-masing baris.
          </p>
        </div>
      </div>

      {/* Table Card */}
      <div className="mt-[20px] overflow-hidden rounded-[12px] border border-[#e4eaf2] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-[14px] px-[22px] pt-[14px] pb-[15px]">
          <div>
            <h2 className="text-[16px] font-semibold leading-[22px] text-[#111d32]">
              Daftar persetujuan PIC
            </h2>
            <p className="mt-[4px] text-[12px] font-normal leading-[17px] text-[#65758b]">
              Pilih klaim yang akan dikirim ke bengkel rekanan atau buka detail SPK.
            </p>
          </div>

          <div className="flex items-center gap-[12px]">
            {selectedIds.length > 0 && (
              <span className="inline-flex h-[36px] items-center rounded-[7px] bg-[#edf4ff] px-[12px] text-[12px] font-semibold text-[#0756c9]">
                {selectedIds.length} klaim dipilih
              </span>
            )}
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={handleBulkSend}
              className={`inline-flex h-[38px] items-center gap-[8px] rounded-[7px] px-[15px] text-[12px] font-semibold leading-[17px] ${
                selectedIds.length > 0
                  ? 'cursor-pointer bg-[#0866f5] text-white hover:bg-[#0756c9]'
                  : 'cursor-not-allowed border border-[#e4eaf2] bg-[#f1f5fa] text-[#8b9bb2]'
              }`}
            >
              <SendIcon className="size-[15px]" />
              <span>
                Kirim SPK Terpilih
                {selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}
              </span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[940px] border-collapse text-left">
            <thead>
              <tr className="h-[40px] bg-[#f1f5fa] text-[10px] font-bold leading-[13px] tracking-[0.65px] text-[#506079]">
                <th className="w-[52px] pl-[22px]">
                  <button
                    type="button"
                    onClick={toggleSelectAll}
                    aria-label="Pilih semua klaim"
                    className={`flex size-[18px] cursor-pointer items-center justify-center rounded-[4px] border ${
                      allSelected || someSelected
                        ? 'border-[#0866f5] bg-[#0866f5]'
                        : 'border-[#9db1cf] bg-white hover:border-[#0866f5]'
                    }`}
                  >
                    {allSelected && (
                      <img
                        alt=""
                        src={assets.checkboxCheck}
                        className="size-[12px]"
                      />
                    )}
                    {someSelected && (
                      <span className="block h-[2px] w-[8px] rounded-full bg-white" />
                    )}
                  </button>
                </th>
                <th className="font-bold">NO. KLAIM</th>
                <th className="font-bold">PEMOHON</th>
                <th className="font-bold">BENGKEL TUJUAN</th>
                <th className="font-bold">TGL. VALIDASI</th>
                <th className="font-bold">STATUS</th>
                <th className="pr-[22px] font-bold">AKSI</th>
              </tr>
            </thead>
            <tbody>
              {approvedClaims.length === 0 ? (
                <tr className="border-t border-[#e4eaf2] bg-white">
                  <td colSpan={7} className="px-[22px] py-[18px]">
                    <p className="text-[14px] font-semibold leading-[19px] text-[#111d32]">
                      Belum ada klaim dengan status ini
                    </p>
                    <p className="mt-[6px] text-[12px] font-normal leading-[17px] text-[#65758b]">
                      Klaim akan muncul di sini setelah statusnya diperbarui.
                    </p>
                  </td>
                </tr>
              ) : (
                approvedClaims.map((claim) => {
                  const isChecked = selectedIds.includes(claim.id);
                  return (
                    <tr
                      key={claim.id}
                      className={`h-[64px] border-t border-[#e4eaf2] transition-colors ${
                        isChecked
                          ? 'bg-[#f4f8ff]'
                          : 'bg-white hover:bg-[#fafcff]'
                      }`}
                    >
                      <td className="pl-[22px]">
                        <button
                          type="button"
                          onClick={() => toggleSelectOne(claim.id)}
                          aria-label={`Pilih ${claim.id}`}
                          className={`flex size-[18px] cursor-pointer items-center justify-center rounded-[4px] border ${
                            isChecked
                              ? 'border-[#0866f5] bg-[#0866f5]'
                              : 'border-[#9db1cf] bg-white hover:border-[#0866f5]'
                          }`}
                        >
                          {isChecked && (
                            <img
                              alt=""
                              src={assets.checkboxCheck}
                              className="size-[12px]"
                            />
                          )}
                        </button>
                      </td>
                      <td className="text-[12px] font-semibold leading-[17px] text-[#0756c9]">
                        {claim.id}
                      </td>
                      <td className="text-[13px] font-semibold leading-[18px] text-[#111d32]">
                        {claim.applicantName}
                      </td>
                      <td className="text-[12px] font-medium leading-[17px] text-[#111d32]">
                        {claim.workshop}
                      </td>
                      <td className="text-[12px] font-normal leading-[17px] text-[#53637a]">
                        {claim.validatedDate}
                      </td>
                      <td>
                        <StatusBadge
                          status={claim.spkSent ? 'SPK TERKIRIM' : claim.status}
                        />
                      </td>
                      <td className="pr-[22px]">
                        <div className="flex items-center gap-[14px]">
                          <button
                            type="button"
                            onClick={() => handleSingleSend(claim.id)}
                            className={`inline-flex h-[32px] cursor-pointer items-center gap-[6px] rounded-[6px] px-[11px] text-[12px] font-semibold leading-[17px] ${
                              claim.spkSent
                                ? 'border border-[#d9e8ff] bg-[#edf4ff] text-[#0756c9] hover:bg-[#dfeefe]'
                                : 'bg-[#0866f5] text-white hover:bg-[#0756c9]'
                            }`}
                          >
                            <SendIcon className="size-[13px]" />
                            <span>
                              {claim.spkSent ? 'Kirim Ulang' : 'Kirim SPK'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => navigate(`/detail-spk/${claim.id}`)}
                            className="inline-flex h-[32px] cursor-pointer items-center gap-[10px] rounded-[6px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:underline"
                          >
                            <span>Detail SPK</span>
                            <img
                              alt=""
                              src={assets.tableChevBlue}
                              className="size-[14px]"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex h-[48px] items-center justify-between border-t border-[#e4eaf2] px-[22px]">
          <span className="text-[11px] font-normal leading-[15px] text-[#65758b]">
            Data simulasi &nbsp;·&nbsp; Menampilkan {approvedClaims.length} klaim
            disetujui PIC Insurance.
          </span>
        </div>
      </div>
    </div>
  );
}
