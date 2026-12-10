import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets';
import StatusBadge from '../components/StatusBadge';
import { usePortal } from '../context/PortalContext';

export default function SedangDivalidasiPage() {
  const navigate = useNavigate();
  const { claims } = usePortal();

  const activeClaims = useMemo(
    () => claims.filter((claim) => claim.status === 'IN PROGRESS'),
    [claims]
  );

  return (
    <div>
      {/* Header */}
      <p className="text-[10px] font-bold leading-[14px] tracking-[1.55px] text-[#0756c9]">
        PENGELOLAAN KLAIM
      </p>
      <h1 className="mt-[6px] text-[31px] font-bold leading-[42px] text-[#111d32]">
        Sedang Divalidasi
      </h1>
      <p className="mt-[3px] text-[14px] font-normal leading-[19px] text-[#53637a]">
        Lanjutkan peninjauan klaim yang sudah dibuka oleh validator.
      </p>

      {/* Queue Summary Banner */}
      <div className="mt-[20px] flex min-h-[80px] items-center gap-[15px] rounded-[10px] border border-[#d9e8ff] bg-[#eaf3ff] px-[15px] py-[14px]">
        <div className="flex size-[43px] shrink-0 items-center justify-center rounded-[8px] bg-[#d6e8ff]">
          <img alt="" src={assets.bannerClock} className="size-[21px]" />
        </div>
        <div>
          <p className="text-[15px] font-semibold leading-[21px] text-[#124179]">
            Antrean validasi
          </p>
          <p className="mt-[4px] text-[12px] font-normal leading-[17px] text-[#315781]">
            Klaim berstatus IN PROGRESS menunggu keputusan Anda.
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="mt-[20px] overflow-hidden rounded-[12px] border border-[#e4eaf2] bg-white">
        <div className="px-[20px] pt-[12px] pb-[15px]">
          <h2 className="text-[16px] font-semibold leading-[22px] text-[#111d32]">
            Daftar klaim aktif
          </h2>
          <p className="mt-[4px] text-[12px] font-normal leading-[17px] text-[#65758b]">
            Gunakan aksi di kanan untuk membuka informasi pengajuan.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="h-[40px] bg-[#f1f5fa] text-[10px] font-bold leading-[13px] tracking-[0.65px] text-[#506079]">
                <th className="pl-[20px] font-bold">NO. KLAIM</th>
                <th className="font-bold">PEMOHON</th>
                <th className="font-bold">KENDARAAN</th>
                <th className="font-bold">TGL. PENGAJUAN</th>
                <th className="font-bold">STATUS</th>
                <th className="pr-[20px] font-bold">AKSI</th>
              </tr>
            </thead>
            <tbody>
              {activeClaims.length === 0 ? (
                <tr className="border-t border-[#e4eaf2] bg-white">
                  <td colSpan={6} className="px-[20px] py-[18px]">
                    <p className="text-[14px] font-semibold leading-[19px] text-[#111d32]">
                      Belum ada klaim dengan status ini
                    </p>
                    <p className="mt-[6px] text-[12px] font-normal leading-[17px] text-[#65758b]">
                      Klaim akan muncul di sini setelah statusnya diperbarui.
                    </p>
                  </td>
                </tr>
              ) : (
                activeClaims.map((claim) => (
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
                    <td>
                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/detail-claim/${claim.id}`, {
                            state: { from: '/sedang-divalidasi' },
                          })
                        }
                        className="inline-flex h-[35px] cursor-pointer items-center gap-[20px] rounded-[6px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:underline"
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
