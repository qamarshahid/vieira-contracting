import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  const projects = [
    {
      slug: 'concrete-driveway-south-river-nj',
      title: 'New Concrete Driveway in South River, NJ',
      description: 'Complete removal and replacement with reinforced concrete and proper grading for drainage',
      category: 'driveway',
      location: 'South River',
      image: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'sidewalk-curb-repair-east-brunswick-nj',
      title: 'Sidewalk and Curb Repair in East Brunswick, NJ',
      description: 'Leveled uneven sections and replaced damaged concrete for safe access',
      category: 'sidewalk',
      location: 'East Brunswick',
      image: 'https://images.pexels.com/photos/1643389/pexels-photo-1643389.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'backyard-patio-sayreville-nj',
      title: 'Backyard Patio Installation in Sayreville, NJ',
      description: 'Custom concrete patio with stamped finish and steps connecting to the yard',
      category: 'patio',
      location: 'Sayreville',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'foundation-repair-old-bridge-nj',
      title: 'Foundation Repair and Waterproofing in Old Bridge, NJ',
      description: 'Structural foundation work with waterproofing to protect the basement',
      category: 'concrete',
      location: 'Old Bridge',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'asphalt-driveway-spotswood-nj',
      title: 'Asphalt Driveway Paving in Spotswood, NJ',
      description: 'New asphalt driveway installation with proper base and seal coating',
      category: 'driveway',
      location: 'Spotswood',
      image: 'https://images.pexels.com/photos/3935320/pexels-photo-3935320.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'stamped-patio-new-brunswick-nj',
      title: 'Stamped Concrete Patio in New Brunswick, NJ',
      description: 'Decorative stamped patio with custom color and pattern',
      category: 'patio',
      location: 'New Brunswick',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'home-renovation-highland-park-nj',
      title: 'Home Exterior Renovation in Highland Park, NJ',
      description: 'Complete exterior update including siding, trim, and concrete work',
      category: 'renovation',
      location: 'Highland Park',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      slug: 'concrete-steps-south-river-nj',
      title: 'Concrete Steps and Walkway in South River, NJ',
      description: 'New concrete steps and walkway from street to front entrance',
      category: 'sidewalk',
      location: 'South River',
      image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const categoryMatch = filter === 'all' || project.category === filter;
    const locationMatch = locationFilter === 'all' || project.location === locationFilter;
    return categoryMatch && locationMatch;
  });

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Concrete, Paving, and Construction Projects in Middlesex County, NJ
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            See the quality and craftsmanship we bring to every project. From concrete driveways and foundations to patios, sidewalks, and complete renovations, these real projects show what Vieira Contracting delivers for homeowners and property owners in South River and surrounding communities.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">Filter by Service Type</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent"
              >
                <option value="all">All Projects</option>
                <option value="concrete">Concrete & Foundations</option>
                <option value="driveway">Driveways & Asphalt</option>
                <option value="sidewalk">Sidewalks & Curbs</option>
                <option value="patio">Patios & Outdoor Spaces</option>
                <option value="renovation">Renovations & Demolition</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">Filter by Location</label>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent"
              >
                <option value="all">All Locations</option>
                <option value="South River">South River, NJ</option>
                <option value="East Brunswick">East Brunswick, NJ</option>
                <option value="Sayreville">Sayreville, NJ</option>
                <option value="Old Bridge">Old Bridge, NJ</option>
                <option value="Spotswood">Spotswood, NJ</option>
                <option value="New Brunswick">New Brunswick, NJ</option>
                <option value="Highland Park">Highland Park, NJ</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredProjects.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100"
              >
                <div className="aspect-video bg-slate-200 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg text-slate-800 mb-2 group-hover:text-brand-orange transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">{project.description}</p>
                  <div className="flex items-center text-xs text-slate-500">
                    <span className="bg-orange-50 text-orange-700 px-2 py-1 rounded mr-2">{project.location}</span>
                    <span className="capitalize">{project.category}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-600 text-lg">No projects match your filters. Try selecting different options.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Inspired by What You See?
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Let's create a similar project for your property. Request a free estimate today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/contact" variant="primary">
              Request Free Estimate
            </Button>
            <Button href="tel:+17323518198" variant="outline">
              Call (732) 351-8198
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
