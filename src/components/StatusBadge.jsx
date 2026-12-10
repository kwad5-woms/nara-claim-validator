import { STATUS_TONE } from '../data/mockData';

export default function StatusBadge({ status, size = 'md' }) {
  const color = STATUS_TONE[status] || '#53637a';

  if (size === 'lg') {
    return (
      <span
        className="inline-flex h-[26px] min-w-[147px] items-center whitespace-nowrap rounded-[6px] bg-[#eaf0f9] px-[10px] text-[11px] font-bold leading-[15px] tracking-[0.02em]"
        style={{ color }}
      >
        {status}
      </span>
    );
  }

  return (
    <span
      className="inline-flex h-[24px] min-w-[119px] items-center whitespace-nowrap rounded-[5px] bg-[#f1f5fa] px-[9px] text-[10px] font-bold leading-[14px]"
      style={{ color }}
    >
      {status}
    </span>
  );
}
