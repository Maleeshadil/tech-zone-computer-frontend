import { Link } from "react-router-dom";
import {
  FiShoppingCart,
  FiArrowRight,
  FiTruck,
  FiShield,
  FiCreditCard,
} from "react-icons/fi";

const EmptyCart = () => {
  return (
    <section className="flex items-center justify-center py-2">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0E172E]/95 via-[#091224] to-[#070E1C] p-6 text-center shadow-[0_24px_60px_-15px_rgba(37,99,235,0.2),inset_0_1px_0_0_rgba(255,255,255,0.06)] md:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(108,99,255,0.18),transparent_65%)]"
        />

        <div className="relative">
          {/* Icon */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-[#6c63ff]/35 bg-gradient-to-br from-[#7047db]/25 via-[#4354e2]/20 to-[#0d1836] text-[#c7c0ff] shadow-[0_0_35px_rgba(112,71,219,0.3)]">
            <FiShoppingCart size={34} aria-hidden="true" />
          </div>

          {/* Title */}
          <h2 className="mt-4 font-inter text-2xl font-bold tracking-wide text-white md:text-3xl">
            Your Cart is Empty
          </h2>

          {/* Description */}
          <p className="mx-auto mt-2.5 max-w-xl font-inter text-sm leading-relaxed text-slate-300/80 md:text-base">
            Looks like you haven&apos;t added anything to your cart yet. Browse
            our latest computer components, gaming accessories, laptops, and
            peripherals to find your next upgrade.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/products"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#5b38d8] via-[#4a46e4] to-[#2563eb] px-7 py-3 font-inter text-sm font-semibold text-white shadow-[0_10px_25px_-8px_rgba(91,56,216,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
            >
              Continue Shopping
              <FiArrowRight
                className="transition-transform duration-300 group-hover:translate-x-1"
                size={17}
              />
            </Link>

            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-7 py-3 font-inter text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-[#6c63ff]/50 hover:bg-white/[0.07] hover:text-white"
            >
              Back to Home
            </Link>
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-white/10" />

          {/* Features */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
            <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-left transition-all duration-300 hover:border-[#6c63ff]/40 hover:bg-white/[0.04]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/15 text-purple-300">
                <FiTruck size={18} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-inter text-sm font-semibold text-white">
                  Fast Delivery
                </h3>
                <p className="mt-1 font-inter text-xs leading-relaxed text-slate-400">
                  Island-wide delivery with secure packaging and tracking.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-left transition-all duration-300 hover:border-[#6c63ff]/40 hover:bg-white/[0.04]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/15 text-emerald-300">
                <FiShield size={18} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-inter text-sm font-semibold text-white">
                  Genuine Warranty
                </h3>
                <p className="mt-1 font-inter text-xs leading-relaxed text-slate-400">
                  100% genuine products backed by official manufacturer warranty.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-left transition-all duration-300 hover:border-[#6c63ff]/40 hover:bg-white/[0.04]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/15 text-blue-300">
                <FiCreditCard size={18} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-inter text-sm font-semibold text-white">
                  Secure Payments
                </h3>
                <p className="mt-1 font-inter text-xs leading-relaxed text-slate-400">
                  Multiple payment options with encrypted checkout security.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <p className="mt-5 font-inter text-xs text-slate-400 sm:text-sm">
            Need help choosing the right PC components?
            <Link
              to="/contact-us"
              className="ml-1.5 font-medium text-[#a79eff] transition-colors hover:text-white hover:underline"
            >
              Our experts are here to help.
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default EmptyCart;
