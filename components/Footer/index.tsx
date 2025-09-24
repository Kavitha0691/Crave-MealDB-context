'use client';
import Image from 'next/image';
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="bg-white text-center text-gray-800 px-6 py-10">
      <div className="flex flex-col items-center">
        <h4 className="text-3xl font-serif tracking-widest mb-2 capitalize">crave</h4>
        <div className="w-full border-t border-gray-300 my-6"></div>
      </div>
      <div className="text-sm leading-relaxed space-y-2">
        <p>17, patron persväg, 12345 Stockholm</p>
        <p>Opens: Monday to Friday: 10:00 to 14:30 and 18:00 to 22:30</p>
        <p>Opens: Weekend: 12:00 to 15:30 </p>
        <p className="text-gray-500">
          Valet parking available on Friday, Saturday and Sunday evenings
        </p>
      </div>
      <div className="flex justify-center gap-6 mt-6">
        <a href="https://www.facebook.com/" aria-label="Facebook">
          <FaFacebookF className="w-5 h-5" />
        </a>
        <a href="https://www.instagram.com/" aria-label="Instagram">
          <FaInstagram className="w-5 h-5" />
        </a>
        <a href="https://www.youtube.com/" aria-label="YouTube">
          <FaYoutube className="w-5 h-5" />
        </a>
      </div>

      <div className="w-full border-t border-gray-600 my-6"></div>
      <div className="flex flex-col md:flex-row justify-center gap-6 text-sm text-gray-800">
        <p>@copy: Kavi</p>
      </div>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-4 right-6 w-10 h-10 border border-gray-600 rounded-full flex items-center justify-center hover:bg-gray-100 transition"
        aria-label="Back to top"
      >
        &uarr;
      </button>
    </footer>
  );
}

export default Footer
