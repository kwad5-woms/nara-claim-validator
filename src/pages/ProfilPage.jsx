import { assets } from '../assets';
import { usePortal } from '../context/PortalContext';

export default function ProfilPage() {
  const { user, openModal } = usePortal();

  return (
    <div>
      {/* Header */}
      <p className="text-[10px] font-bold leading-[14px] tracking-[1.55px] text-[#0756c9]">
        AKUN VALIDATOR
      </p>
      <h1 className="mt-[6px] text-[31px] font-bold leading-[42px] text-[#111d32]">
        Profile
      </h1>
      <p className="mt-[3px] text-[14px] font-normal leading-[19px] text-[#53637a]">
        Lihat informasi akun dan pengaturan sesi portal.
      </p>

      {/* Validator Identity Card */}
      <section className="mt-[20px] rounded-[12px] border border-[#e4eaf2] bg-white px-[24px] pt-[24px] pb-[44px]">
        <div className="flex items-center gap-[18px]">
          <div className="flex size-[68px] shrink-0 items-center justify-center rounded-full bg-[#dfedff]">
            <img alt="" src={assets.profileUserBig} className="size-[28px]" />
          </div>
          <div>
            <h2 className="text-[23px] font-bold leading-[32px] text-[#111d32]">
              {user.name}
            </h2>
            <p className="text-[13px] font-medium leading-[18px] text-[#53637a]">
              {user.role} &nbsp;·&nbsp; {user.department}
            </p>
          </div>
        </div>

        <div className="my-[22px] h-px bg-[#e4eaf2]" />

        <div className="grid grid-cols-1 gap-x-[40px] gap-y-[36px] sm:grid-cols-2">
          <div>
            <p className="text-[12px] font-semibold leading-[17px] text-[#65758b]">
              Username
            </p>
            <p className="mt-[5px] text-[15px] font-medium leading-[21px] text-[#111d32]">
              {user.username}
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold leading-[17px] text-[#65758b]">
              Email kerja
            </p>
            <p className="mt-[5px] text-[15px] font-medium leading-[21px] text-[#111d32]">
              {user.email}
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold leading-[17px] text-[#65758b]">
              Peran
            </p>
            <p className="mt-[5px] text-[15px] font-medium leading-[21px] text-[#111d32]">
              {user.role}
            </p>
          </div>
          <div>
            <p className="text-[12px] font-semibold leading-[17px] text-[#65758b]">
              Unit
            </p>
            <p className="mt-[5px] text-[15px] font-medium leading-[21px] text-[#111d32]">
              {user.unit}
            </p>
          </div>
        </div>
      </section>

      {/* Session Security Card */}
      <section className="mt-[19px] flex min-h-[109px] flex-wrap items-center justify-between gap-[16px] rounded-[12px] border border-[#e4eaf2] bg-white px-[21px] py-[23px]">
        <div className="flex items-start gap-[16px]">
          <img
            alt=""
            src={assets.profileLock}
            className="mt-[4px] size-[22px] shrink-0"
          />
          <div>
            <h2 className="text-[15px] font-semibold leading-[21px] text-[#111d32]">
              Keamanan sesi
            </h2>
            <p className="mt-[5px] text-[12px] font-normal leading-[17px] text-[#53637a]">
              Akhiri sesi untuk kembali ke halaman login.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => openModal('logout')}
          className="h-[36px] min-w-[160px] cursor-pointer rounded-[7px] border border-[#e4eaf2] bg-white px-[14px] text-left text-[12px] font-semibold leading-[17px] text-[#0756c9] hover:bg-[#f5f8fd]"
        >
          Keluar dari portal
        </button>
      </section>
    </div>
  );
}
