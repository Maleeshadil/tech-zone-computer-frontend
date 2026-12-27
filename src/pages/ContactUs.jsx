import { useState } from "react";
import { IoLocationOutline } from "react-icons/io5";
import { LuPhone } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { TbClockHour3 } from "react-icons/tb";
import { LuSend } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import { MdOutlineEdit } from "react-icons/md";
import { GoTag } from "react-icons/go";
import { IoHelpCircleOutline } from "react-icons/io5";
import { IoChevronDown } from "react-icons/io5";
import { IoHeadsetOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { useStoreSettings } from "../context/useStoreSettings.js";

const faqData = [
  {
    question: "What are your working hours?",
    answer: "We are open Monday to Saturday from 9:00 AM to 6:00 PM. We are closed on Sundays and public holidays."
  },
  {
    question: "Do you offer technical support?",
    answer: "Yes, we provide comprehensive technical support for all our products. You can reach us via phone, email, or WhatsApp during business hours."
  },
  {
    question: "How can I track my order?",
    answer: "Once your order is shipped, you will receive a tracking number via email. You can use this number to track your order on our website or the courier's website."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 7-day return policy for most products. Items must be in original condition with all accessories and packaging. Please contact us for return authorization."
  }
];

const ContactUs = () => {
  const { settings } = useStoreSettings();
  const [openFaq, setOpenFaq] = useState(null);

  const contact = settings?.contact || {};
  const contactInfo = [
    {
      icon: <IoLocationOutline size={20} aria-hidden="true" />,
      title: "Address",
      type: "text",
      details: [
        contact.streetAddress || "123 Tech Street, Digital City",
        [contact.city, contact.district, contact.postalCode]
          .filter(Boolean)
          .join(", ") || "Colombo, Sri Lanka",
      ],
    },
    {
      icon: <LuPhone size={20} aria-hidden="true" />,
      title: "Phone",
      type: "tel",
      details: [contact.hotline, contact.whatsapp].filter(Boolean),
    },
    {
      icon: <MdOutlineMailOutline size={20} aria-hidden="true" />,
      title: "Email",
      type: "mailto",
      details: [contact.supportEmail, contact.salesEmail].filter(Boolean),
    },
    {
      icon: <TbClockHour3 size={20} aria-hidden="true" />,
      title: "Working Hours",
      type: "text",
      details: [contact.workingHours || "Mon-Sat : 9:00 AM - 6:00 PM"],
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };
  return (
    <div className="bg-[#080E1F] lg:py-16 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="mt-5 text-[#f5f5f6] text-5xl font-bold font-inter leading-tight tracking-wide">
              We're Here to{" "}
              <span className="home-header-section-h1">Help you</span>
            </h1>

            <p className="mt-4 text-gray-400 text-sm md:text-base font-inter leading-relaxed max-w-[600px]">
              Have questions or need assistance? Our dedicated support team is
              here to help you with any inquiries, product information, or order
              support.
            </p>

            {/* contact info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {contactInfo.map((item) => (
                <article
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0F172E]/95 via-[#0B1224] to-[#080E1F] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6c63ff]/50 hover:shadow-[0_12px_28px_-10px_rgba(92,78,223,0.3)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#6c63ff]/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#6c63ff]/30 bg-gradient-to-br from-[#7047db]/25 to-[#4354e2]/15 text-[#b8b0ff] transition-all duration-300 group-hover:border-[#6c63ff]/60 group-hover:from-[#7047db]/40 group-hover:to-[#4354e2]/30 group-hover:text-white">
                      {item.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="mb-1.5 font-inter text-base font-semibold tracking-wide text-white">
                        {item.title}
                      </h3>
                      <div className="space-y-0.5">
                        {item.details.map((detail) =>
                          item.type === "tel" ? (
                            <a
                              key={detail}
                              href={`tel:${detail.replace(/\s+/g, "")}`}
                              className="block font-inter text-sm leading-relaxed text-gray-300 transition-colors hover:text-[#a79eff]"
                            >
                              {detail}
                            </a>
                          ) : item.type === "mailto" ? (
                            <a
                              key={detail}
                              href={`mailto:${detail}`}
                              className="block truncate font-inter text-sm leading-relaxed text-gray-300 transition-colors hover:text-[#a79eff]"
                            >
                              {detail}
                            </a>
                          ) : (
                            <p
                              key={detail}
                              className="font-inter text-sm leading-relaxed text-gray-300"
                            >
                              {detail}
                            </p>
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          {/* RIGHT SIDE PLACEHOLDER */}
          <div className="w-full h-[500px] rounded-2xl border border-[#1E2A4A] bg-[#0D1329] shadow-[0_0_40px_rgba(37,99,235,0.08)] overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d34327.03274220378!2d79.83062062852416!3d6.91313160751877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25960d359dbbf%3A0xd64947e9ab7a4c4f!2sColombo%2003%2C%20Colombo!5e1!3m2!1sen!2slk!4v1779425720656!5m2!1sen!2slk"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10 items-start">
        <div className="w-full max-w-[700px] mx-auto py-6 backdrop-blur-lg rounded-xl shadow-2xl border border-white/10">
          <div className="px-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#3a2386] text-[#c3bedd] flex-shrink-0">
                <LuSend size={20} />
              </div>
              <div>
                <h3 className="text-[#f5f5f6] text-lg font-semibold font-inter tracking-wide">
                  Send Us a message
                </h3>
                <span className="text-white/70 text-xs lg:text-sm font-inter tracking-wider">
                  Fill out the form and we'll get back to you as soon as
                  possible
                </span>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="relative">
                  <FaRegUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96]" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="w-full h-12 p-3 pl-10 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
                <div className="relative">
                  <MdOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96]" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className="w-full h-12 p-3 pl-10 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
              </div>
              <div className="relative">
                <GoTag className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737D96]" />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  className="w-full h-12 p-3 pl-10 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              <div className="relative">
                <MdOutlineEdit className="absolute left-3 top-4 text-[#737D96]" />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="4"
                  className="w-full p-3 pl-10 bg-transparent text-sm border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              <button className="w-full bg-[#273DD0] text-white p-3 rounded-lg hover:bg-[#1933dc] active:bg-[#1933dc] transition duration-300 cursor-pointer tracking-[3px] flex items-center justify-center gap-2">
                <LuSend />
                Send Message
              </button>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          {/* FAQ Section */}
          <div className="w-full max-w-[700px] mx-auto py-6 backdrop-blur-lg rounded-xl shadow-2xl border border-white/10">
            <div className="px-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#3a2386] text-[#c3bedd] flex-shrink-0">
                  <IoHelpCircleOutline size={24} />
                </div>
                <h3 className="text-[#f5f5f6] text-lg font-semibold font-inter tracking-wide">
                  Frequently Asked Questions
                </h3>
              </div>

              <div className="space-y-3">
                {faqData.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-white/10 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between p-4 text-left bg-transparent hover:bg-white/5 transition-colors"
                    >
                      <span className="text-white text-sm font-inter">
                        {faq.question}
                      </span>
                      <IoChevronDown
                        className={`text-white transition-transform duration-300 flex-shrink-0 ml-2 ${
                          openFaq === index ? "rotate-180" : ""
                        }`}
                        size={20}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        openFaq === index ? "max-h-40" : "max-h-0"
                      }`}
                    >
                      <p className="px-4 pb-4 text-gray-400 text-sm font-inter leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Need Immediate Support */}
          <div className="w-full max-w-[700px] mx-auto py-6 backdrop-blur-lg rounded-xl shadow-2xl border border-white/10 mt-6 mb-6 lg:mb-0 lg:mt-0">
            <div className="px-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#3a2386] text-[#c3bedd] flex-shrink-0">
                  <IoHeadsetOutline size={24} />
                </div>
                <div>
                  <h3 className="text-[#f5f5f6] text-lg font-semibold font-inter tracking-wide">
                    Need Immediate Support?
                  </h3>
                  <p className="text-white/70 text-xs lg:text-sm font-inter">
                    Our support team is always ready to help you.
                  </p>
                </div>
              </div>
              <button className="w-full bg-[#0A1220] hover:bg-[#20BA5A] active:bg-[#20BA5A] text-white p-3 rounded-lg transition duration-300 cursor-pointer flex items-center justify-center gap-2 border border-white/10 group active:scale-95">
                <FaWhatsapp
                  size={20}
                  className="text-[#17B738] group-hover:text-white transition duration-300"
                />
                <a
                  className="font-inter font-medium"
                  href="https://wa.me/94742133196"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
