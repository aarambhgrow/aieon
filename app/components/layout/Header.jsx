'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname(); // Get current active route path

  // Track window scroll position to toggle the blur effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`absolute top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'fixed bg-[#0B2B43]/80 backdrop-blur-md shadow-lg border-b border-white/10 py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image
              src="/images/white-logo.png"
              alt="Aeon Infra Solutions"
              width={165}
              height={55}
              priority
              className="w-[145px] sm:w-[165px] h-[48px] object-contain object-left"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-7 text-[13px] font-normal tracking-wide text-slate-200">
            
            {/* Home Link */}
            <Link
              href="/"
              className={`group relative py-1 transition-colors duration-300 ${
                pathname === '/' ? 'text-[#F1B030]' : 'hover:text-[#F1B030]'
              }`}
            >
              Home
              <span className={`absolute bottom-0 left-1/2 h-[1.5px] -translate-x-1/2 bg-[#F1B030] rounded-full transition-all duration-300 ${
                pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            {/* About Link */}
            <Link
              href="/about"
              className={`group relative py-1 transition-colors duration-300 ${
                pathname === '/about' ? 'text-[#F1B030]' : 'hover:text-[#F1B030]'
              }`}
            >
              About
              <span className={`absolute bottom-0 left-1/2 h-[1.5px] -translate-x-1/2 bg-[#F1B030] rounded-full transition-all duration-300 ${
                pathname === '/about' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            {/* Services Link */}
            <Link
              href="/services"
              className={`group relative py-1 transition-colors duration-300 ${
                pathname === '/services' ? 'text-[#F1B030]' : 'hover:text-[#F1B030]'
              }`}
            >
              Services
              <span className={`absolute bottom-0 left-1/2 h-[1.5px] -translate-x-1/2 bg-[#F1B030] rounded-full transition-all duration-300 ${
                pathname === '/services' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            {/* Bracnhes Link */}
            <Link
              href="/branches"
              className={`group relative py-1 transition-colors duration-300 ${
                pathname === '/branches' ? 'text-[#F1B030]' : 'hover:text-[#F1B030]'
              }`}
            >
              Branches
              <span className={`absolute bottom-0 left-1/2 h-[1.5px] -translate-x-1/2 bg-[#F1B030] rounded-full transition-all duration-300 ${
                pathname === '/branches' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            {/* Contact Link */}
            <Link
              href="/contact"
              className={`group relative py-1 transition-colors duration-300 ${
                pathname === '/contact' ? 'text-[#F1B030]' : 'hover:text-[#F1B030]'
              }`}
            >
              Contact 
              <span className={`absolute bottom-0 left-1/2 h-[1.5px] -translate-x-1/2 bg-[#F1B030] rounded-full transition-all duration-300 ${
                pathname === '/contact' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="
                bg-[#F1B030]
                hover:bg-[#DFA01F]
                text-[#0B2B43]
                px-5
                py-2.5
                rounded-md
                font-medium
                text-[13px]
                tracking-wide
                shadow-sm
                transition-all
                duration-200
                inline-flex
                items-center
                gap-2
                hover:-translate-y-0.5
              "
            >
              Get a Quote
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="
                text-white
                hover:text-[#F1B030]
                p-2
                transition-colors
              "
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="
            md:hidden
            bg-[#0B2B43]/95
            backdrop-blur-md
            border-t
            border-white/10
            px-6
            pt-3
            pb-6
            space-y-1
            shadow-lg
          "
        >
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 text-sm font-medium ${
              pathname === '/' ? 'text-[#F1B030]' : 'text-slate-200 hover:text-[#F1B030]'
            }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 text-sm font-medium ${
              pathname === '/about' ? 'text-[#F1B030]' : 'text-slate-200 hover:text-[#F1B030]'
            }`}
          >
            About
          </Link>

          <Link
            href="/services"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 text-sm font-medium ${
              pathname === '/services' ? 'text-[#F1B030]' : 'text-slate-200 hover:text-[#F1B030]'
            }`}
          >
            Services
          </Link>

          <Link
            href="/branches"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 text-sm font-medium ${
              pathname === '/branches' ? 'text-[#F1B030]' : 'text-slate-200 hover:text-[#F1B030]'
            }`}
          >
            Branches
          </Link>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2.5 text-sm font-medium ${
              pathname === '/contact' ? 'text-[#F1B030]' : 'text-slate-200 hover:text-[#F1B030]'
            }`}
          >
            Contact 
          </Link>

          {/* Mobile CTA */}
          <div className="pt-3">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="
                w-full
                bg-[#F1B030]
                hover:bg-[#DFA01F]
                text-[#0B2B43]
                py-3
                rounded-md
                font-medium
                text-sm
                tracking-wide
                shadow-sm
                flex
                items-center
                justify-center
                gap-2
                transition-all
              "
            >
              Get a Quote
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}