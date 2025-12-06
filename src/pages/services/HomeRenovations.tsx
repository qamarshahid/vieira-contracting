import { CheckCircleIcon, HelpCircleIcon } from '../../components/Icons';
import Button from '../../components/Button';
import { Link } from 'react-router-dom';

export default function HomeRenovations() {
  const projects = [
    'Kitchen and bathroom renovations',
    'Basement finishing and remodeling',
    'Garage conversions and additions',
    'Interior demolition for remodels',
    'Exterior siding, trim, and facade updates',
    'Full-home renovation projects',
    'Structural demolition for rebuilds',
    'Shed, garage, and structure removal',
    'Property cleanup and debris hauling',
    'Site preparation for new construction',
  ];

  const faqs = [
    {
      question: 'Do you handle the whole renovation or just the demo?',
      answer: 'We can handle both. If you need demolition plus renovation work like framing, concrete, or exterior improvements, we can do it all. If you\'re working with another contractor for specialized trades, we can handle just the demo and site prep.',
    },
    {
      question: 'How long does a demolition project take?',
      answer: 'Most small to medium demolition jobs are completed in 1 to 3 days. Larger projects may take longer. We\'ll give you a realistic timeline during your estimate.',
    },
    {
      question: 'What do you do with the debris?',
      answer: 'We haul it away and dispose of it properly at licensed facilities. You don\'t have to worry about cleanup or dumpster rental.',
    },
    {
      question: 'Do I need a permit for demolition in Middlesex County?',
      answer: 'Many demolition projects require permits. We\'ll check local requirements and guide you through the process.',
    },
    {
      question: 'Can you save materials for reuse or recycling?',
      answer: 'Yes, if you want to salvage wood, fixtures, or other materials, we can set them aside for you.',
    },
  ];

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <nav className="text-sm mb-4 text-slate-400">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/services" className="hover:text-white">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Home Renovations & Demo</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Home Renovation and Demolition Services in South River, NJ
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Vieira Contracting provides professional home renovation and demolition services for homeowners and property owners throughout South River, East Brunswick, Sayreville, and Middlesex County. Whether you're updating a single room, adding space, or clearing a property for a fresh start, our skilled crew handles interior and exterior renovation work, demolition, and complete cleanup.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              Common Renovation and Demolition Projects We Handle
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {projects.map((project, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-brand-orange mr-3 flex-shrink-0 mt-1" />
                  <span className="text-slate-700">{project}</span>
                </div>
              ))}
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Why Quality Renovation and Demo Work Matters
            </h2>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Safety First</h3>
                <p className="text-slate-600 leading-relaxed">
                  Demolition involves structural concerns, utilities, and debris. Our crew follows proper safety procedures to protect your property and everyone on site.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Preparation for the Next Phase</h3>
                <p className="text-slate-600 leading-relaxed">
                  Whether you're renovating or rebuilding, thorough demolition and cleanup set the stage for quality work that follows.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Preserve What Matters</h3>
                <p className="text-slate-600 leading-relaxed">
                  We carefully remove what needs to go while protecting the parts of your home you're keeping.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Complete Cleanup</h3>
                <p className="text-slate-600 leading-relaxed">
                  We haul away debris, clean the site, and leave your property ready for the next step.
                </p>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Our Renovation and Demolition Process
            </h2>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 1: Assessment and Planning</h3>
                <p className="text-slate-600 leading-relaxed">
                  We visit your property, review the scope of work, discuss your goals and timeline, and provide a detailed estimate.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 2: Safe Demolition and Removal</h3>
                <p className="text-slate-600 leading-relaxed">
                  Our crew demolishes structures or interior spaces carefully, disconnects utilities as needed, and removes debris quickly.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 3: Cleanup and Handoff</h3>
                <p className="text-slate-600 leading-relaxed">
                  We haul away all debris, sweep the site, and leave your property clean and ready for renovation work or new construction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-12 text-center">
              Frequently Asked Questions About Renovations and Demolition
            </h2>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-start mb-3">
                    <HelpCircleIcon className="h-6 w-6 text-brand-orange mr-3 flex-shrink-0 mt-1" />
                    <h3 className="text-lg font-bold text-slate-800">{faq.question}</h3>
                  </div>
                  <p className="text-slate-600 ml-9">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-brand-orange to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Renovation or Demolition Project?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Serving South River, East Brunswick, Sayreville, Old Bridge, and the surrounding Middlesex County area. Contact Vieira Contracting for a free renovation or demolition estimate.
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
