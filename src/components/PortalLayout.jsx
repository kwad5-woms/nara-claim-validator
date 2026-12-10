import { Link, Outlet, useLocation } from 'react-router-dom';
import { assets } from '../assets';
import { usePortal } from '../context/PortalContext';
import BrandLogo from './BrandLogo';

const BREADCRUMB_MAP = [
  { prefix: '/dashboard', label: 'Dashboard' },
  { prefix: '/tugas-baru', label: 'Tugas Baru' },
  { prefix: '/sedang-divalidasi', label: 'Sedang Divalidasi' },
  { prefix: '/detail-claim', label: 'Detail Claim' },
  { prefix: '/riwayat-validasi', label: 'Riwayat Validasi' },
  { prefix: '/proses-kirim-spk', label: 'Proses Kirim SPK' },
  { prefix: '/proses-cetak-spk', label: 'Proses Kirim SPK' },
  { prefix: '/detail-spk', label: 'Detail SPK' },
  { prefix: '/profil', label: 'Profil' },
];

export default function PortalLayout() {
  const location = useLocation();
  const { user, counts, openModal } = usePortal();

  const pathname = location.pathname;
  const currentBreadcrumb =
    BREADCRUMB_MAP.find((item) => pathname.startsWith(item.prefix))?.label ||
    'Dashboard';

  const workspaceItems = [
    {
      key: 'dash',
      label: 'Dashboard',
      to: '/dashboard',
      active: pathname.startsWith('/dashboard'),
      icon: assets.navDash,
      iconActive: assets.navDashActive,
    },
    {
      key: 'new',
      label: 'Tugas Baru',
      to: '/tugas-baru',
      active: pathname.startsWith('/tugas-baru'),
      icon: assets.navInbox,
      iconActive: assets.navInboxActive,
      badge: counts.newCount,
    },
    {
      key: 'progress',
      label: 'Sedang Divalidasi',
      to: '/sedang-divalidasi',
      active:
        pathname.startsWith('/sedang-divalidasi') ||
        pathname.startsWith('/detail-claim'),
      icon: assets.navClock,
      iconActive: assets.navClockActive,
    },
    {
      key: 'history',
      label: 'Riwayat Validasi',
      to: '/riwayat-validasi',
      active: pathname.startsWith('/riwayat-validasi'),
      icon: assets.navHistory,
      iconActive: assets.navHistoryActive,
    },
    {
      key: 'print',
      label: 'Proses Kirim SPK',
      to: '/proses-kirim-spk',
      active:
        pathname.startsWith('/proses-kirim-spk') ||
        pathname.startsWith('/proses-cetak-spk') ||
        pathname.startsWith('/detail-spk'),
      icon: assets.navPrinter,
      iconActive: assets.navPrinterActive,
    },
  ];

  const isProfileActive = pathname.startsWith('/profil');

  return (
    <div className="flex min-h-screen w-full bg-[#f5f7fb]">
      {/* Sidebar */}
      <aside className="sticky top-0 flex h-screen w-[240px] shrink-0 flex-col justify-between border-r border-[#e5ebf3] bg-white">
        <div>
          {/* Brand */}
          <div className="px-[20px] pt-[23px] pb-[20px]">
            <Link to="/dashboard" className="block">
              <BrandLogo />
            </Link>
          </div>
          <div className="mx-[20px] h-px bg-[#e5ebf3]" />

          {/* Workspace Nav */}
          <div className="px-[12px] pt-[26px]">
            <p className="px-[12px] pb-[11px] text-[10px] font-bold leading-[14px] tracking-[1.6px] text-[#64748b]">
              RUANG KERJA
            </p>
            <nav className="flex flex-col gap-[6px]">
              {workspaceItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.to}
                  className={`relative flex h-[43px] items-center rounded-[8px] px-[13px] ${
                    item.active
                      ? 'bg-[#ecf4ff] font-semibold text-[#0756c9]'
                      : 'font-medium text-[#53637a] hover:bg-[#f5f8fd] hover:text-[#111d32]'
                  }`}
                >
                  {item.active && (
                    <span className="absolute left-0 top-[9px] h-[25px] w-[3px] rounded-[2px] bg-[#0866f5]" />
                  )}
                  <img
                    alt=""
                    src={item.active ? item.iconActive : item.icon}
                    className="size-[19px] shrink-0"
                  />
                  <span className="ml-[11px] text-[13px] leading-[18px]">
                    {item.label}
                  </span>
                  {typeof item.badge === 'number' && (
                    <span
                      className={`ml-auto inline-flex size-[23px] items-center justify-center rounded-[6px] text-[11px] font-bold leading-[15px] ${
                        item.active
                          ? 'bg-[#d9eaff] text-[#0756c9]'
                          : 'bg-[#f0f4fa] text-[#53637a]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mx-[20px] mt-[30px] h-px bg-[#e5ebf3]" />

          {/* Account Nav */}
          <div className="px-[12px] pt-[21px]">
            <p className="px-[12px] pb-[10px] text-[10px] font-bold leading-[14px] tracking-[1.6px] text-[#64748b]">
              AKUN
            </p>
            <nav className="flex flex-col gap-[6px]">
              <Link
                to="/profil"
                className={`relative flex h-[43px] items-center rounded-[8px] px-[13px] ${
                  isProfileActive
                    ? 'bg-[#ecf4ff] font-medium text-[#0756c9]'
                    : 'font-medium text-[#53637a] hover:bg-[#f5f8fd] hover:text-[#111d32]'
                }`}
              >
                <img
                  alt=""
                  src={isProfileActive ? assets.navUserActive : assets.navUser}
                  className="size-[19px] shrink-0"
                />
                <span className="ml-[11px] text-[13px] leading-[18px]">
                  Profil
                </span>
              </Link>
              <button
                type="button"
                onClick={() => openModal('logout')}
                className="flex h-[43px] w-full cursor-pointer items-center rounded-[8px] px-[13px] text-left font-medium text-[#53637a] hover:bg-[#fff0f1] hover:text-[#a52c41]"
              >
                <img
                  alt=""
                  src={assets.navOut}
                  className="size-[19px] shrink-0"
                />
                <span className="ml-[11px] text-[13px] leading-[18px]">
                  Keluar
                </span>
              </button>
            </nav>
          </div>
        </div>

        {/* Bottom Portal Status */}
        <div className="px-[20px] pb-[23px]">
          <div className="flex h-[54px] items-start gap-[7px] rounded-[9px] bg-[#f5f7fb] px-[12px] pt-[10px]">
            <span className="mt-[5px] size-[7px] shrink-0 rounded-full bg-[#22a46d]" />
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold leading-[15px] text-[#111d32]">
                Mode simulasi
              </span>
              <span className="mt-[3px] text-[10px] font-normal leading-[14px] text-[#64748b]">
                NARAMOB · Workspace
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-[72px] shrink-0 items-center justify-between border-b border-[#e5ebf3] bg-white px-[32px] lg:px-[40px]">
          <div className="flex items-center gap-[10px]">
            <span className="text-[13px] font-medium leading-[18px] text-[#64748b]">
              Ruang kerja
            </span>
            <img
              alt=""
              src={assets.breadcrumbChev}
              className="size-[15px] shrink-0"
            />
            <span className="text-[13px] font-semibold leading-[18px] text-[#111d32]">
              {currentBreadcrumb}
            </span>
          </div>

          <Link
            to="/profil"
            className="flex h-[50px] items-center gap-[11px] rounded-[8px] px-[8px] hover:bg-[#f5f8fd]"
          >
            <span className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-[#e2eeff]">
              <img
                alt=""
                src={assets.avatarUser}
                className="size-[18px]"
              />
            </span>
            <span className="flex flex-col text-left">
              <span className="text-[13px] font-semibold leading-[18px] text-[#111d32]">
                {user.name}
              </span>
              <span className="text-[11px] font-normal leading-[15px] text-[#64748b]">
                {user.role}
              </span>
            </span>
            <img
              alt=""
              src={assets.chevronDown}
              className="ml-[4px] size-[16px] shrink-0"
            />
          </Link>
        </header>

        {/* Full-Width Workspace Container */}
        <main className="flex-1 bg-[#f5f7fb] px-[28px] pt-[28px] pb-[40px] lg:px-[40px]">
          <div className="w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
