import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets';
import BrandLogo from '../components/BrandLogo';
import { usePortal } from '../context/PortalContext';
import { DEMO_USER } from '../data/mockData';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, rememberMe, setRememberMe, openModal } = usePortal();
  const [username, setUsername] = useState(DEMO_USER.username);
  const [password, setPassword] = useState(DEMO_USER.password);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    login();
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-between bg-[#f5f6f8] px-[24px] py-[40px] sm:py-[52px]">
      {/* Centered White Login Form Section */}
      <div className="my-auto w-full max-w-[460px] rounded-[14px] border border-[#dfe1e5] bg-white p-[28px] shadow-[0_1px_3px_rgba(16,24,40,0.04)] sm:p-[36px]">
        <BrandLogo />
        <h1 className="mt-[20px] text-[36px] font-bold leading-[48px] text-[#111d32] sm:text-[41px] sm:leading-[56px]">
          Selamat datang
        </h1>
        <p className="mt-[4px] text-[15px] leading-[21px] text-[#53637a]">
          Masuk untuk meninjau dan memvalidasi pengajuan klaim kendaraan.
        </p>

        <form onSubmit={handleSubmit} className="mt-[33px]">
          {/* Username */}
          <div>
            <label
              htmlFor="login-username"
              className="block text-[13px] font-semibold leading-[18px] text-[#111d32]"
            >
              Username
            </label>
            <input
              id="login-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-[7px] h-[48px] w-full rounded-[8px] border border-[#d5deeb] bg-white px-[14px] text-[14px] font-medium leading-[20px] text-[#111d32] outline-none focus:border-[#0866f5] focus:ring-2 focus:ring-[#0866f5]/15"
            />
          </div>

          {/* Password */}
          <div className="mt-[15px]">
            <label
              htmlFor="login-password"
              className="block text-[13px] font-semibold leading-[18px] text-[#111d32]"
            >
              Password
            </label>
            <div className="relative mt-[7px]">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-[48px] w-full rounded-[8px] border border-[#d5deeb] bg-white pl-[14px] pr-[48px] text-[14px] font-medium leading-[21px] text-[#111d32] outline-none focus:border-[#0866f5] focus:ring-2 focus:ring-[#0866f5]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? 'Sembunyikan password' : 'Tampilkan password'
                }
                className="absolute right-[5px] top-[4px] flex h-[40px] w-[43px] cursor-pointer items-center justify-center rounded-[6px] hover:bg-[#f1f5fa]"
              >
                {showPassword ? (
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#53637a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <img alt="" src={assets.eyeIcon} className="size-[19px]" />
                )}
              </button>
            </div>
          </div>

          {/* Remember me & Forgot password */}
          <div className="mt-[15px] flex items-center justify-between">
            <button
              type="button"
              onClick={() => setRememberMe((prev) => !prev)}
              className="flex h-[28px] cursor-pointer items-center gap-[9px] rounded-[4px]"
            >
              <span
                className={`flex size-[17px] items-center justify-center rounded-[4px] border ${
                  rememberMe
                    ? 'border-[#0866f5] bg-[#0866f5]'
                    : 'border-[#9db1cf] bg-white'
                }`}
              >
                {rememberMe && (
                  <img
                    alt=""
                    src={assets.checkboxCheck}
                    className="size-[13px]"
                  />
                )}
              </span>
              <span className="text-[13px] font-medium leading-[18px] text-[#111d32]">
                Ingat Saya
              </span>
            </button>

            <button
              type="button"
              onClick={() => openModal('forgot')}
              className="cursor-pointer rounded-[4px] px-[5px] py-[4px] text-[13px] font-semibold leading-[18px] text-[#0756c9] hover:underline"
            >
              Lupa Password?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="relative mt-[24px] flex h-[50px] w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#0866f5] text-[15px] font-semibold leading-[21px] text-white hover:bg-[#0756c9]"
          >
            <span>Masuk</span>
            <img
              alt=""
              src={assets.arrowRightWhite}
              className="absolute right-[27px] size-[20px]"
            />
          </button>

          {/* Internal Access Note */}
          <div className="mt-[22px] flex items-center gap-[8px] text-[#53637a]">
            <svg
              className="size-[16px] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              <circle cx="12" cy="16" r="1" fill="currentColor" />
            </svg>
            <span className="text-[12.5px] font-normal leading-[18px]">
              Akses khusus pengguna internal.
            </span>
          </div>
        </form>
      </div>

      {/* Footer Centered */}
      <div className="w-full max-w-[460px] text-center sm:text-left">
        <p className="text-[12px] font-normal leading-[17px] text-[#64748b]">
          © 2026 NARAMOB &nbsp;·&nbsp; Portal internal validasi klaim
        </p>
      </div>
    </div>
  );
}
