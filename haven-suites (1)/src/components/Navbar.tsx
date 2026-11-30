import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookStay: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Apartments', href: '#apartments' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onBookStay }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'border-b border-[#E8DCCB] bg-[#F7F3ED]/95 text-[#292724] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#292724]/65 to-transparent text-[#FFFFFF]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:h-[72px] lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark & Monogram */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#34483B]"
          aria-label="Haven Suites Home"
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="h-7 w-7 shrink-0"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="28"
              height="28"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M9 22V10M23 22V10M9 16H23"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="square"
            />
          </svg>
          <span className="font-serif text-xl font-medium tracking-tight whitespace-nowrap">
            Haven Suites
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative shrink-0 whitespace-nowrap text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#34483B] ${
                isScrolled
                  ? 'text-[#292724]/85 hover:text-[#34483B]'
                  : 'text-[#FFFFFF]/90 hover:text-[#FFFFFF]'
              }`}
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                  isScrolled ? 'bg-[#34483B]' : 'bg-[#FFFFFF]'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookStay();
            }}
            className={`hidden min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap px-5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B] sm:inline-flex ${
              isScrolled
                ? 'bg-[#34483B] text-[#FFFFFF] hover:bg-[#29392F]'
                : 'bg-[#F7F3ED] text-[#292724] hover:bg-[#E8DCCB]'
            }`}
          >
            Book Your Stay
          </button>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34483B] lg:hidden ${
              isScrolled || mobileMenuOpen
                ? 'text-[#292724] hover:bg-[#E8DCCB]/50'
                : 'text-[#FFFFFF] hover:bg-[#FFFFFF]/10'
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`overflow-hidden border-t border-[#E8DCCB] bg-[#F7F3ED] text-[#292724] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          mobileMenuOpen ? 'max-h-[480px] opacity-100' : 'pointer-events-none max-h-0 border-t-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1280px] flex-col px-4 py-4 sm:px-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="flex min-h-[44px] items-center border-b border-[#E8DCCB]/70 text-base font-medium text-[#292724] transition-colors hover:text-[#34483B]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookStay();
            }}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-[#34483B] px-5 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#29392F]"
          >
            Book Your Stay
          </button>
        </nav>
      </div>
    </header>
  );
}
