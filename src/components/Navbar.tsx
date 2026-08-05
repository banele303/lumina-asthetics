import React, { useState, useEffect } from 'react';
import { Link, useRouter, useLocation } from '@tanstack/react-router';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    
    // If not on homepage, navigate to home and then scroll
    if (location.pathname !== '/') {
      router.navigate({ to: '/' }).then(() => {
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 py-4 ${
        isScrolled ? 'nav-scrolled bg-[#F9F7F2]/95 backdrop-blur-md shadow-sm border-b border-[#588157]/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <Logo />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex space-x-10 text-xs font-semibold uppercase tracking-widest items-center">
          <button
            onClick={() => handleNavClick('services')}
            className="text-[#344E41] hover:text-[#588157] transition cursor-pointer"
          >
            Services
          </button>
          <button
            onClick={() => handleNavClick('process')}
            className="text-[#344E41] hover:text-[#588157] transition cursor-pointer"
          >
            Process
          </button>
          <Link
            to="/shop"
            className="text-[#344E41] hover:text-[#588157] transition"
            activeProps={{ className: 'text-[#588157]' }}
          >
            Shop
          </Link>
          <button
            onClick={() => handleNavClick('team')}
            className="text-[#344E41] hover:text-[#588157] transition cursor-pointer"
          >
            Team
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="text-[#344E41] hover:text-[#588157] transition cursor-pointer"
          >
            Contact
          </button>
        </div>

        {/* Right Nav Icons */}
        <div className="flex items-center gap-4">
          {/* Cart Icon */}
          <div
            onClick={onCartOpen}
            className="flex items-center gap-2 text-sm cursor-pointer text-[#344E41] hover:text-[#588157] transition relative p-2"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="bg-[#344E41] text-[#F9F7F2] rounded-full w-5 h-5 flex items-center justify-center text-[10px] absolute -top-1.5 -right-1.5 border border-[#F9F7F2]">
              {cartCount}
            </span>
          </div>

          {/* Book Now Button */}
          <Link
            to="/book"
            search={{ service: undefined }}
            className="hidden md:block btn-primary px-6 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-full"
          >
            Book Now
          </Link>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#344E41] hover:text-[#588157] transition"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#F9F7F2] border-b border-[#588157]/20 shadow-xl px-6 py-8 space-y-6 flex flex-col font-sans text-sm uppercase tracking-widest font-semibold text-center transition-all duration-300">
          <button
            onClick={() => handleNavClick('services')}
            className="text-[#344E41] hover:text-[#588157] transition"
          >
            Services
          </button>
          <button
            onClick={() => handleNavClick('process')}
            className="text-[#344E41] hover:text-[#588157] transition"
          >
            Process
          </button>
          <Link
            to="/shop"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-[#344E41] hover:text-[#588157] transition"
            activeProps={{ className: 'text-[#588157]' }}
          >
            Shop
          </Link>
          <button
            onClick={() => handleNavClick('team')}
            className="text-[#344E41] hover:text-[#588157] transition"
          >
            Team
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="text-[#344E41] hover:text-[#588157] transition"
          >
            Contact
          </button>
          <Link
            to="/book"
            search={{ service: undefined }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="btn-primary py-3 rounded-full text-center text-xs"
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
};
