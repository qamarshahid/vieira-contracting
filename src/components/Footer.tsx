import { Link } from 'react-router-dom';
import { PhoneIcon, MapPinIcon, ClockIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="bg-black text-slate-300" role="contentinfo">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <Link 
              to="/" 
              className="flex items-center space-x-3 mb-4 group cursor-pointer hover:opacity-90 transition-opacity"
            >
              <img 
                src="/vieira-logo.png" 
                alt="Vieira Contracting Logo" 
                className="h-16 w-16 sm:h-20 sm:w-20 flex-shrink-0 object-contain"
                loading="lazy"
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
              <div className="pointer-events-none">
                <h3 className="text-white text-lg font-bold">
                  <span className="text-brand-orange">VIEIRA</span> <span className="text-white">CONTRACTING</span>
                </h3>
                <p className="text-xs text-slate-400">LLC</p>
              </div>
            </Link>
            <p className="text-sm mb-4">
              Quality concrete and construction services serving New Jersey, New York, and Pennsylvania.
            </p>
            <div className="flex items-start space-x-2 mb-3">
              <MapPinIcon className="h-5 w-5 text-brand-orange flex-shrink-0 mt-1" />
              <div className="text-sm">
                411 Whitehead Ave Suite 1<br />
                South River, NJ 08882
              </div>
            </div>
            <div className="flex items-center space-x-2 mb-3">
              <PhoneIcon className="h-5 w-5 text-brand-orange" />
              <a href="tel:+17323518198" className="text-sm hover:text-orange-400 transition-colors">
                (732) 351-8198
              </a>
            </div>
            <div className="flex items-start space-x-2">
              <ClockIcon className="h-5 w-5 text-brand-orange flex-shrink-0 mt-1" />
              <div className="text-sm">
                Mon–Fri: 7:30 AM–6:00 PM<br />
                Sat: 8:00 AM–1:00 PM<br />
                Sun: Closed
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/services/concrete-foundations" className="hover:text-brand-orange transition-colors">
                  Concrete & Foundations
                </Link>
              </li>
              <li>
                <Link to="/services/driveways-asphalt" className="hover:text-brand-orange transition-colors">
                  Driveways & Asphalt
                </Link>
              </li>
              <li>
                <Link to="/services/sidewalks-curbs" className="hover:text-brand-orange transition-colors">
                  Sidewalks & Curbs
                </Link>
              </li>
              <li>
                <Link to="/services/patios-outdoor-living" className="hover:text-brand-orange transition-colors">
                  Patios & Outdoor Living
                </Link>
              </li>
              <li>
                <Link to="/services/home-renovations-demo" className="hover:text-brand-orange transition-colors">
                  Home Renovations & Demo
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-orange transition-colors">
                  View All Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-brand-orange transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-brand-orange transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-brand-orange transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-brand-orange transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-orange transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Service Areas</h4>
            <p className="text-sm text-slate-400 mb-4">
              We proudly serve customers across three states:
            </p>
            <ul className="space-y-3 text-sm mb-4">
              <li className="flex items-start">
                <span className="text-brand-orange mr-2 font-bold">•</span>
                <div>
                  <Link to="/service-areas" className="hover:text-brand-orange transition-colors font-semibold text-white">
                    New Jersey
                  </Link>
                  <p className="text-xs text-slate-500 mt-1">
                    South River, East Brunswick, Sayreville, Old Bridge, and surrounding areas
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-brand-orange mr-2 font-bold">•</span>
                <div>
                  <Link to="/service-areas" className="hover:text-brand-orange transition-colors font-semibold text-white">
                    New York
                  </Link>
                  <p className="text-xs text-slate-500 mt-1">
                    Serving the greater New York area
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-brand-orange mr-2 font-bold">•</span>
                <div>
                  <Link to="/service-areas" className="hover:text-brand-orange transition-colors font-semibold text-white">
                    Pennsylvania
                  </Link>
                  <p className="text-xs text-slate-500 mt-1">
                    Serving Pennsylvania communities
                  </p>
                </div>
              </li>
            </ul>
            <Link to="/service-areas" className="text-brand-orange hover:text-orange-400 transition-colors text-sm font-semibold inline-flex items-center gap-1">
              View All Service Areas
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Vieira Contracting LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
