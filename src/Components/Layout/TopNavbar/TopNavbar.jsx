import { Gift, Truck } from "lucide-react";

const TopNavbar = () => {
  return (
    <div className="bg-linear-to-r from-[#D12988] to-[#A031D6] text-white">
      <div className="mx-auto flex min-h-10 max-w-7xl flex-wrap items-center justify-center gap-x-7 gap-y-1 px-4 py-2 text-center text-sm font-semibold">
        <span className="flex items-center gap-2"><Gift size={15} /> Mega sale: up to 60% off</span>
        <span className="hidden text-white/60 sm:inline" aria-hidden="true">|</span>
        <span className="flex items-center gap-2"><Truck size={15} /> Free shipping over ₹999</span>
        <span className="hidden text-white/60 lg:inline" aria-hidden="true">|</span>
        <span className="hidden lg:inline">Buy 2, get 1 free on selected styles</span>
      </div>
    </div>
  );
};

export default TopNavbar;
