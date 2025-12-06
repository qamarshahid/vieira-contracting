import { useParams, Link } from 'react-router-dom';
import { MapPinIcon, TagIcon, CalendarIcon, HomeIcon } from '../components/Icons';
import Button from '../components/Button';

export default function ProjectDetail() {
  const { slug } = useParams();

  const projectData: Record<string, any> = {
    'concrete-driveway-south-river-nj': {
      title: 'Concrete Driveway Replacement in South River, NJ',
      location: 'South River, NJ',
      serviceType: 'Concrete Driveway Installation',
      propertyType: 'Single-Family Residential',
      timeline: '4 Days from Start to Finish',
      size: '20 feet wide by 40 feet long',
      challenge: 'The homeowner\'s existing driveway had settled over 15 years, creating uneven sections that collected water and made it difficult to shovel snow in winter. Several large cracks had developed, and the concrete surface was deteriorating. The homeowner wanted a durable, level driveway with proper drainage.',
      solution: 'We began by removing the old concrete and hauling it away. Next, we excavated and regraded the base to ensure water would flow away from the house and garage. We compacted the base thoroughly, installed control joints, and poured fresh concrete reinforced with wire mesh. The finished driveway was smooth, level, and properly sloped for drainage.',
      testimonial: 'The crew from Vieira Contracting was professional from start to finish. They showed up on time every day, kept the area clean, and finished exactly when they said they would. The new driveway looks great and we\'re very happy with the work.',
      images: [
        'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800',
      ],
    },
  };

  const project = projectData[slug || ''] || projectData['concrete-driveway-south-river-nj'];

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <nav className="text-sm mb-4 text-slate-400">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/projects" className="hover:text-white">Projects</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{project.title}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {project.title}
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            A complete driveway removal and replacement for a single-family home in South River. The old concrete had settled unevenly and developed multiple cracks.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <div className="lg:col-span-2">
                <div className="aspect-video bg-slate-200 rounded-xl overflow-hidden mb-6">
                  <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl h-fit">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Project Details</h2>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPinIcon className="h-5 w-5 text-brand-orange mr-3 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-slate-700">Location</p>
                      <p className="text-slate-600">{project.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <TagIcon className="h-5 w-5 text-brand-orange mr-3 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-slate-700">Service Type</p>
                      <p className="text-slate-600">{project.serviceType}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <HomeIcon className="h-5 w-5 text-brand-orange mr-3 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-slate-700">Property Type</p>
                      <p className="text-slate-600">{project.propertyType}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <CalendarIcon className="h-5 w-5 text-brand-orange mr-3 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-slate-700">Timeline</p>
                      <p className="text-slate-600">{project.timeline}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-4xl">
              <h2 className="text-3xl font-bold text-slate-800 mb-4">The Challenge</h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                {project.challenge}
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mb-4">Our Solution</h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                {project.solution}
              </p>

              <div className="bg-orange-50 border-l-4 border-brand-orange p-6 rounded-r-lg">
                <h3 className="text-xl font-bold text-slate-800 mb-3">What the Homeowner Said</h3>
                <p className="text-slate-700 italic leading-relaxed mb-3">
                  "{project.testimonial}"
                </p>
                <p className="text-sm text-slate-600">— Homeowner, {project.location}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Related Links</h2>
            <div className="flex flex-wrap gap-4">
              <Link to="/services/driveways-asphalt" className="text-brand-orange hover:text-orange-700 font-medium">
                Learn More About Our Driveway Services →
              </Link>
              <Link to="/projects" className="text-brand-orange hover:text-orange-700 font-medium">
                View All Projects →
              </Link>
              <Link to="/contact" className="text-brand-orange hover:text-orange-700 font-medium">
                Request a Free Estimate →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-brand-orange to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready for a Similar Project?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss your concrete, paving, or construction needs. Request a free estimate today.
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
