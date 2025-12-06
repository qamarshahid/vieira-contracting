import { Link } from 'react-router-dom';
import { BuildingIcon, HammerIcon, RulerIcon, TruckIcon, HomeIcon, WrenchIcon, CheckCircleIcon, UsersIcon, FileTextIcon, ClockIcon } from '../components/Icons';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';

export default function Home() {
  return (
    <div>
      {/* Hero Section - Image Focused Design */}
      <section className="relative min-h-[70vh] sm:min-h-[80vh] md:min-h-[90vh] flex items-end justify-center bg-black text-white overflow-hidden pt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
            <img 
              src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=1920" 
              alt="Professional construction workers performing concrete and building work" 
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full px-4 pb-16 md:pb-24 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 text-white leading-tight">
              Expert Construction Solutions
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 text-white/90 leading-relaxed max-w-3xl mx-auto px-2">
              Reliable and efficient building services. Serving all of New Jersey, New York, PA
            </p>

            {/* Button at bottom center */}
            <div className="flex justify-center">
              <Button 
                to="/contact" 
                className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 text-lg font-semibold shadow-lg transition-all hover:scale-105"
              >
                Get Your Free Quote
              </Button>
            </div>
          </div>
        </div>

        {/* Chat Icon - Bottom Right */}
        <div className="fixed bottom-6 right-6 z-50 cursor-pointer group">
          <div className="relative">
            <div className="w-14 h-14 bg-black border-2 border-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            {/* Notification badge */}
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center border-2 border-black">
              <span className="text-white text-xs font-bold">1</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Modern Attractive Design */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-sm font-bold px-5 py-2.5 rounded-full mb-6 uppercase tracking-wider">
              <span className="w-2 h-2 bg-brand-orange rounded-full"></span>
              Our Services
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-slate-900 mb-4 sm:mb-6 leading-tight">
              Professional Construction
              <span className="block text-brand-orange">Services</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed px-2">
              From driveways to foundations, patios to renovations—we handle every aspect of your property improvement needs with expert craftsmanship and attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <ServiceCard
              title="Concrete & Foundations"
              description="Strong, durable concrete work including foundations, footings, slabs, and structural repairs for residential and light commercial projects."
              icon={<BuildingIcon />}
              link="/services/concrete-foundations"
            />
            <ServiceCard
              title="Driveways & Asphalt"
              description="New driveway installation, resurfacing, repairs, and asphalt paving that stands up to New Jersey weather and daily use."
              icon={<TruckIcon />}
              link="/services/driveways-asphalt"
            />
            <ServiceCard
              title="Sidewalks & Curbs"
              description="Safe, level sidewalks and well-formed curbs that improve property access and meet local code requirements."
              icon={<RulerIcon />}
              link="/services/sidewalks-curbs"
            />
            <ServiceCard
              title="Patios & Outdoor Spaces"
              description="Beautiful outdoor living areas including concrete patios, pavers, steps, and retaining walls for your backyard."
              icon={<HomeIcon />}
              link="/services/patios-outdoor-living"
            />
            <ServiceCard
              title="Home Renovations & Demo"
              description="Interior and exterior renovation work, demolition, and cleanup to prepare your property for its next chapter."
              icon={<HammerIcon />}
              link="/services/home-renovations-demo"
            />
            <ServiceCard
              title="Property Maintenance"
              description="Ongoing maintenance, repairs, small improvements, and seasonal work to keep your property looking its best."
              icon={<WrenchIcon />}
              link="/services/property-maintenance"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Enhanced */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block bg-brand-orange/10 text-brand-orange text-sm font-semibold px-4 py-2 rounded-full mb-4">
              Why Choose Us
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 sm:mb-6">
              Excellence You Can Trust
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-2">
              We combine local expertise with professional craftsmanship to deliver results that exceed expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 p-4 rounded-xl w-fit mb-5 group-hover:scale-110 transition-transform">
                <UsersIcon className="h-7 w-7 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Experienced Local Crew</h3>
              <p className="text-slate-600 leading-relaxed">
                Years of hands-on experience with Middlesex County properties. We understand local conditions, weather patterns, and quality standards.
              </p>
            </div>

            <div className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 p-4 rounded-xl w-fit mb-5 group-hover:scale-110 transition-transform">
                <FileTextIcon className="h-7 w-7 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Clear & Detailed Estimates</h3>
              <p className="text-slate-600 leading-relaxed">
                No surprises. Written estimates that clearly explain scope, materials, timeline, and cost—transparency from day one.
              </p>
            </div>

            <div className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 p-4 rounded-xl w-fit mb-5 group-hover:scale-110 transition-transform">
                <HomeIcon className="h-7 w-7 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Respect for Your Property</h3>
              <p className="text-slate-600 leading-relaxed">
                Clean jobsites, respectful crew behavior, and clear communication. We treat your property like our own.
              </p>
            </div>

            <div className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 p-4 rounded-xl w-fit mb-5 group-hover:scale-110 transition-transform">
                <ClockIcon className="h-7 w-7 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">On Time & On Schedule</h3>
              <p className="text-slate-600 leading-relaxed">
                We start when promised and finish on time. If anything changes, you're informed every step of the way.
              </p>
            </div>

            <div className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 p-4 rounded-xl w-fit mb-5 group-hover:scale-110 transition-transform">
                <CheckCircleIcon className="h-7 w-7 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Quality That Lasts</h3>
              <p className="text-slate-600 leading-relaxed">
                Proven methods, quality materials, and attention to detail ensure your project stands the test of time.
              </p>
            </div>

            <div className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-gradient-to-br from-brand-orange/10 to-brand-orange/5 p-4 rounded-xl w-fit mb-5 group-hover:scale-110 transition-transform">
                <WrenchIcon className="h-7 w-7 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Safe & Organized</h3>
              <p className="text-slate-600 leading-relaxed">
                Safety-first approach with organized sites and thorough cleanup. Professional standards you can count on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Modern Attractive Design */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-sm font-bold px-5 py-2.5 rounded-full mb-6 uppercase tracking-wider">
              <span className="w-2 h-2 bg-brand-orange rounded-full"></span>
              Our Work
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-slate-900 mb-4 sm:mb-6 leading-tight">
              Recent Projects
              <span className="block text-brand-orange">Portfolio</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-2">
              See the quality of our craftsmanship in real homes and properties across South River and Middlesex County. Every project tells a story of excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
            {[
              { title: 'New Concrete Driveway in South River, NJ', desc: 'Complete removal and replacement with reinforced concrete', slug: 'concrete-driveway-south-river-nj', img: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800', location: 'South River, NJ' },
              { title: 'Sidewalk and Curb Repair in East Brunswick, NJ', desc: 'Leveled uneven sections and replaced damaged concrete', slug: 'sidewalk-curb-repair-east-brunswick-nj', img: 'https://images.pexels.com/photos/1643389/pexels-photo-1643389.jpeg?auto=compress&cs=tinysrgb&w=800', location: 'East Brunswick, NJ' },
              { title: 'Backyard Patio Installation in Sayreville, NJ', desc: 'Custom concrete patio with stamped finish and steps', slug: 'backyard-patio-sayreville-nj', img: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800', location: 'Sayreville, NJ' },
              { title: 'Foundation Repair in Old Bridge, NJ', desc: 'Structural foundation work with waterproofing', slug: 'foundation-repair-old-bridge-nj', img: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800', location: 'Old Bridge, NJ' },
            ].map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 hover:border-brand-orange/50 hover:-translate-y-3"
              >
                {/* Image container with overlay */}
                <div className="aspect-[4/3] bg-slate-200 overflow-hidden relative">
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                    loading="lazy"
                    decoding="async" 
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                  
                  {/* Location badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <span className="text-xs font-semibold text-slate-700">{project.location}</span>
                  </div>
                  
                  {/* Hover overlay with icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="bg-brand-orange text-white p-4 rounded-full transform scale-75 group-hover:scale-100 transition-transform duration-500 shadow-2xl">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 relative">
                  <h3 className="font-bold text-xl text-slate-900 mb-3 group-hover:text-brand-orange transition-colors duration-300 line-clamp-2 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-2 leading-relaxed">
                    {project.desc}
                  </p>
                  
                  {/* CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="inline-flex items-center gap-2 text-brand-orange font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                      View Project
                      <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-brand-orange text-xs">★</span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Decorative accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Link>
            ))}
          </div>

          {/* View All Link */}
          <div className="text-center">
            <Link 
              to="/projects" 
              className="inline-flex items-center gap-3 text-brand-orange font-bold text-lg hover:gap-5 transition-all duration-300 group"
            >
              <span>View All Projects</span>
              <svg 
                className="w-6 h-6 transform group-hover:translate-x-2 transition-transform duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section - Enhanced */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/5 via-transparent to-transparent"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block bg-brand-orange/10 text-brand-orange text-sm font-semibold px-4 py-2 rounded-full mb-4">
              Our Process
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 sm:mb-6">
              How We Work With You
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-2">
              A simple, transparent process designed to make your project stress-free from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-brand-orange via-brand-orange to-brand-orange"></div>
            
            <div className="relative text-center group">
              <div className="relative z-10 bg-gradient-to-br from-brand-orange to-orange-700 text-white w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                1
              </div>
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg group-hover:shadow-xl transition-all">
                <h3 className="text-xl font-bold text-slate-900 mb-3">Request a Free Estimate</h3>
                <p className="text-slate-600 leading-relaxed">
                  Call us or fill out the form. We'll ask a few questions and schedule a convenient time to visit your property.
                </p>
              </div>
            </div>

            <div className="relative text-center group">
              <div className="relative z-10 bg-gradient-to-br from-brand-orange to-orange-700 text-white w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                2
              </div>
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg group-hover:shadow-xl transition-all">
                <h3 className="text-xl font-bold text-slate-900 mb-3">On-Site Visit & Quote</h3>
                <p className="text-slate-600 leading-relaxed">
                  We review the work, discuss your goals, and provide a clear written estimate with no pressure.
                </p>
              </div>
            </div>

            <div className="relative text-center group">
              <div className="relative z-10 bg-gradient-to-br from-brand-orange to-orange-700 text-white w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                3
              </div>
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg group-hover:shadow-xl transition-all">
                <h3 className="text-xl font-bold text-slate-900 mb-3">We Complete & Keep You Updated</h3>
                <p className="text-slate-600 leading-relaxed">
                  We schedule your project, show up on time, and keep you informed every step until completion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section - Enhanced */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 via-white to-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-brand-orange/10 text-brand-orange text-sm font-semibold px-4 py-2 rounded-full mb-4">
              Testimonials
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 sm:mb-6">
              What Our Customers Say
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-2">
              Don't just take our word for it—hear from homeowners who trusted us with their projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-brand-orange/30 hover:-translate-y-1">
              <div className="flex mb-5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-brand-orange text-2xl">★</span>
                ))}
              </div>
              <p className="text-slate-700 mb-6 leading-relaxed text-lg italic">
                "The crew from Vieira Contracting did an outstanding job on our driveway. They were professional, on time, and left the area cleaner than when they arrived. Highly recommend."
              </p>
              <div className="pt-5 border-t border-slate-200">
                <p className="font-bold text-slate-900 text-lg">Maria S.</p>
                <p className="text-sm text-slate-600">South River, NJ</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-brand-orange/30 hover:-translate-y-1">
              <div className="flex mb-5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-brand-orange text-2xl">★</span>
                ))}
              </div>
              <p className="text-slate-700 mb-6 leading-relaxed text-lg italic">
                "We needed a new patio and some foundation work. They handled both projects with skill and good communication. Very happy with the results."
              </p>
              <div className="pt-5 border-t border-slate-200">
                <p className="font-bold text-slate-900 text-lg">James P.</p>
                <p className="text-sm text-slate-600">East Brunswick, NJ</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-brand-orange/30 hover:-translate-y-1">
              <div className="flex mb-5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-brand-orange text-2xl">★</span>
                ))}
              </div>
              <p className="text-slate-700 mb-6 leading-relaxed text-lg italic">
                "Honest, reliable, and quality work. They replaced our sidewalk and curb and it looks perfect. Fair price and finished on schedule."
              </p>
              <div className="pt-5 border-t border-slate-200">
                <p className="font-bold text-slate-900 text-lg">Linda R.</p>
                <p className="text-sm text-slate-600">Sayreville, NJ</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link to="/reviews" className="text-brand-orange font-semibold hover:text-orange-700 text-lg inline-flex items-center">
              Read More Reviews →
            </Link>
          </div>
        </div>
      </section>

      {/* Service Areas Section - Enhanced */}
      <section className="py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Serving Middlesex County
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed px-2">
            Based in South River, New Jersey, we proudly serve homeowners, property managers, and businesses throughout the area including East Brunswick, Sayreville, Old Bridge, Spotswood, North Brunswick, New Brunswick, Highland Park, and nearby Middlesex County towns.
          </p>
          <Link 
            to="/service-areas" 
            className="inline-flex items-center gap-2 text-brand-orange font-semibold hover:text-orange-700 text-lg group"
          >
            See All Areas We Serve
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Final CTA Section - Enhanced */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-brand-orange via-orange-600 to-orange-700 text-white overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 max-w-3xl mx-auto text-white/90 leading-relaxed px-2">
            Get a free, no-pressure estimate from a local contractor you can trust. We're here to answer your questions and help you plan your next concrete, paving, or renovation project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="inline-block text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-all duration-200 text-center bg-white text-brand-orange hover:bg-orange-50 shadow-2xl hover:shadow-white/50 hover:scale-105 min-h-[44px] flex items-center justify-center"
            >
              Schedule Your Free Estimate
            </Link>
            <Button 
              href="tel:+17323518198" 
              className="text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:border-white font-semibold transition-all hover:scale-105 min-h-[44px]"
            >
              Call (732) 351-8198
            </Button>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-white/80 text-sm">
              Serving South River, NJ and nearby Middlesex County communities
            </p>
            <p className="text-white/70 text-sm mt-2">
              Monday–Friday 7:30 AM–6 PM • Saturday 8 AM–1 PM
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
