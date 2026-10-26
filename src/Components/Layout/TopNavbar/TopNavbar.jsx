import marqueeModule from "react-fast-marquee";

const Marquee = marqueeModule.default;

const TopNavbar = () => {
  return (
    <Marquee pauseOnHover={true}>
      <div className="bg-linear-to-r from-[#D12988] to-[#A031D6] sticky-0 h-10 w-full text-center p-2 text-lg font-semibold text-white">
        <span className="mx-6">
          🎉 MEGA SALE: Flat 60% OFF on All Products!
        </span>

        <span className="mx-6">🚗 FREE Shipping on Orders Above ₹999</span>

        <span className="mx-6">
          🎁 Extra 10% OFF on First Purchase - Use Code: FIRST10
        </span>

        <span className="mx-6">⭐ Buy 2 Get 1 FREE on Selected Items</span>
      </div>
    </Marquee>
  );
};

export default TopNavbar;
