import { CheckCircleIcon } from '../../components/Icons';
import Button from '../../components/Button';
import { Link } from 'react-router-dom';

export default function BlockBrickMasonry() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <nav className="text-sm mb-4 text-slate-400">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/services" className="hover:text-white">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Block & Brick Masonry</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Block and Brick Masonry Services in South River, NJ
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Quality masonry work including block walls, brick structures, repairs, and decorative masonry for homes and commercial properties throughout Middlesex County.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              Masonry Services We Provide
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {[
                'Concrete block walls and foundations',
                'Brick structures and facades',
                'Retaining walls and garden walls',
                'Chimney repair and rebuilding',
                'Stone masonry work',
                'Brick and block pointing and repair',
                'Decorative masonry features',
                'Outdoor fireplaces and fire pits',
              ].map((project, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-brand-orange mr-3 flex-shrink-0 mt-1" />
                  <span className="text-slate-700">{project}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-brand-orange to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Masonry Work?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us for a free estimate on your masonry project.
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
