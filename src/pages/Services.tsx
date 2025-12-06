import { BuildingIcon, HammerIcon, RulerIcon, TruckIcon, HomeIcon, WrenchIcon, MountainIcon, BlocksIcon } from '../components/Icons';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';

export default function Services() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Construction and Contracting Services in South River, NJ
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Vieira Contracting is your one-stop local contractor for residential and light commercial construction needs. From concrete and foundations to driveways, patios, and complete home renovations, our skilled team brings years of experience to every project in Middlesex County.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="Concrete & Foundations"
              description="Strong, reliable concrete work including foundations, footings, slabs, structural repairs, and custom concrete projects. We handle everything from small repairs to complete foundation installations."
              icon={<BuildingIcon />}
              link="/services/concrete-foundations"
            />
            <ServiceCard
              title="Driveways & Asphalt"
              description="New driveway installation, asphalt paving, resurfacing, crack repair, and seal coating. Whether you need a new driveway or want to extend the life of your existing pavement, we deliver quality results."
              icon={<TruckIcon />}
              link="/services/driveways-asphalt"
            />
            <ServiceCard
              title="Sidewalks & Curbs"
              description="Safe, code-compliant sidewalks and curbs that improve access and appearance. We repair uneven sections, replace damaged concrete, and install new walkways that meet local requirements."
              icon={<RulerIcon />}
              link="/services/sidewalks-curbs"
            />
            <ServiceCard
              title="Patios & Outdoor Living Spaces"
              description="Transform your backyard with a custom patio, outdoor steps, retaining walls, or decorative concrete. We create functional, beautiful spaces where you can relax and entertain."
              icon={<HomeIcon />}
              link="/services/patios-outdoor-living"
            />
            <ServiceCard
              title="Excavation & Land Development"
              description="Site preparation, excavation, grading, drainage solutions, and light land development work. We prepare your property for construction and solve water management challenges."
              icon={<MountainIcon />}
              link="/services/excavation-land-development"
            />
            <ServiceCard
              title="Block & Brick Masonry"
              description="Quality masonry work including block walls, brick structures, repairs, and decorative masonry for homes and commercial properties."
              icon={<BlocksIcon />}
              link="/services/block-brick-masonry"
            />
            <ServiceCard
              title="Property Maintenance"
              description="Ongoing maintenance, seasonal repairs, small improvements, exterior cleanup, and general contracting services to keep your property in excellent condition."
              icon={<WrenchIcon />}
              link="/services/property-maintenance"
            />
            <ServiceCard
              title="Home Renovations & Demolition"
              description="Interior and exterior renovation work, demolition, debris removal, and site cleanup. We handle projects from single-room updates to whole-home transformations."
              icon={<HammerIcon />}
              link="/services/home-renovations-demo"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center">
            Who We Work With
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <HomeIcon className="h-8 w-8 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Homeowners</h3>
              <p className="text-slate-600">
                We help homeowners improve their properties with quality concrete work, outdoor spaces, renovations, and repairs that add value and function.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BuildingIcon className="h-8 w-8 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Property Managers and Landlords</h3>
              <p className="text-slate-600">
                Keep your rental properties and investment properties safe and attractive with maintenance, repairs, and improvements that tenants appreciate.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <WrenchIcon className="h-8 w-8 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Small Business Owners</h3>
              <p className="text-slate-600">
                Maintain your commercial property with parking lot repairs, walkway improvements, exterior maintenance, and light site work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-brand-orange to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us for a free consultation and estimate. We'll visit your property and recommend the best approach for your goals and budget.
          </p>
          <Button to="/contact" className="text-lg bg-white text-brand-orange hover:bg-orange-50 shadow-lg hover:shadow-xl">
            Request a Free Estimate
          </Button>
        </div>
      </section>
    </div>
  );
}
