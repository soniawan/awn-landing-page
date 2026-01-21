import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-22">
          {/* Nav Logo */}
          <div className="font-medium text-lg sm:text-xl md:text-2xl">Awn</div>

          {/* Nav Link */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a
              href="#features"
              className="text-gray-300 hover:text-white text-sm md:text-base"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-gray-300 hover:text-white text-sm md:text-base"
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              className="text-gray-300 hover:text-white text-sm md:text-base"
            >
              Testimonials
            </a>
          </div>

          <button
            className="md:hidden p-2 text-gray-300 hover:text-white cursor-pointer"
            onClick={() => {
              setMobileMenuIsOpen((prev) => !prev);
            }}
          >
            {mobileMenuIsOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuIsOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top">
          <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
            <a
              href="#features"
              className="block text-gray-300 hover:text-white text-sm md:text-base"
              onClick={() => {
                setMobileMenuIsOpen(false);
              }}
            >
              Features
            </a>
            <a
              href="#pricing"
              className="block text-gray-300 hover:text-white text-sm md:text-base"
              onClick={() => {
                setMobileMenuIsOpen(false);
              }}
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              className="block text-gray-300 hover:text-white text-sm md:text-base"
              onClick={() => {
                setMobileMenuIsOpen(false);
              }}
            >
              Testimonials
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
