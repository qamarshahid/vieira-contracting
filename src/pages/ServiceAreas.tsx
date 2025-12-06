import { Link } from 'react-router-dom';
import { MapPinIcon } from '../components/Icons';
import Button from '../components/Button';

export default function ServiceAreas() {
  const areas = [
    { name: 'South River', slug: 'south-river-nj' },
    { name: 'East Brunswick', slug: 'east-brunswick-nj' },
    { name: 'Sayreville', slug: 'sayreville-nj' },
    { name: 'Old Bridge', slug: 'old-bridge-nj' },
    { name: 'Spotswood', slug: 'spotswood-nj' },
    { name: 'North Brunswick', slug: 'north-brunswick-nj' },
    { name: 'New Brunswick', slug: 'new-brunswick-nj' },
    { name: 'Highland Park', slug: 'highland-park-nj' },
  ];

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Service Areas in Middlesex County, NJ
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Headquartered in South River, New Jersey, Vieira Contracting proudly serves homeowners, property managers, and businesses throughout Middlesex County with professional concrete, paving, and construction services.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
              Communities We Serve
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {areas.map((area) => (
                <Link
                  key={area.slug}
                  to={`/service-areas/${area.slug}`}
                  className="group bg-slate-50 p-6 rounded-xl hover:bg-orange-50 transition-all duration-300 border border-slate-200 hover:border-brand-orange"
                >
                  <div className="flex items-start">
                    <MapPinIcon className="h-6 w-6 text-brand-orange mr-3 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-brand-orange transition-colors">
                        {area.name}, NJ
                      </h3>
                      <p className="text-slate-600 text-sm">
                        Concrete, driveways, sidewalks, patios, and renovation services
                      </p>
                      <span className="text-brand-orange text-sm font-medium mt-2 inline-block">
                        View Services →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="bg-slate-50 p-8 rounded-xl text-center">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                Don't See Your Town?
              </h3>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                We serve additional communities throughout Middlesex County and surrounding areas. Contact us to confirm service availability in your location.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button to="/contact" variant="primary">
                  Contact Us
                </Button>
                <Button href="tel:+17323518198" variant="outline">
                  Call (732) 351-8198
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Why Choose a Local Contractor?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-2">Local Knowledge</h3>
                <p className="text-slate-600 text-sm">
                  We understand Middlesex County soil conditions, weather patterns, and building codes.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-2">Quick Response</h3>
                <p className="text-slate-600 text-sm">
                  Being local means we can visit your property quickly and respond to your needs.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl">
                <h3 className="font-bold text-slate-800 mb-2">Community Reputation</h3>
                <p className="text-slate-600 text-sm">
                  Our reputation matters. We treat every project like it's for a neighbor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
