import { assets } from '../assets';

export default function BrandLogo() {
  return (
    <div className="flex flex-col items-start select-none">
      <div className="flex h-[38px] w-[160px] items-center overflow-hidden">
        <img
          alt="NARAMOB"
          src={assets.logoSamping}
          className="-ml-[11px] w-[180px] max-w-none object-contain"
        />
      </div>
      <span className="-mt-[4px] ml-[53px] text-[9px] font-bold leading-[12px] tracking-[0.75px] text-[#64748b] uppercase">
        VALIDATOR PORTAL
      </span>
    </div>
  );
}
