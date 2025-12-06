import { CheckCircleIcon, HelpCircleIcon } from '../../components/Icons';
import Button from '../../components/Button';
import { Link } from 'react-router-dom';

export default function SidewalksCurbs() {
  const projects = [
    'New sidewalk installation from the street to your front door',
    'Sidewalk replacement for cracked, sunken, or damaged sections',
    'Leveling and lifting of uneven concrete',
    'ADA-compliant ramps and accessible walkways',
    'Curb installation and replacement',
    'Driveway apron and curb cut work',
    'Concrete walkways around your property',
    'Decorative borders and stamped concrete options',
    'Municipal sidewalk and curb work for small businesses',
  ];

  const faqs = [
    {
      question: 'Who is responsible for sidewalk repairs in South River and Middlesex County?',
      answer: 'In most towns, property owners are responsible for maintaining the sidewalks in front of their homes. Local ordinances vary, so we can help clarify requirements in your area.',
    },
    {
      question: 'Can you repair just one section of sidewalk?',
      answer: 'Yes. We can remove and replace individual sections while matching the existing layout as closely as possible.',
    },
    {
      question: 'How long before I can walk on a new sidewalk?',
      answer: 'You can typically walk on new concrete after 24 to 48 hours, but we recommend waiting 7 days before heavy use or driving on driveway aprons.',
    },
    {
      question: 'Do you handle permits?',
      answer: 'If a permit is required, we\'ll guide you through the process or handle it on your behalf depending on local rules.',
    },
    {
      question: 'What if tree roots are lifting my sidewalk?',
      answer: 'We assess the cause and recommend solutions, which may include root management, regrading, or relocating the sidewalk section.',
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
            <span className="text-white">Sidewalks & Curbs</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Sidewalk and Curb Installation and Repair in South River, NJ
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Vieira Contracting installs and repairs sidewalks and curbs for residential and commercial properties throughout South River, East Brunswick, Sayreville, and Middlesex County. Safe, level sidewalks and well-formed curbs improve access, meet code requirements, and enhance your property's appearance.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              Common Sidewalk and Curb Projects We Handle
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
              Why Sidewalk and Curb Work Matters
            </h2>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Safety First</h3>
                <p className="text-slate-600 leading-relaxed">
                  Uneven or cracked sidewalks are tripping hazards, especially for children, elderly family members, and visitors. Proper repairs prevent injuries and liability concerns.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Code Compliance</h3>
                <p className="text-slate-600 leading-relaxed">
                  Many Middlesex County towns require property owners to maintain safe sidewalks. We ensure your work meets local requirements.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Curb Appeal</h3>
                <p className="text-slate-600 leading-relaxed">
                  Fresh, smooth sidewalks and well-formed curbs make a strong first impression and improve your property's overall appearance.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Water Management</h3>
                <p className="text-slate-600 leading-relaxed">
                  Properly installed curbs direct stormwater where it should go, protecting your driveway and foundation from erosion.
                </p>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Our Process for Sidewalk and Curb Work
            </h2>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 1: Inspection and Estimate</h3>
                <p className="text-slate-600 leading-relaxed">
                  We walk your property, assess the condition of existing sidewalks or plan new installations, and provide a written estimate that explains the work.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 2: Removal and Site Prep</h3>
                <p className="text-slate-600 leading-relaxed">
                  For replacements, we remove old concrete, grade the base properly, and ensure good drainage before pouring new concrete.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 3: Quality Installation and Finishing</h3>
                <p className="text-slate-600 leading-relaxed">
                  We pour, form, and finish your sidewalk or curb to local standards with a smooth, durable surface that lasts for years.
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
              Frequently Asked Questions About Sidewalks and Curbs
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
            Get a Free Estimate for Sidewalk or Curb Work
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Serving homeowners, landlords, and businesses in South River, East Brunswick, Sayreville, Old Bridge, and surrounding Middlesex County communities.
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
