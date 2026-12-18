import { Mail, Globe, Share2, MessageCircle } from 'lucide-react';
import { LotusMark } from './SacredOrnament';

const QUICK_LINKS = [
  { label: 'Home', href: '#home', route: '/' },
  { label: 'Bhagavad Gita', href: '#teachings', route: '/bhagavad-gita' },
  { label: '18 Chapters', href: '#chapters', route: '/chapters' },
  { label: 'Shloka of the Day', href: '#daily-shloka', route: '/daily-shloka' },
];

const SANCTUARY_LINKS = [
  { label: 'About Us', href: '#about', route: '/about' },
  { label: 'Divine Teachings', href: '#teachings', route: '/teachings' },
  { label: 'Contact Us', href: '#contact', route: '/contact' },
];

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#190E07] text-[#F2E9D8] border-t border-[#DFBA74]/22"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Description */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA74] rounded-sm"
            >
              <LotusMark className="w-8 h-8 text-[#DFBA74]" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold tracking-[0.14em] text-[#FAF5EB]">
                  BHAGAT GEETA
                </span>
                <span className="font-sanskrit text-[12px] tracking-[0.06em] text-[#DFBA74] mt-1">
                  श्रीमद्भगवद्गीता
                </span>
              </span>
            </a>

            <p className="font-body text-[14.5px] leading-[1.8] text-[#D7C39F]/85 mt-5 max-w-sm">
              A dedicated digital sanctuary created to help readers contemplate,
              study, and live the timeless wisdom of Lord Krishna across all 18
              chapters of Shrimad Bhagavad Gita.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {[
                { label: 'Share Website', icon: Share2, href: '#home' },
                { label: 'Community', icon: MessageCircle, href: '#contact' },
                { label: 'Email', icon: Mail, href: '#contact' },
                { label: 'Explore Online', icon: Globe, href: '#chapters' },
              ].map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(href);
                  }}
                  className="w-9 h-9 rounded-sm border border-[#DFBA74]/25 flex items-center justify-center text-[#DFBA74]/85 hover:text-[#FAF5EB] hover:border-[#DFBA74] hover:bg-[#B84A14]/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA74]"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-[19px] font-semibold text-[#DFBA74] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    data-route={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                    className="font-body text-[14px] text-[#E8DBC3]/85 hover:text-[#DFBA74] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="md:col-span-4">
            <h3 className="font-display text-[19px] font-semibold text-[#DFBA74] mb-4">
              Sanctuary
            </h3>
            <ul className="space-y-2.5">
              {SANCTUARY_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    data-route={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                    className="font-body text-[14px] text-[#E8DBC3]/85 hover:text-[#DFBA74] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-sanskrit text-[14px] text-[#DFBA74]/85 mt-6 leading-[1.7]">
              ॐ श्री कृष्णार्पणमस्तु ।
            </p>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-14 pt-6 border-t border-[#DFBA74]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] font-body text-[#D7C39F]/70">
          <p>© {new Date().getFullYear()} BHAGAT GEETA. All rights reserved.</p>
          <p>Dedicated to the eternal teachings of Shrimad Bhagavad Gita</p>
        </div>
      </div>
    </footer>
  );
}
