import { CheckCircleIcon, HelpCircleIcon } from '../../components/Icons';
import Button from '../../components/Button';
import { Link } from 'react-router-dom';

export default function DrivewaysAsphalt() {
  const projects = [
    'New concrete driveway installation',
    'Asphalt driveway paving and repaving',
    'Driveway replacement for cracked or sunken driveways',
    'Driveway widening and extensions',
    'Asphalt resurfacing and overlay',
    'Crack sealing and pothole repair',
    'Seal coating to extend asphalt life',
    'Grading and drainage improvements',
    'Driveway aprons and curb cuts',
    'Decorative concrete finishes',
  ];

  const faqs = [
    {
      question: 'Should I choose concrete or asphalt for my driveway in New Jersey?',
      answer: 'Both materials work well in our climate. Concrete lasts longer and requires less maintenance. Asphalt costs less upfront and can be resurfaced. We\'ll help you choose based on your budget, preferences, and how you use your driveway.',
    },
    {
      question: 'How long does a new driveway last?',
      answer: 'A properly installed concrete driveway can last 25 to 40 years or more. Asphalt driveways typically last 15 to 25 years with regular seal coating and maintenance.',
    },
    {
      question: 'When should I replace my driveway instead of repairing it?',
      answer: 'If your driveway has widespread cracking, significant settling, or drainage problems, replacement is often the best long-term solution. We\'ll give you an honest assessment during your estimate.',
    },
    {
      question: 'How long before I can drive on a new driveway?',
      answer: 'For concrete, wait at least 7 days before driving on it. For asphalt, you can usually drive on it within 1 to 3 days depending on weather and thickness.',
    },
    {
      question: 'Do you handle permits for driveway work?',
      answer: 'Yes, if your town requires a permit for driveway work, we\'ll guide you through the process.',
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
            <span className="text-white">Driveways & Asphalt</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Driveway Installation and Asphalt Paving in South River, NJ and Middlesex County
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Your driveway is one of the most visible and functional parts of your property. Vieira Contracting installs, repairs, and maintains concrete and asphalt driveways for homes and businesses throughout South River, East Brunswick, Sayreville, Old Bridge, and the surrounding Middlesex County area.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              Common Driveway and Asphalt Projects We Handle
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
              Why Quality Driveway Work Matters
            </h2>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Curb Appeal and Property Value</h3>
                <p className="text-slate-600 leading-relaxed">
                  A smooth, well-maintained driveway makes a strong first impression and adds value to your home.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Durability</h3>
                <p className="text-slate-600 leading-relaxed">
                  New Jersey winters are tough on driveways. Proper base preparation, quality materials, and correct installation ensure your driveway lasts 15 to 30 years or more.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Safety</h3>
                <p className="text-slate-600 leading-relaxed">
                  Cracks, potholes, and uneven surfaces can damage vehicles and cause trips and falls. A level, well-maintained driveway is safer for your family and visitors.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Drainage</h3>
                <p className="text-slate-600 leading-relaxed">
                  Correct grading prevents water from pooling on your driveway or flowing toward your foundation, protecting your property from water damage.
                </p>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Our Driveway Installation and Repair Process
            </h2>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 1: Free On-Site Estimate</h3>
                <p className="text-slate-600 leading-relaxed">
                  We visit your property, review your existing driveway or the area for a new installation, discuss your preferences for concrete or asphalt, and provide a detailed written quote.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 2: Preparation and Base Work</h3>
                <p className="text-slate-600 leading-relaxed">
                  For new driveways, we excavate, grade, and compact a stable base. For replacements, we remove the old material and address drainage issues before starting the new installation.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 3: Professional Paving or Pouring</h3>
                <p className="text-slate-600 leading-relaxed">
                  We install your new driveway using quality materials and proven techniques. Whether you choose concrete or asphalt, we ensure proper thickness, reinforcement, and finishing for long-lasting results.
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
              Frequently Asked Questions About Driveways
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
            Ready for a New or Improved Driveway?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Vieira Contracting serves South River, East Brunswick, Sayreville, Old Bridge, Spotswood, and nearby Middlesex County towns. Contact us today for a free driveway estimate.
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
