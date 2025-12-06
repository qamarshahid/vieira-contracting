import { CheckCircleIcon, HelpCircleIcon } from '../../components/Icons';
import Button from '../../components/Button';
import { Link } from 'react-router-dom';

export default function ConcreteFoundations() {
  const projects = [
    'New foundation installation for additions and new construction',
    'Foundation repair and structural reinforcement',
    'Basement floor slabs and garage floors',
    'Concrete footings for decks, sheds, and structures',
    'Stem walls and crawl space foundations',
    'Foundation waterproofing and drainage solutions',
    'Crack repair and structural stabilization',
    'Concrete pads for HVAC units, generators, and equipment',
    'Poured concrete walls and retaining structures',
  ];

  const faqs = [
    {
      question: 'How long does a concrete foundation take to cure?',
      answer: 'Concrete reaches most of its strength in 7 days and continues curing for about 28 days. We\'ll let you know when it\'s safe to proceed with the next phase of your project.',
    },
    {
      question: 'Do I need a permit for foundation work in South River or Middlesex County?',
      answer: 'Most foundation work requires a permit and inspection. We can guide you through the process and coordinate with local building departments.',
    },
    {
      question: 'What causes foundation cracks?',
      answer: 'Common causes include soil settlement, poor drainage, freeze-thaw cycles, and hydrostatic pressure. We assess the cause and recommend the right repair approach.',
    },
    {
      question: 'Can you match existing concrete?',
      answer: 'We do our best to match texture and finish, but concrete naturally varies in color as it ages. We\'ll discuss realistic expectations during your estimate.',
    },
    {
      question: 'How much does foundation work cost?',
      answer: 'Cost depends on the size, depth, soil conditions, access, and complexity. We provide clear written estimates with no hidden fees.',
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
            <span className="text-white">Concrete & Foundations</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Concrete and Foundation Work in South River, NJ and Middlesex County
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Vieira Contracting provides professional concrete and foundation services for homes and light commercial properties throughout South River and the surrounding Middlesex County area. Whether you need a new foundation, structural repairs, concrete slabs, footings, or custom concrete work, our experienced crew delivers quality results that last.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              Common Concrete and Foundation Projects We Handle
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
              Why Foundation and Concrete Work Matters for Your Property
            </h2>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Safety and Stability</h3>
                <p className="text-slate-600 leading-relaxed">
                  A properly built foundation keeps your structure level, stable, and safe for decades.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Protection from Water Damage</h3>
                <p className="text-slate-600 leading-relaxed">
                  Correct grading, drainage, and waterproofing prevent basement flooding and moisture problems common in New Jersey.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Long-Term Property Value</h3>
                <p className="text-slate-600 leading-relaxed">
                  A solid foundation protects your investment and gives buyers confidence if you ever sell.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Code Compliance</h3>
                <p className="text-slate-600 leading-relaxed">
                  We understand Middlesex County building codes and inspection requirements, so your project passes inspection the first time.
                </p>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Our Process for Foundation and Concrete Work
            </h2>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 1: Site Assessment and Estimate</h3>
                <p className="text-slate-600 leading-relaxed">
                  We visit your property, review the existing conditions or plans, discuss your goals, and provide a detailed written estimate.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 2: Permits and Preparation</h3>
                <p className="text-slate-600 leading-relaxed">
                  If permits are required, we help coordinate that process. We schedule the work, order materials, and prepare the site including excavation if needed.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 3: Professional Installation</h3>
                <p className="text-slate-600 leading-relaxed">
                  Our crew handles formwork, reinforcement, pouring, finishing, and curing using proven methods and quality materials. We keep the site safe and organized throughout the project.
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
              Frequently Asked Questions About Concrete and Foundation Work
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
            Request a Free Foundation or Concrete Estimate
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Serving South River, East Brunswick, Sayreville, Old Bridge, and nearby Middlesex County areas. Contact Vieira Contracting today for an honest assessment and fair quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/contact" className="text-lg bg-white text-brand-orange hover:bg-orange-50 shadow-lg hover:shadow-xl">
              Request Free Estimate
            </Button>
            <Button href="tel:+17323518198" className="text-lg border-2 border-white text-white hover:bg-white hover:text-brand-orange shadow-lg hover:shadow-xl">
              Call (732) 351-8198
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/projects" className="text-white hover:text-slate-200 underline">
              View Foundation and Concrete Projects
            </Link>
            <span className="text-slate-300">•</span>
            <Link to="/services/excavation-land-development" className="text-white hover:text-slate-200 underline">
              Learn About Our Excavation Services
            </Link>
            <span className="text-slate-300">•</span>
            <Link to="/contact" className="text-white hover:text-slate-200 underline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
