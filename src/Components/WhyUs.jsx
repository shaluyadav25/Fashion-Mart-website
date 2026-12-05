import { Headphones, PackageCheck, RotateCcw, ShieldCheck } from "lucide-react";

const WhyUs = () => {
  const benefits = [
    { title: "Shipping that fits", copy: "Free delivery on orders over ₹999.", Icon: PackageCheck },
    { title: "Easy returns", copy: "A 7-day return window on your order.", Icon: RotateCcw },
    { title: "Secure checkout", copy: "Your payment details stay protected.", Icon: ShieldCheck },
    { title: "Here to help", copy: "Get in touch whenever you need a hand.", Icon: Headphones },
  ];

  return (
    <section className="mx-auto my-16 max-w-7xl px-4 sm:px-6 lg:my-24 lg:px-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-[#28202b] sm:text-4xl">Shopping, made simple</h2>
        <p className="mt-2 text-gray-600">The details that make a good order feel even better.</p>
      </div>
      <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {benefits.map(({ title, copy, Icon }) => (
          <li key={title} className="flex items-start gap-4">
            <Icon size={38} className="shrink-0 rounded-full bg-[#f8e6f1] p-2 text-[#c52a87]" aria-hidden="true" />
            <div>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-1 leading-6 text-gray-700">{copy}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default WhyUs;
