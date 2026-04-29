import img1 from "/images/slide-1.png";
import img2 from "/images/slide-2.png";
import img3 from "/images/slide-3.png";
import img4 from "/images/slide.png";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiPhone, FiMail } from "react-icons/fi";

const images = [img1, img2, img3, img4];

const Footer = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % images.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval); // Clean up on unmount
  }, []);
  return (
    <div className="w-full  bg-gradient-to-r from-[##061a27] to-[#0a2233]  relative px-10 py-16">
      {/* Image slider */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Slide ${index + 1}`}
          className={`absolute w-full h-full object-cover inset-0  transition-opacity duration-1000 ${
            index === currentImage ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* 🔹 Transparent overlay */}
      <div className="absolute inset-0 bg-[#061A27D9]/50 backdrop-blur"></div>

      <div className="grid md:grid-cols-4 gap-10">
        {/* About Us */}
        <div className=" z-10">
          <h3 className="text-[#ffffff] font-semibold mb-4 ">About Us</h3>
          <p className="text-[#e6ebee] text-sm leading-relaxed">
            Tech Zone Computer Solutions is your one-stop destination for all
            your technology needs. We provide high-quality products and
            exceptional service.
          </p>
          <p className="mt-4 text-orange-400 font-semibold">
            {" "}
            ❤️ 5000+ Happy Customers!
          </p>
        </div>

        {/*Links */}
        <div className="z-10 ">
          <h3 className="font-semibold mb-4 text-[#ffffff]">Quick Links</h3>
          <ul className="space-y-2 text-[#cbd5db] text-sm">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="z-10 ">
          <h3 className="font-semibold mb-4 text-[#ffffff]">Contact Info</h3>
          <ul className="space-y-2 text-[#e6ebee] text-sm">
            <li>📍 123 Tech Street, Digital City</li>
            <li className="flex items-center gap-2">
              <FiPhone /> +1 (555) 123-4567
            </li>
            <li className="flex items-center gap-2">
              <FiMail /> info@techzone.com
            </li>
            <li>🕒 Week : 9:00 AM - 6:00 PM Open</li>
            <li>🕒 Weekend : 9:00 AM - 2:00 PM Open</li>
          </ul>
        </div>

        {/* Newsletter & Social Media */}
        <div className="z-10 ">
          <h3 className="font-semibold mb-4 text-[#ffffff]">Stay Connected</h3>
          <p className="text-[#e6ebee] text-sm mb-4">
            Subscribe to our newsletter for the latest updates and offers.
          </p>
          <div className="flex item-center bg-white/10 rounded-full overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent px-4 py-2 outline-none text-sm w-full"
            />
            <button className="bg-orange-500 px-4 py-2">➤</button>
          </div>
          <p className="mt-4 text-sm text-[#ffffff]">Follow Us</p>
          <div className="flex gap-4 mt-3">
            <a
              href="https://www.facebook.com/techzone"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-2 rounded-full text-[#ffffff] hover:text-[#1ec6d9] transition-colors duration-300"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/techzone"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-2 rounded-full text-[#ffffff] hover:text-[#1ec6d9] transition-colors duration-300"
            >
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-2 rounded-full text-[#ffffff] hover:text-[#1ec6d9] transition-colors duration-300"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-18 p-10 border-t border-white/10 flex flex-col md:flex-row justify-between text-[#8aa0b3]">
        <p className="text-center"> 
          &copy; {new Date().getFullYear()} Tech Zone Computer Solutions. All
          rights reserved | <span className="whitespace-nowrap ">Designed by <span className="text-[#1ec6d9] text-sm">Maleesha Dilshan</span></span>
        </p>
        <div className="flex items-center justify-center lg:flex  gap-4 mt-2">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>

      {/* FLOAT BUTTONS */}
      <div className="fixed bottom-6 left-6 bg-green-500 text-white p-4 rounded-full shadow-lg z-10">
        <FaWhatsapp size={20} />
      </div>

      <div className="fixed bottom-6 right-6 bg-[#1ec6d9] text-white p-3 rounded-full">
        ↑
      </div>
    </div>
  );
};

export default Footer;
