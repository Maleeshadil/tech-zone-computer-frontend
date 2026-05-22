import React from "react";
import { GoHome } from "react-icons/go";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <div>
      <section className="relative overflow-hidden w-full min-h-[200px] md:min-h-[400px] bg-[#00010a] text-[#f5f5f6] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="privacy.png"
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
                  to="/privacy-policy"
                  className="hover:text-white transition-colors duration-300"
                >
                  Privacy Policy
                </Link>
              </span>
            </div>

            <h1 className="mt-5 text-[32px] md:text-5xl lg:text-6xl font-bold font-inter leading-tight">
              Privacy <span className="home-header-section-h1">Policy</span>
            </h1>

            <p className="lg:block hidden mt-4 text-gray-400 text-sm font-inter md:text-base leading-relaxed">
              Your privacy is important to us . This policy explains how
              <br />
              Tech Zone collects, uses, and protects your information.
            </p>

            <p className="lg:hidden mt-4 text-gray-400 text-sm font-inter md:text-base leading-relaxed">
              Your privacy is important to us . This policy explains how Tech
              Zone collects, uses, and protects your information.
            </p>
          </div>

          {/* Empty right column for desktop spacing */}
          <div className="hidden lg:block"></div>
        </div>
      </section>
      <div className="bg-[#0b1220] text-[#f5f5f6] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 lg:py-12  pb-10">
          <h1 className="text-4xl md:text-5xl font-bold font-inter mb-8">
            Privacy <span className="home-header-section-h1">Policy</span>
          </h1>

          <div className="space-y-8 text-gray-300 font-inter">
            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant mb-4">
                Privacy Policy for Tech Zone Computer Solutions
              </h2>
              <p className="leading-relaxed">
                This privacy policy explains how Tech Zone Computer Solutions
                collects, uses, and protects customer information when you
                browse our website, create an account, place an order, or use
                sign-in options such as Google login.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant mb-4">
                Information we collect
              </h2>
              <p className="leading-relaxed">
                We may collect your name, email address, phone number, delivery
                details, account details, and order information. If you choose
                Google login, we may also receive basic profile information from
                Google such as your name, email, and profile image.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant mb-4">
                How we use your information
              </h2>
              <p className="leading-relaxed">
                We use your information to create and manage your account,
                process orders, provide customer support, improve the website
                experience, and communicate order-related updates. We do not use
                your personal information for unrelated purposes without a
                lawful reason.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant mb-4">
                Payments and third parties
              </h2>
              <p className="leading-relaxed">
                Some services on this website may rely on trusted third parties
                such as payment providers, hosting providers, analytics tools,
                and Google sign-in. Those services may process limited data as
                needed to complete their part of the service securely.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant mb-4">
                Data protection
              </h2>
              <p className="leading-relaxed">
                We take reasonable technical and organizational steps to protect
                your information. However, no online system can guarantee
                absolute security, so we encourage users to use strong passwords
                and keep their devices secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant mb-4">
                Your choices
              </h2>
              <p className="leading-relaxed">
                You may contact us if you want to update your account
                information or ask about the personal data associated with your
                account. If you no longer wish to use the service, you may stop
                using the website at any time.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white font-cormorant mb-4">
                Contact
              </h2>
              <p className="leading-relaxed">
                If you have any privacy-related questions, please contact Tech
                Zone Computer Solutions through the business contact details
                provided on the website or social pages.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
