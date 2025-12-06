import { CheckCircleIcon, HelpCircleIcon } from '../../components/Icons';
import Button from '../../components/Button';
import { Link } from 'react-router-dom';

export default function PatiosOutdoor() {
  const projects = [
    'Custom concrete patios in any size or shape',
    'Stamped and decorative concrete finishes',
    'Paver patios with borders and patterns',
    'Outdoor steps and landings',
    'Retaining walls for sloped yards',
    'Fire pit pads and outdoor kitchen foundations',
    'Pool decking and pool surrounds',
    'Walkways connecting your patio to the yard or driveway',
    'Raised patios with integrated seating walls',
  ];

  const faqs = [
    {
      question: 'How much does a new patio cost?',
      answer: 'Cost depends on size, materials, site preparation, and design complexity. A basic concrete patio starts at a lower price point, while stamped or paver patios cost more. We provide detailed estimates so you know exactly what to expect.',
    },
    {
      question: 'What is the best material for a patio in New Jersey?',
      answer: 'Concrete is durable, affordable, and versatile. Pavers offer more design options and are easier to repair if a section gets damaged. We\'ll help you choose based on your style, budget, and how you plan to use the space.',
    },
    {
      question: 'Do I need a permit for a patio?',
      answer: 'In most cases, simple ground-level patios don\'t require permits, but raised patios or retaining walls may. We check local requirements in your town.',
    },
    {
      question: 'How long does patio installation take?',
      answer: 'Most patios are completed in 3 to 5 days, depending on size and weather. We\'ll give you a realistic timeline during your estimate.',
    },
    {
      question: 'Can you add a patio to a sloped yard?',
      answer: 'Yes. We can grade the area, build retaining walls if needed, or design a raised patio that works with your yard\'s natural slope.',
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
            <span className="text-white">Patios & Outdoor Living</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Patio Installation and Outdoor Living Spaces in South River, NJ
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Transform your backyard into a beautiful outdoor living space with a custom patio from Vieira Contracting. We design and build concrete patios, outdoor steps, retaining walls, and more for homeowners throughout South River, East Brunswick, Sayreville, Old Bridge, and Middlesex County.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">
              Common Patio and Outdoor Projects We Handle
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
              Why a Quality Patio Improves Your Home
            </h2>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Outdoor Living Space</h3>
                <p className="text-slate-600 leading-relaxed">
                  A patio extends your living area outdoors, giving you a comfortable place to relax, dine, and entertain family and friends.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Increased Property Value</h3>
                <p className="text-slate-600 leading-relaxed">
                  Outdoor living features are highly desirable and add functional square footage that buyers appreciate.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Low Maintenance</h3>
                <p className="text-slate-600 leading-relaxed">
                  A well-built concrete or paver patio requires minimal upkeep and lasts for decades.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Customization</h3>
                <p className="text-slate-600 leading-relaxed">
                  From simple brushed concrete to intricate stamped patterns and colors, we create a patio that matches your style and fits your budget.
                </p>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Our Patio Design and Installation Process
            </h2>

            <div className="space-y-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 1: Consultation and Design</h3>
                <p className="text-slate-600 leading-relaxed">
                  We meet with you to discuss your vision, review your yard, take measurements, and recommend materials and layouts. We'll provide a written estimate with options.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 2: Site Preparation</h3>
                <p className="text-slate-600 leading-relaxed">
                  We excavate the patio area, ensure proper grading for drainage, and build a solid base so your patio stays level for years.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Step 3: Professional Installation</h3>
                <p className="text-slate-600 leading-relaxed">
                  We pour and finish your concrete patio or install pavers with attention to detail, ensuring clean edges, proper slope, and a beautiful result you'll enjoy for decades.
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
              Frequently Asked Questions About Patios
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
            Let's Build Your Dream Patio
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Serving South River, East Brunswick, Sayreville, Old Bridge, and surrounding Middlesex County areas. Contact Vieira Contracting for a free patio consultation and estimate.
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
