import { Facebook, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-white/95 via-green-50/95 to-emerald-50/95 backdrop-blur-md border-t border-green-100 shadow-lg mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col items-center gap-3">
        
        {/* Copyright */}
        <p className="text-gray-700 font-medium text-center">
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-semibold text-emerald-700">UrbanSports</span>. All rights reserved.
        </p>

        {/* Social links */}
        <div className="flex gap-6 mt-2">
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-pink-600 transition-colors duration-300"
          >
            <Instagram size={22} />
          </a>
          <a
            href="https://facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition-colors duration-300"
          >
            <Facebook size={22} />
          </a>
        </div>

          {/* Developer credit */}
          <p className="text-gray-600 text-center">
          Developed with <span className="text-red-500">❤</span> by{" "}
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-700 font-medium hover:text-emerald-900 transition-colors duration-300"
          >
            Chandru Murgesh
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
