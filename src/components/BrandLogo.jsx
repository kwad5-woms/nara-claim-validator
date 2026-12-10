import { assets } from '../assets';

export default function BrandLogo() {
  return (
    <div className="flex items-center gap-[11px] select-none">
      <div className="flex size-[42px] shrink-0 items-center justify-center overflow-hidden rounded-[9px] border border-[#e5ebf3] bg-white p-[2px]">
        <img
          alt="NARAMOB"
          src={assets.brandLogo}
          className="size-full object-contain"
        />
      </div>
      <div className="flex flex-col">
        <span className="text-[20px] font-bold leading-[24px] tracking-[0.02em] text-[#111d32]">
          NARAMOB
        </span>
        <span className="mt-[1px] text-[9px] font-bold leading-[13px] tracking-[1.15px] text-[#64748b] uppercase">
          VALIDATOR PORTAL
        </span>
      </div>
    </div>
  );
}
