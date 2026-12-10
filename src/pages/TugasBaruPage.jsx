import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets';
import StatusBadge from '../components/StatusBadge';
import { usePortal } from '../context/PortalContext';

const FILTER_LABELS = {
  all: 'Status: Semua',
  onlyNew: 'Status: NEW',
  onlyReject: 'Status: REVISE / REJECT',
};

export default function TugasBaruPage() {
  const navigate = useNavigate();
  const {
    claims,
    newTaskFilter,
    setNewTaskFilter,
    newTaskSearch,
    setNewTaskSearch,
    openModal,
    openClaimForReview,
  } = usePortal();

  const filteredClaims = useMemo(() => {
    return claims.filter((claim) => {
      const isQueueStatus =
        claim.status === 'NEW' ||
        claim.status === 'REJECT' ||
        claim.status === 'REVISE';
      if (!isQueueStatus) return false;
      if (newTaskFilter === 'onlyNew' && claim.status !== 'NEW') return false;
      if (
        newTaskFilter === 'onlyReject' &&
        claim.status !== 'REJECT' &&
        claim.status !== 'REVISE'
      ) {
        return false;
      }
      if (newTaskSearch.trim()) {
        const q = newTaskSearch.trim().toLowerCase();
        const match =
          claim.id.toLowerCase().includes(q) ||
          claim.applicantName.toLowerCase().includes(q) ||
          claim.vehicle.toLowerCase().includes(q) ||
          claim.plateNumber.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [claims, newTaskFilter, newTaskSearch]);

  const handleOpenClaim = (claimId) => {
    openClaimForReview(claimId);
    navigate(`/detail-claim/${claimId}`, { state: { from: '/tugas-baru' } });
  };

  const handleResetSearch = () => {
    setNewTaskSearch('');
    setNewTaskFilter('all');
  };

  return (
    <div>
      {/* Header */}
      <p className="text-[10px] font-bold leading-[14px] tracking-[1.55px] text-[#0756c9]">
        PENGELOLAAN KLAIM
      </p>
      <h1 className="mt-[6px] text-[31px] font-bold leading-[42px] text-[#111d32]">
        New Claims
      </h1>
      <p className="mt-[3px] text-[14px] font-normal leading-[19px] text-[#53637a]">
        Tinjau klaim baru dan klaim yang dikembalikan oleh PIC Insurance.
      </p>

      {/* Queue Summary Banner */}
      <div className="mt-[20px] flex min-h-[80px] items-center gap-[15px] rounded-[10px] border border-[#d9e8ff] bg-[#eaf3ff] px-[15px] py-[14px]">
        <div className="flex size-[43px] shrink-0 items-center justify-center rounded-[8px] bg-[#d6e8ff]">
          <img alt="" src={assets.bannerInbox} className="size-[21px]" />
        </div>
        <div>
          <p className="text-[15px] font-semibold leading-[21px] text-[#124179]">
            Antrean peninjauan
          </p>
          <p className="mt-[4px] text-[12px] font-normal leading-[17px] text-[#315781]">
            Buka klaim berstatus NEW atau REVISE untuk mulai validasi.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-[20px] flex flex-wrap items-center justify-between gap-[12px]">
        <div className="flex flex-wrap items-center gap-[10px]">
          <button
            type="button"
            onClick={() => openModal('search')}
            className="flex h-[40px] w-full cursor-pointer items-center gap-[9px] rounded-[7px] border border-[#e4eaf2] bg-white px-[11px] text-left hover:border-[#c8d6eb] sm:w-[425px]"
          >
            <img alt="" src={assets.search} className="size-[17px] shrink-0" />
            <span
              className={`truncate text-[13px] font-medium leading-[18px] ${
                newTaskSearch ? 'text-[#111d32]' : 'text-[#53637a]'
              }`}
            >
              {newTaskSearch || 'Cari nomor klaim atau nama pemohon'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleResetSearch}
            className="h-[36px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[12px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            Reset pencarian
          </button>
        </div>

        <div className="flex items-center gap-[15px]">
          <span className="inline-flex h-[36px] min-w-[159px] items-center rounded-[7px] bg-[#e8f1ff] px-[12px] text-[12px] font-semibold leading-[17px] text-[#0756c9]">
            {FILTER_LABELS[newTaskFilter]}
          </span>

          <button
            type="button"
            onClick={() => openModal('filter')}
            className="inline-flex h-[36px] w-[140px] cursor-pointer items-center gap-[7px] rounded-[7px] border border-[#e4eaf2] bg-white px-[10px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            <img alt="" src={assets.filter} className="size-[17px]" />
            <span>Filter status</span>
          </button>
        </div>
      </div>

      {/* Task List Table */}
      <div className="mt-[17px] overflow-hidden rounded-[12px] border border-[#e4eaf2] bg-white">
        <div className="px-[20px] pt-[12px] pb-[15px]">
          <h2 className="text-[16px] font-semibold leading-[22px] text-[#111d32]">
            Daftar tugas
          </h2>
          <p className="mt-[4px] text-[12px] font-normal leading-[17px] text-[#65758b]">
            Gunakan aksi di kanan untuk membuka informasi pengajuan.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="h-[39px] bg-[#f1f5fa] text-[10px] font-bold leading-[13px] tracking-[0.65px] text-[#506079]">
                <th className="pl-[20px] font-bold">NO. KLAIM</th>
                <th className="font-bold">PEMOHON</th>
                <th className="font-bold">KENDARAAN</th>
                <th className="font-bold">TGL. PENGAJUAN</th>
                <th className="font-bold">STATUS</th>
                <th className="pr-[20px] font-bold">AKSI</th>
              </tr>
            </thead>
            <tbody>
              {filteredClaims.length === 0 ? (
                <tr className="border-t border-[#e4eaf2] bg-white">
                  <td colSpan={6} className="px-[20px] py-[18px]">
                    <p className="text-[14px] font-semibold leading-[19px] text-[#111d32]">
                      Tidak ada klaim yang cocok
                    </p>
                    <p className="mt-[6px] text-[12px] font-normal leading-[17px] text-[#65758b]">
                      Ubah filter atau reset pencarian untuk melihat tugas lainnya.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredClaims.map((claim) => (
                  <tr
                    key={claim.id}
                    className="h-[64px] border-t border-[#e4eaf2] bg-white hover:bg-[#fafcff]"
                  >
                    <td className="pl-[20px] text-[12px] font-semibold leading-[17px] text-[#0756c9]">
                      {claim.id}
                    </td>
                    <td className="text-[13px] font-semibold leading-[18px] text-[#111d32]">
                      {claim.applicantName}
                    </td>
                    <td>
                      <div className="text-[12px] font-medium leading-[17px] text-[#111d32]">
                        {claim.vehicle}
                      </div>
                      <div className="mt-[4px] text-[10px] font-normal leading-[14px] text-[#65758b]">
                        {claim.plateNumber}
                      </div>
                    </td>
                    <td className="text-[12px] font-normal leading-[17px] text-[#53637a]">
                      {claim.submittedDateShort}
                    </td>
                    <td>
                      <StatusBadge status={claim.status} />
                    </td>
                    <td className="pr-[20px]">
                      <button
                        type="button"
                        onClick={() => handleOpenClaim(claim.id)}
                        className="inline-flex h-[35px] cursor-pointer items-center gap-[16px] rounded-[6px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:underline"
                      >
                        <span>Lihat Detail</span>
                        <img
                          alt=""
                          src={assets.tableChevBlue}
                          className="size-[14px]"
                        />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex h-[48px] items-center border-t border-[#e4eaf2] px-[20px]">
          <span className="text-[11px] font-normal leading-[15px] text-[#65758b]">
            Data simulasi &nbsp;·&nbsp; Menampilkan pengajuan sesuai status dan filter.
          </span>
        </div>
      </div>
    </div>
  );
}
