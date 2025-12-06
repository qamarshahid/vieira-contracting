import { UsersIcon, AwardIcon, HeartIcon, ClockIcon } from '../components/Icons';
import Button from '../components/Button';

export default function About() {
  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Vieira Contracting – Local Construction Contractor in South River, NJ
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Family-owned construction and contracting company serving Middlesex County with quality concrete, paving, masonry, and renovation services.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">Our Story</h2>
            <div className="prose prose-lg text-slate-600 space-y-4">
              <p className="leading-relaxed">
                Vieira Contracting is a family-owned construction and contracting company based in South River, New Jersey. We've been serving homeowners, property managers, and small businesses throughout Middlesex County with quality concrete, paving, masonry, and renovation services. Our reputation is built on skilled workmanship, honest communication, and respect for every property we work on.
              </p>
              <p className="leading-relaxed">
                Vieira Contracting started with a simple goal: provide reliable, quality construction services to our neighbors in South River and the surrounding communities. Over the years, we've completed hundreds of projects ranging from small sidewalk repairs to complete driveway installations, foundation work, backyard patios, and full-scale renovations.
              </p>
              <p className="leading-relaxed">
                We know Middlesex County. We understand local soil conditions, weather challenges, building codes, and what property owners expect from a contractor. That local knowledge, combined with years of hands-on experience, helps us deliver projects that last.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center">What Drives Us</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <AwardIcon className="h-6 w-6 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Quality Workmanship</h3>
              <p className="text-slate-600 leading-relaxed">
                We take pride in every project, no matter the size. From the foundation we pour to the final cleanup, we focus on doing it right.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <UsersIcon className="h-6 w-6 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Honest Estimates</h3>
              <p className="text-slate-600 leading-relaxed">
                We visit your property, listen to your needs, and provide written estimates that clearly explain the work, timeline, and cost. No surprises.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <HeartIcon className="h-6 w-6 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Respect for You and Your Property</h3>
              <p className="text-slate-600 leading-relaxed">
                We treat your home or business like our own. That means organized jobsites, respectful crew behavior, and consideration for your neighbors.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <ClockIcon className="h-6 w-6 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Clear Communication</h3>
              <p className="text-slate-600 leading-relaxed">
                We keep you informed throughout your project. If something changes or weather delays work, we let you know right away.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Serving Middlesex County Communities
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Based in South River, we proudly serve East Brunswick, Sayreville, Old Bridge, Spotswood, North Brunswick, New Brunswick, Highland Park, and other Middlesex County towns. We're your local contractor, and we're here to help with your next project.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Licensed, Insured, and Experienced
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Vieira Contracting is fully licensed and insured, giving you peace of mind that your project is in capable hands. Our crew follows proper safety procedures, and we handle permitting and inspections in coordination with local building departments when required.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-brand-orange to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Work With a Contractor You Can Trust?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss your next concrete, paving, or renovation project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/services" className="text-lg bg-white text-brand-orange hover:bg-orange-50 shadow-lg hover:shadow-xl">
              View Our Services
            </Button>
            <Button to="/contact" className="text-lg border-2 border-white text-white hover:bg-white hover:text-brand-orange shadow-lg hover:shadow-xl">
              Request a Free Estimate
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
