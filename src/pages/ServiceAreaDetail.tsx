import { useParams, Link } from 'react-router-dom';
import { MapPinIcon } from '../components/Icons';
import Button from '../components/Button';

export default function ServiceAreaDetail() {
  const { city } = useParams();
  const cityName = city?.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ').replace(' Nj', ', NJ') || 'South River, NJ';

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <nav className="text-sm mb-4 text-slate-400">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/service-areas" className="hover:text-white">Service Areas</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{cityName}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Concrete and Construction Services in {cityName}
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Vieira Contracting provides professional concrete, paving, and construction services to homeowners and businesses in {cityName} and the surrounding Middlesex County area.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-8">
              <MapPinIcon className="h-8 w-8 text-brand-orange mr-3" />
              <div>
                <h2 className="text-3xl font-bold text-slate-800">Serving {cityName}</h2>
                <p className="text-slate-600">Professional construction services in your community</p>
              </div>
            </div>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              As a local contractor based in South River, we understand the unique needs of {cityName} properties. Whether you need a new driveway, foundation repair, sidewalk replacement, or a complete backyard patio, our experienced crew delivers quality results that last.
            </p>

            <h3 className="text-2xl font-bold text-slate-800 mb-6">Services We Provide in {cityName}</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              <Link to="/services/concrete-foundations" className="bg-slate-50 p-4 rounded-lg hover:bg-orange-50 transition-colors">
                <h4 className="font-bold text-slate-800 mb-1">Concrete & Foundations</h4>
                <p className="text-sm text-slate-600">Foundation work, concrete slabs, and structural repairs</p>
              </Link>

              <Link to="/services/driveways-asphalt" className="bg-slate-50 p-4 rounded-lg hover:bg-orange-50 transition-colors">
                <h4 className="font-bold text-slate-800 mb-1">Driveways & Asphalt</h4>
                <p className="text-sm text-slate-600">New driveways, resurfacing, and paving services</p>
              </Link>

              <Link to="/services/sidewalks-curbs" className="bg-slate-50 p-4 rounded-lg hover:bg-orange-50 transition-colors">
                <h4 className="font-bold text-slate-800 mb-1">Sidewalks & Curbs</h4>
                <p className="text-sm text-slate-600">Safe, code-compliant sidewalk and curb work</p>
              </Link>

              <Link to="/services/patios-outdoor-living" className="bg-slate-50 p-4 rounded-lg hover:bg-orange-50 transition-colors">
                <h4 className="font-bold text-slate-800 mb-1">Patios & Outdoor Living</h4>
                <p className="text-sm text-slate-600">Custom patios, outdoor steps, and retaining walls</p>
              </Link>

              <Link to="/services/home-renovations-demo" className="bg-slate-50 p-4 rounded-lg hover:bg-orange-50 transition-colors">
                <h4 className="font-bold text-slate-800 mb-1">Home Renovations & Demo</h4>
                <p className="text-sm text-slate-600">Renovation work, demolition, and site cleanup</p>
              </Link>

              <Link to="/services/property-maintenance" className="bg-slate-50 p-4 rounded-lg hover:bg-orange-50 transition-colors">
                <h4 className="font-bold text-slate-800 mb-1">Property Maintenance</h4>
                <p className="text-sm text-slate-600">Ongoing maintenance and seasonal repairs</p>
              </Link>
            </div>

            <div className="bg-orange-50 border-l-4 border-brand-orange p-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-slate-800 mb-3">Why {cityName} Residents Choose Us</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Local contractor familiar with Middlesex County requirements</li>
                <li>• Licensed, insured, and experienced crew</li>
                <li>• Clear written estimates with no hidden fees</li>
                <li>• Quality workmanship and clean jobsites</li>
                <li>• On time and on schedule</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-brand-orange to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your {cityName} Project?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Request a free estimate for your concrete, paving, or construction project in {cityName}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/contact" className="text-lg bg-white text-brand-orange hover:bg-orange-50 shadow-lg hover:shadow-xl">
              Request Free Estimate
            </Button>
            <Button href="tel:+17323518198" className="text-lg border-2 border-white text-white hover:bg-white hover:text-brand-orange shadow-lg hover:shadow-xl">
              Call (732) 351-8198
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
