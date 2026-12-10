import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets';
import StatusBadge from '../components/StatusBadge';
import { usePortal } from '../context/PortalContext';
import { LEAD_TIME_BUCKETS } from '../data/mockData';

function ReviseIcon({ color = '#c2410c' }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function CustomerReviseIcon({ color = '#7c3aed' }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M17 11l2 2 4-4" />
    </svg>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { claims, counts, openClaimForReview, setNewTaskFilter, setNewTaskSearch } =
    usePortal();
  const [selectedMetricTab, setSelectedMetricTab] = useState('ALL');

  const metricTabs = [
    {
      key: 'ALL',
      label: 'Total Pengajuan',
      value: String(counts.total).padStart(2, '0'),
      subtitle: 'Semua pengajuan',
      icon: <img alt="" src={assets.metricFile} className="size-[18px]" />,
      iconBg: 'bg-[#eaf2ff]',
      accentColor: '#0866f5',
    },
    {
      key: 'NEW',
      label: 'NEW',
      value: String(counts.newCount),
      subtitle: 'Menunggu ditinjau',
      icon: <img alt="" src={assets.metricInbox} className="size-[18px]" />,
      iconBg: 'bg-[#eaf2ff]',
      accentColor: '#0866f5',
    },
    {
      key: 'IN PROGRESS',
      label: 'IN PROGRESS',
      value: String(counts.inProgressCount),
      subtitle: 'Sedang divalidasi',
      icon: <img alt="" src={assets.metricClock} className="size-[18px]" />,
      iconBg: 'bg-[#fff3df]',
      accentColor: '#d97706',
    },
    {
      key: 'REVISE',
      label: 'REVISE',
      value: String(counts.reviseCount),
      subtitle: 'Perlu revisi',
      icon: <ReviseIcon />,
      iconBg: 'bg-[#fff0e5]',
      accentColor: '#c2410c',
    },
    {
      key: 'CUSTOMER REVISE',
      label: 'CUSTOMER REVISE',
      value: String(counts.customerReviseCount),
      subtitle: 'Revisi pemohon',
      icon: <CustomerReviseIcon />,
      iconBg: 'bg-[#f3e8ff]',
      accentColor: '#7c3aed',
    },
    {
      key: 'VALID',
      label: 'VALID',
      value: String(counts.validCount),
      subtitle: 'Lolos validasi',
      icon: <img alt="" src={assets.metricCheck} className="size-[18px]" />,
      iconBg: 'bg-[#e7f7ef]',
      accentColor: '#13804f',
    },
    {
      key: 'NOT VALID',
      label: 'NOT VALID',
      value: String(counts.notValidCount),
      subtitle: 'Kembali ke pemohon',
      icon: <img alt="" src={assets.metricCross} className="size-[18px]" />,
      iconBg: 'bg-[#fcecf0]',
      accentColor: '#ba3947',
    },
  ];

  const activeTabMeta =
    metricTabs.find((t) => t.key === selectedMetricTab) || metricTabs[0];

  const filteredClaimsForLeadTime = useMemo(() => {
    if (selectedMetricTab === 'ALL') return claims;
    if (selectedMetricTab === 'REVISE') {
      return claims.filter(
        (c) => c.status === 'REVISE' || c.status === 'REJECT'
      );
    }
    if (selectedMetricTab === 'VALID') {
      return claims.filter(
        (c) => c.status === 'VALID' || c.status === 'APPROVED'
      );
    }
    return claims.filter((c) => c.status === selectedMetricTab);
  }, [claims, selectedMetricTab]);

  const leadTimeSeries = useMemo(() => {
    return LEAD_TIME_BUCKETS.map((bucket) => ({
      ...bucket,
      count: filteredClaimsForLeadTime.filter(
        (c) => c.leadTimeBucket === bucket.key
      ).length,
    }));
  }, [filteredClaimsForLeadTime]);

  const chartMax = useMemo(() => {
    const maxVal = Math.max(...leadTimeSeries.map((d) => d.count), 2);
    return Math.ceil(maxVal / 2) * 2;
  }, [leadTimeSeries]);

  const yTicks = useMemo(() => {
    const mid = chartMax / 2;
    return [chartMax, mid, 0];
  }, [chartMax]);

  const handleOpenClaim = (claimId) => {
    openClaimForReview(claimId);
    navigate(`/detail-claim/${claimId}`, { state: { from: '/dashboard' } });
  };

  const handleGoToTugasBaru = () => {
    setNewTaskFilter('all');
    setNewTaskSearch('');
    navigate('/tugas-baru');
  };

  return (
    <div>
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-[16px]">
        <div>
          <p className="text-[10px] font-bold leading-[14px] tracking-[1.55px] text-[#0756c9]">
            RINGKASAN OPERASIONAL
          </p>
          <h1 className="mt-[6px] text-[31px] font-bold leading-[42px] text-[#111d32]">
            Dashboard
          </h1>
          <p className="mt-[3px] text-[14px] font-normal leading-[19px] text-[#53637a]">
            Pantau pengajuan klaim, aktivitas validasi, dan tindak lanjut PIC Insurance.
          </p>
        </div>

        <div className="mt-[29px] inline-flex h-[33px] items-center gap-[8px] rounded-[7px] border border-[#e4eaf2] bg-white px-[12px]">
          <img alt="" src={assets.calendar} className="size-[16px]" />
          <span className="text-[12px] font-medium leading-[17px] text-[#53637a]">
            16–22 Agustus 2026
          </span>
        </div>
      </div>

      {/* 7 Interactive KPI Metric Tabs */}
      <div className="mt-[18px] grid grid-cols-2 gap-[12px] md:grid-cols-4 xl:grid-cols-7">
        {metricTabs.map((metric) => {
          const isSelected = selectedMetricTab === metric.key;
          return (
            <button
              key={metric.key}
              type="button"
              onClick={() => setSelectedMetricTab(metric.key)}
              className={`group flex min-h-[110px] cursor-pointer flex-col justify-between rounded-[11px] border px-[14px] py-[13px] text-left transition-all ${
                isSelected
                  ? 'border-[#0866f5] bg-[#f7fbff] ring-2 ring-[#0866f5]/15'
                  : 'border-[#e4eaf2] bg-white hover:border-[#bfd3f2] hover:bg-[#fafcff]'
              }`}
            >
              <div className="flex items-center gap-[10px]">
                <span
                  className={`flex size-[32px] shrink-0 items-center justify-center rounded-[7px] ${metric.iconBg}`}
                >
                  {metric.icon}
                </span>
                <span
                  className={`text-[11px] font-bold leading-[14px] ${
                    isSelected ? 'text-[#0756c9]' : 'text-[#53637a]'
                  }`}
                >
                  {metric.label}
                </span>
              </div>
              <div className="mt-[10px] flex items-baseline gap-[8px]">
                <span className="text-[27px] font-bold leading-[34px] text-[#111d32]">
                  {metric.value}
                </span>
                <span className="truncate text-[10px] font-medium leading-[14px] text-[#65758b]">
                  {metric.subtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Full-Width Lead Time Chart Card */}
      <div className="mt-[18px] rounded-[11px] border border-[#e4eaf2] bg-white px-[22px] pt-[18px] pb-[22px]">
        <div className="flex flex-wrap items-start justify-between gap-[12px]">
          <div>
            <div className="flex flex-wrap items-center gap-[10px]">
              <h2 className="text-[16px] font-semibold leading-[22px] text-[#111d32]">
                Lead Time
              </h2>
              <span className="inline-flex h-[22px] items-center rounded-[6px] bg-[#edf4ff] px-[9px] text-[11px] font-semibold text-[#0756c9]">
                {selectedMetricTab === 'ALL'
                  ? 'Semua status'
                  : `Filter: ${activeTabMeta.label}`}
              </span>
            </div>
            <p className="mt-[3px] text-[12px] font-normal leading-[16px] text-[#65758b]">
              Distribusi waktu penanganan klaim berdasarkan kategori tab di atas (
              {filteredClaimsForLeadTime.length} pengajuan).
            </p>
          </div>

          <div className="flex items-center gap-[14px]">
            {selectedMetricTab !== 'ALL' && (
              <button
                type="button"
                onClick={() => setSelectedMetricTab('ALL')}
                className="cursor-pointer rounded-[6px] border border-[#e4eaf2] bg-white px-[10px] py-[5px] text-[11px] font-semibold text-[#0756c9] hover:bg-[#f5f8fd]"
              >
                Reset filter tab
              </button>
            )}
            <div className="flex items-center gap-[8px]">
              <span
                className="size-[9px] rounded-[3px]"
                style={{ backgroundColor: activeTabMeta.accentColor }}
              />
              <span className="text-[11px] font-medium leading-[15px] text-[#53637a]">
                {activeTabMeta.label}
              </span>
            </div>
          </div>
        </div>

        {/* Bar Chart Canvas */}
        <div className="relative mt-[26px] h-[180px]">
          {/* Horizontal grid lines */}
          {yTicks.map((val, idx) => (
            <div
              key={val}
              className="absolute inset-x-0 flex items-center"
              style={{ top: `${idx * 68}px` }}
            >
              <span className="w-[32px] text-[11px] font-medium leading-[14px] text-[#65758b]">
                {val}
              </span>
              <div className="h-px flex-1 bg-[#e9eef6]" />
            </div>
          ))}

          {/* Bars + X-axis Lead Time Labels */}
          <div className="relative ml-[32px] grid h-full grid-cols-5 pt-[7px]">
            {leadTimeSeries.map((item) => {
              const barHeight =
                chartMax > 0 ? Math.round((item.count / chartMax) * 136) : 0;
              const isPeak =
                item.count > 0 &&
                item.count === Math.max(...leadTimeSeries.map((d) => d.count));

              return (
                <div
                  key={item.key}
                  className="flex flex-col items-center justify-end"
                >
                  <div className="flex h-[136px] w-full flex-col items-center justify-end">
                    {item.count > 0 && (
                      <span className="mb-[4px] text-[11px] font-bold leading-[14px] text-[#111d32]">
                        {item.count}
                      </span>
                    )}
                    <div
                      title={`${item.label}: ${item.count} pengajuan`}
                      style={{
                        height: `${barHeight}px`,
                        backgroundColor:
                          item.count === 0
                            ? 'transparent'
                            : isPeak
                            ? activeTabMeta.accentColor
                            : '#a7c9ff',
                      }}
                      className="w-[56px] rounded-t-[6px] transition-all duration-200 hover:opacity-90 sm:w-[76px]"
                    />
                  </div>
                  <span className="mt-[12px] text-[11px] font-semibold leading-[15px] text-[#53637a]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Claims Table */}
      <div className="mt-[18px] overflow-hidden rounded-[12px] border border-[#e4eaf2] bg-white">
        <div className="flex h-[56px] items-center justify-between px-[22px]">
          <div className="flex items-center gap-[10px]">
            <h2 className="text-[16px] font-semibold leading-[22px] text-[#111d32]">
              Pengajuan terbaru
            </h2>
            {selectedMetricTab !== 'ALL' && (
              <span className="text-[12px] font-medium text-[#65758b]">
                · Menampilkan {filteredClaimsForLeadTime.length} klaim ({activeTabMeta.label})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleGoToTugasBaru}
            className="inline-flex h-[36px] cursor-pointer items-center gap-[7px] rounded-[7px] border border-[#e4eaf2] bg-white px-[12px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
          >
            <img alt="" src={assets.btnArrowRightBlue} className="size-[17px]" />
            <span>Lihat Tugas Baru</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="h-[40px] bg-[#f1f5fa] text-[10px] font-bold leading-[13px] tracking-[0.65px] text-[#506079]">
                <th className="pl-[22px] font-bold">ID KLAIM</th>
                <th className="font-bold">PEMOHON</th>
                <th className="font-bold">KENDARAAN</th>
                <th className="font-bold">TGL. PENGAJUAN</th>
                <th className="font-bold">LEAD TIME</th>
                <th className="font-bold">STATUS</th>
                <th className="pr-[22px] font-bold">AKSI</th>
              </tr>
            </thead>
            <tbody>
              {filteredClaimsForLeadTime.length === 0 ? (
                <tr className="border-t border-[#e4eaf2] bg-white">
                  <td colSpan={7} className="px-[22px] py-[20px]">
                    <p className="text-[13px] font-semibold text-[#111d32]">
                      Tidak ada pengajuan untuk kategori {activeTabMeta.label}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredClaimsForLeadTime.map((claim) => {
                  const bucketLabel =
                    LEAD_TIME_BUCKETS.find((b) => b.key === claim.leadTimeBucket)
                      ?.label || 'Same Day';
                  return (
                    <tr
                      key={claim.id}
                      className="h-[52px] border-t border-[#e4eaf2] bg-white hover:bg-[#fafcff]"
                    >
                      <td className="pl-[22px] text-[12px] font-semibold leading-[17px] text-[#0756c9]">
                        {claim.id}
                      </td>
                      <td className="text-[13px] font-semibold leading-[18px] text-[#111d32]">
                        {claim.applicantName}
                      </td>
                      <td className="py-[6px]">
                        <div className="text-[12px] font-medium leading-[17px] text-[#111d32]">
                          {claim.vehicle}
                        </div>
                        <div className="text-[10px] font-normal leading-[14px] text-[#65758b]">
                          {claim.plateNumber}
                        </div>
                      </td>
                      <td className="text-[12px] font-normal leading-[17px] text-[#53637a]">
                        {claim.submittedDateShort}
                      </td>
                      <td className="text-[12px] font-medium leading-[17px] text-[#53637a]">
                        {bucketLabel}
                      </td>
                      <td>
                        <StatusBadge status={claim.status} />
                      </td>
                      <td className="pr-[22px]">
                        <button
                          type="button"
                          onClick={() => handleOpenClaim(claim.id)}
                          className="inline-flex h-[32px] cursor-pointer items-center gap-[14px] rounded-[6px] text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:underline"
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
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex h-[40px] items-center border-t border-[#e4eaf2] px-[22px]">
          <span className="text-[11px] font-normal leading-[15px] text-[#65758b]">
            Data simulasi &nbsp;·&nbsp; {filteredClaimsForLeadTime.length}{' '}
            pengajuan ditampilkan
          </span>
        </div>
      </div>
    </div>
  );
}
