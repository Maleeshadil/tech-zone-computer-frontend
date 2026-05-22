import React from "react";
import { GoHome } from "react-icons/go";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";

const TermsAndCondition = () => {
  return (
    <div>
      <section className="relative overflow-hidden w-full min-h-[200px] md:min-h-[400px] bg-[#00010a] text-[#f5f5f6] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="terms.png"
            alt="Terms Background"
            className="w-full h-full object-cover lg:object-contain lg:object-right"
          />
          <div className="absolute inset-0 bg-black/60 lg:bg-black/20"></div>
        </div>

      
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-14 lg:py-0 lg:grid lg:grid-cols-2 gap-4 items-center">
          {/* LEFT CONTENT */}
          <div className="pr-2">
            <div className="w-full flex">
              <span
                className="
            inline-flex items-center gap-1
            text-[10px] md:text-[14px]
            font-inter
            bg-blue-900/40
            text-blue-400
            px-3 md:px-4
            py-1.5 md:py-2
            rounded-full
            border border-blue-500/30
            backdrop-blur-sm
          "
              >
                <GoHome size={14} className="md:w-4 md:h-4" />

                <Link
                  to="/"
                  className="hover:text-white transition-colors duration-300"
                >
                  Home
                </Link>

                <MdKeyboardArrowRight
                  size={16}
                  className="md:w-5 md:h-5 text-white/70"
                />

                <Link
                  to="/terms-and-conditions"
                  className="hover:text-white transition-colors duration-300"
                >
                  Terms and condition
                </Link>
              </span>
            </div>

            <h1 className="mt-5 text-[32px] md:text-5xl lg:text-6xl font-bold font-inter leading-tight">
              Terms and{" "}
              <span className="home-header-section-h1">Condition</span>
            </h1>

            <p className="lg:flex hidden mt-5 text-gray-300 text-sm md:text-base leading-relaxed">
              Your privacy is important to us. This policy explains how <br/> Tech
              Zone collects, uses, and protects your information.
            </p>
            <p className="lg:hidden mt-5 text-gray-300 text-sm md:text-base leading-relaxed ">
              Your privacy is important to us. This policy explains how Tech
              Zone collects, uses, and protects your information.
            </p>
          </div>

          {/* Empty right column for desktop spacing */}
          <div className="hidden lg:block"></div>
        </div>
      </section>
      <div className="bg-[#0b1220] text-[#f5f5f6] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-4xl md:text-5xl font-bold font-inter mb-8">
            Terms & <span className="home-header-section-h1">Conditions</span>
          </h1>

          <div className="space-y-8 text-gray-300 font-inter">
            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant mb-4">
                Terms and Conditions
              </h2>
              <p className="leading-relaxed">
                These terms and conditions govern the use of the Tech Zone
                Computer Solutions website and related services. By using this
                website, creating an account, or placing an order, you agree to
                these terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant  mb-4">
                Use of the website
              </h2>
              <p className="leading-relaxed">
                You agree to use this website only for lawful purposes and in a
                way that does not harm the website, its services, or other
                users. You are responsible for keeping your account information
                accurate and secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant  mb-4">
                Products and pricing
              </h2>
              <p className="leading-relaxed">
                We aim to present product details, prices, and availability as
                accurately as possible. However, mistakes can happen, and Tech
                Zone Computer Solutions reserves the right to correct product
                information, update prices, or cancel affected orders if
                necessary.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant  mb-4">
                Orders and payments
              </h2>
              <p className="leading-relaxed">
                Orders are subject to acceptance and availability.
                Payment-related processing may be handled by third-party payment
                providers. We may contact you if any order requires
                clarification, confirmation, or adjustment.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant  mb-4">
                Accounts and sign-in
              </h2>
              <p className="leading-relaxed">
                You may use standard login or approved third-party sign-in
                methods such as Google login where available. You are
                responsible for activity carried out under your account unless
                caused by our error.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant  mb-4">
                Limitation of liability
              </h2>
              <p className="leading-relaxed">
                Tech Zone Computer Solutions will take reasonable care in
                operating the website and providing services, but we are not
                responsible for losses caused by events beyond our reasonable
                control, service interruptions, or misuse by third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant   mb-4">
                Changes to these terms
              </h2>
              <p className="leading-relaxed">
                We may update these terms from time to time. Continued use of
                the website after changes means you accept the updated version.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndCondition;
