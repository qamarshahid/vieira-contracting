import { HelpCircleIcon } from '../components/Icons';
import Button from '../components/Button';

export default function FAQ() {
  const faqs = [
    {
      category: 'General Questions',
      questions: [
        {
          q: 'What areas do you serve?',
          a: 'We\'re based in South River, NJ and serve East Brunswick, Sayreville, Old Bridge, Spotswood, North Brunswick, New Brunswick, Highland Park, and other Middlesex County communities. If you\'re nearby, contact us and we\'ll let you know if we can help.',
        },
        {
          q: 'How do I request a free estimate?',
          a: 'Call us at (732) 351-8198 or fill out the contact form on our website. We\'ll ask a few questions about your project and schedule a time to visit your property.',
        },
        {
          q: 'What happens during the estimate visit?',
          a: 'We come to your home or business, review the work you need done, take measurements, discuss your goals and any concerns, and answer your questions. We\'ll follow up with a written estimate that clearly explains the scope, timeline, and cost.',
        },
        {
          q: 'Do you charge for estimates?',
          a: 'No. Estimates are free and come with no obligation.',
        },
        {
          q: 'Are you licensed and insured?',
          a: 'Yes. Vieira Contracting is fully licensed and insured, which protects you and your property during every project.',
        },
      ],
    },
    {
      category: 'Project and Pricing Questions',
      questions: [
        {
          q: 'How much does a concrete driveway cost?',
          a: 'Cost depends on size, site preparation, access, and any special features like decorative finishes. Most residential driveways in Middlesex County range from mid to upper price points. We provide detailed written estimates so you know exactly what you\'re paying for.',
        },
        {
          q: 'What affects the price of concrete or paving work?',
          a: 'Key factors include project size, material choice, site access, amount of excavation or grading needed, existing conditions, and whether permits or special approvals are required.',
        },
        {
          q: 'Can I get a quote over the phone?',
          a: 'We can give you a rough estimate over the phone, but we always recommend an on-site visit. Every property is different, and seeing the site in person helps us give you an accurate, detailed quote.',
        },
        {
          q: 'Do you offer payment plans?',
          a: 'Payment terms are discussed during the estimate. We typically require a deposit to schedule the work and final payment upon completion. We\'ll work with you to find an arrangement that\'s fair and clear.',
        },
      ],
    },
    {
      category: 'Timeline and Scheduling Questions',
      questions: [
        {
          q: 'How long does a typical driveway or patio project take?',
          a: 'Most residential driveways and patios are completed in 3 to 7 days, depending on size, weather, and site conditions. Larger or more complex projects may take longer. We\'ll give you a realistic timeline during your estimate.',
        },
        {
          q: 'What is the best time of year for concrete or paving work in New Jersey?',
          a: 'Spring, summer, and early fall are ideal. We can work in cooler weather as long as temperatures stay above freezing, but warmer months provide the best conditions for curing and finishing.',
        },
        {
          q: 'How far in advance do I need to schedule?',
          a: 'It depends on the season. During busy months, we may be scheduled 2 to 4 weeks out. Contact us early to secure your preferred timeline.',
        },
        {
          q: 'What if it rains during my project?',
          a: 'We monitor the weather closely. Light rain usually doesn\'t stop work, but heavy rain or cold temperatures can delay concrete pouring or asphalt paving. We\'ll keep you updated if weather affects your schedule.',
        },
      ],
    },
    {
      category: 'Permits and Code Questions',
      questions: [
        {
          q: 'Do I need a permit for a new driveway or patio?',
          a: 'It depends on your town and the scope of work. Many municipalities require permits for driveways, curb cuts, and major concrete work. We help coordinate permits when needed.',
        },
        {
          q: 'Who handles inspections?',
          a: 'If an inspection is required, we schedule it with the local building department and make sure the work meets code requirements.',
        },
        {
          q: 'What building codes apply to my project in Middlesex County?',
          a: 'Each town has its own codes and requirements. We\'re familiar with local rules in South River, East Brunswick, Sayreville, and other Middlesex County communities, and we build to those standards.',
        },
      ],
    },
    {
      category: 'Material and Design Questions',
      questions: [
        {
          q: 'Should I choose concrete or asphalt for my driveway?',
          a: 'Both work well in New Jersey. Concrete is more durable and requires less maintenance over time but costs more upfront. Asphalt is less expensive initially and can be resurfaced, but needs seal coating every few years. We\'ll help you decide based on your budget and preferences.',
        },
        {
          q: 'Can I customize my patio or driveway with colors or patterns?',
          a: 'Yes. We offer decorative finishes including stamped concrete, colored concrete, and textured surfaces. We\'ll show you options during your estimate.',
        },
        {
          q: 'What type of concrete do you use?',
          a: 'We use quality ready-mix concrete appropriate for New Jersey weather conditions, with proper mix design and reinforcement for strength and durability.',
        },
      ],
    },
    {
      category: 'Maintenance and Longevity Questions',
      questions: [
        {
          q: 'How long does a concrete driveway last?',
          a: 'A properly installed concrete driveway can last 25 to 40 years or more with minimal maintenance.',
        },
        {
          q: 'How do I maintain my new driveway or patio?',
          a: 'Keep it clean, avoid using de-icing salts in winter if possible, seal cracks early if they appear, and reseal asphalt driveways every 2 to 3 years. We\'ll provide care instructions when your project is complete.',
        },
        {
          q: 'What causes concrete to crack?',
          a: 'Common causes include ground settling, freeze-thaw cycles, tree roots, poor drainage, and lack of control joints. Proper base preparation and installation minimize cracking.',
        },
      ],
    },
  ];

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked Questions About Vieira Contracting Services
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Have questions about concrete work, driveways, patios, renovations, or how we work with customers? Find answers to common questions below.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {faqs.map((section, idx) => (
              <div key={idx} className="mb-12">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">{section.category}</h2>
                <div className="space-y-4">
                  {section.questions.map((faq, qIdx) => (
                    <div key={qIdx} className="bg-slate-50 p-6 rounded-xl">
                      <div className="flex items-start mb-3">
                        <HelpCircleIcon className="h-6 w-6 text-brand-orange mr-3 flex-shrink-0 mt-1" />
                        <h3 className="text-lg font-bold text-slate-800">{faq.q}</h3>
                      </div>
                      <p className="text-slate-600 ml-9 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-brand-orange to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Still Have Questions?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            We're happy to answer any questions about your specific project or how we can help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/contact" className="text-lg bg-white text-brand-orange hover:bg-orange-50 shadow-lg hover:shadow-xl">
              Contact Us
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
