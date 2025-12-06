import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon, PhoneIcon, ChevronDownIcon } from './Icons';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [location]);

  const services = [
    { name: 'Concrete & Foundations', path: '/services/concrete-foundations' },
    { name: 'Driveways & Asphalt', path: '/services/driveways-asphalt' },
    { name: 'Sidewalks & Curbs', path: '/services/sidewalks-curbs' },
    { name: 'Patios & Outdoor Living', path: '/services/patios-outdoor-living' },
    { name: 'Home Renovations & Demo', path: '/services/home-renovations-demo' },
    { name: 'Excavation & Land Development', path: '/services/excavation-land-development' },
    { name: 'Block & Brick Masonry', path: '/services/block-brick-masonry' },
    { name: 'Property Maintenance', path: '/services/property-maintenance' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black shadow-lg py-2' : 'bg-black py-3'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-8">
          <Link 
            to="/" 
            className="flex items-center space-x-3 flex-shrink-0 group cursor-pointer hover:opacity-90 transition-opacity"
          >
            <img 
              src="/vieira-logo.png" 
              alt="Vieira Contracting Logo" 
              className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 flex-shrink-0 object-contain"
              loading="eager"
              decoding="async"
              style={{ display: 'none' }}
              onLoad={(e) => {
                (e.target as HTMLImageElement).style.display = 'block';
              }}
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                const alternatives = ['/logo.png', '/logo.jpg', '/vieira-logo.jpg'];
                let currentIndex = parseInt(img.dataset.tryIndex || '0');
                if (currentIndex < alternatives.length) {
                  img.dataset.tryIndex = (currentIndex + 1).toString();
                  img.src = alternatives[currentIndex];
                } else {
                  img.style.display = 'none';
                }
              }}
              data-try-index="0"
            />
            <div className="text-lg sm:text-xl md:text-2xl font-bold text-white whitespace-nowrap pointer-events-none">
              <span className="text-brand-orange">VIEIRA</span> <span className="text-white">CONTRACTING</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-6" aria-label="Main navigation">
            <Link to="/about" className="text-white hover:text-brand-orange transition-colors font-medium text-sm">
              About
            </Link>
            <div className="relative group">
              <button className="flex items-center text-white hover:text-brand-orange transition-colors font-medium text-sm">
                Services <ChevronDownIcon className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-slate-200">
                <div className="py-2">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-2 text-slate-700 hover:bg-orange-50 hover:text-brand-orange transition-colors text-sm"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link to="/projects" className="text-white hover:text-brand-orange transition-colors font-medium text-sm">
              Projects
            </Link>
            <Link to="/service-areas" className="text-white hover:text-brand-orange transition-colors font-medium text-sm whitespace-nowrap">
              Service Areas
            </Link>
            <Link to="/reviews" className="text-white hover:text-brand-orange transition-colors font-medium text-sm">
              Reviews
            </Link>
            <Link to="/faq" className="text-white hover:text-brand-orange transition-colors font-medium text-sm">
              FAQ
            </Link>
            <Link to="/contact" className="text-white hover:text-brand-orange transition-colors font-medium text-sm">
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex items-center space-x-3 md:space-x-4 flex-shrink-0">
            <a
                  href="tel:+17323518198"
                  className="flex items-center text-white hover:text-brand-orange transition-colors font-semibold text-xs md:text-sm whitespace-nowrap"
                  aria-label="Call Vieira Contracting at (732) 351-8198"
                >
                  <PhoneIcon className="h-4 w-4 mr-1 md:mr-2" />
                  <span className="hidden sm:inline">(732) 351-8198</span>
                  <span className="sm:hidden">(732) 351-8198</span>
                </a>
                <Link
                  to="/contact"
                  className="bg-brand-orange text-white px-4 md:px-5 py-2 md:py-2.5 rounded-lg hover:bg-orange-700 transition-all font-semibold shadow-md hover:shadow-lg text-xs md:text-sm whitespace-nowrap"
                >
                  Free Estimate
                </Link>
          </div>

          <button
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-white/20" role="navigation" aria-label="Mobile navigation">
            <nav className="flex flex-col space-y-4 mt-4">
              <Link to="/about" className="text-white hover:text-brand-orange transition-colors font-medium">
                About
              </Link>
              <div>
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="flex items-center text-white hover:text-brand-orange transition-colors font-medium w-full"
                >
                  Services <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isServicesOpen && (
                  <div className="ml-4 mt-2 space-y-2">
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="block text-slate-300 hover:text-brand-orange transition-colors text-sm"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link to="/projects" className="text-white hover:text-brand-orange transition-colors font-medium">
                Projects
              </Link>
              <Link to="/service-areas" className="text-white hover:text-brand-orange transition-colors font-medium">
                Service Areas
              </Link>
              <Link to="/reviews" className="text-white hover:text-brand-orange transition-colors font-medium">
                Reviews
              </Link>
              <Link to="/faq" className="text-white hover:text-brand-orange transition-colors font-medium">
                FAQ
              </Link>
              <Link to="/contact" className="text-white hover:text-brand-orange transition-colors font-medium">
                Contact
              </Link>
              <a
                href="tel:+17323518198"
                className="flex items-center text-white hover:text-brand-orange transition-colors font-medium pt-2 border-t border-white/20"
              >
                <PhoneIcon className="h-4 w-4 mr-2" />
                (732) 351-8198
              </a>
              <Link
                to="/contact"
                className="bg-brand-orange text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-semibold text-center shadow-md"
              >
                Get Free Estimate
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
