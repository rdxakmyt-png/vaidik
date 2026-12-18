import { useEffect, useState } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';
import { LotusMark } from './SacredOrnament';

interface NavbarProps {
  onReadGita: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', route: '/' },
  { label: 'Bhagavad Gita', href: '#teachings', route: '/bhagavad-gita' },
  { label: 'Chapters', href: '#chapters', route: '/chapters' },
  { label: 'About Us', href: '#about', route: '/about' },
  { label: 'Contact Us', href: '#contact', route: '/contact' },
];

export function Navbar({ onReadGita }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#1F120A]/95 backdrop-blur-md border-b border-[#DFBA74]/20 shadow-lg shadow-[#1F120A]/15'
          : 'bg-gradient-to-b from-[#1F120A]/85 via-[#1F120A]/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#home"
          data-route="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="flex items-center gap-3 group shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA74] rounded-sm"
        >
          <LotusMark className="w-7 h-7 text-[#DFBA74] transition-transform duration-300 group-hover:scale-105 shrink-0" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-[19px] font-semibold tracking-[0.14em] text-[#FAF5EB]">
              BHAGAT GEETA
            </span>
            <span className="font-sanskrit text-[11px] tracking-[0.06em] text-[#DFBA74] mt-0.5">
              श्रीमद्भगवद्गीता
            </span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-route={link.route}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="relative py-1 font-body text-[14px] tracking-[0.02em] text-[#F2E9D8]/90 hover:text-[#DFBA74] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#DFBA74] after:scale-x-0 hover:after:scale-x-100 after:origin-center after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA74] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReadGita}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#B84A14] hover:bg-[#9E3D0F] text-[#FAF5EB] border border-[#DFBA74]/40 rounded-sm font-body text-[13px] font-medium tracking-[0.04em] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA74]"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            Read Gita
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#FAF5EB] hover:text-[#DFBA74] border border-[#DFBA74]/30 rounded-sm transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA74]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1F120A]/98 backdrop-blur-lg border-t border-[#DFBA74]/20 px-6 py-6 animate-gentle-fade">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col space-y-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-route={link.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="py-3 text-[15px] font-body text-[#F2E9D8] hover:text-[#DFBA74] border-b border-[#DFBA74]/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onReadGita();
            }}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#B84A14] hover:bg-[#9E3D0F] text-[#FAF5EB] border border-[#DFBA74]/40 rounded-sm font-body text-[14px] font-medium tracking-[0.03em] transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            Read Gita
          </button>
        </div>
      )}
    </header>
  );
}
