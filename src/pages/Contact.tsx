import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PhoneIcon, MapPinIcon, ClockIcon, MailIcon } from '../components/Icons';
import Button from '../components/Button';

export default function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    projectType: '',
    contactTime: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/thank-you');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contact Vieira Contracting – Request Your Free Estimate
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Reach out today to discuss your concrete, paving, masonry, or renovation project. We respond to all inquiries within one business day.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Get in Touch</h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <div className="bg-orange-50 p-3 rounded-lg mr-4">
                    <PhoneIcon className="h-6 w-6 text-brand-orange" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">Call Us</h3>
                    <a href="tel:+17323518198" className="text-lg text-brand-orange hover:text-orange-700 font-semibold">
                      (732) 351-8198
                    </a>
                    <p className="text-sm text-slate-600 mt-1">
                      Mon–Fri: 7:30 AM–6:00 PM<br />
                      Sat: 8:00 AM–1:00 PM<br />
                      Sun: Closed
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-orange-50 p-3 rounded-lg mr-4">
                    <MapPinIcon className="h-6 w-6 text-brand-orange" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">Visit Our Office</h3>
                    <p className="text-slate-600">
                      411 Whitehead Ave Suite 1<br />
                      South River, NJ 08882
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-orange-50 p-3 rounded-lg mr-4">
                    <ClockIcon className="h-6 w-6 text-brand-orange" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">Business Hours</h3>
                    <p className="text-slate-600">
                      Monday–Friday: 7:30 AM–6:00 PM<br />
                      Saturday: 8:00 AM–1:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-slate-800 mb-3">What Happens Next?</h3>
                <ol className="space-y-2 text-slate-600">
                  <li className="flex">
                    <span className="font-bold text-brand-orange mr-2">1.</span>
                    We respond within one business day, usually sooner
                  </li>
                  <li className="flex">
                    <span className="font-bold text-brand-orange mr-2">2.</span>
                    We'll ask a few questions to understand your project
                  </li>
                  <li className="flex">
                    <span className="font-bold text-brand-orange mr-2">3.</span>
                    We schedule a free on-site visit at your convenience
                  </li>
                  <li className="flex">
                    <span className="font-bold text-brand-orange mr-2">4.</span>
                    You receive a clear written estimate with no pressure to decide right away
                  </li>
                </ol>
              </div>
            </div>

            <div>
              <div className="bg-slate-50 p-8 rounded-xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Request a Free Estimate</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-slate-700 mb-1">
                      Your Address or City *
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-slate-700 mb-1">
                      Type of Project *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                    >
                      <option value="">Select a project type</option>
                      <option value="concrete">Concrete or Foundation Work</option>
                      <option value="driveway">Driveway or Asphalt Paving</option>
                      <option value="sidewalk">Sidewalk or Curb Work</option>
                      <option value="patio">Patio or Outdoor Space</option>
                      <option value="excavation">Excavation or Site Work</option>
                      <option value="maintenance">Property Maintenance</option>
                      <option value="renovation">Home Renovation or Demolition</option>
                      <option value="other">Other or Not Sure</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contactTime" className="block text-sm font-medium text-slate-700 mb-1">
                      Preferred Contact Time
                    </label>
                    <select
                      id="contactTime"
                      name="contactTime"
                      value={formData.contactTime}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                    >
                      <option value="">Select a time</option>
                      <option value="morning">Morning (8 AM–12 PM)</option>
                      <option value="afternoon">Afternoon (12 PM–5 PM)</option>
                      <option value="evening">Evening (5 PM–7 PM)</option>
                      <option value="anytime">Anytime</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                      Tell Us About Your Project
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                    />
                  </div>

                  <p className="text-xs text-slate-500">
                    We respect your privacy. Your information is only used to respond to your inquiry and will never be shared.
                  </p>

                  <Button type="submit" variant="primary" className="w-full">
                    Send My Request
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            Areas We Serve in Middlesex County
          </h2>
          <p className="text-center text-slate-600 mb-6 max-w-3xl mx-auto">
            Based in South River, NJ, we serve homeowners and businesses throughout Middlesex County including:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-center">
            <div className="text-slate-700">South River</div>
            <div className="text-slate-700">East Brunswick</div>
            <div className="text-slate-700">Sayreville</div>
            <div className="text-slate-700">Old Bridge</div>
            <div className="text-slate-700">Spotswood</div>
            <div className="text-slate-700">North Brunswick</div>
            <div className="text-slate-700">New Brunswick</div>
            <div className="text-slate-700">Highland Park</div>
          </div>
          <div className="text-center mt-6">
            <Button to="/service-areas" variant="outline">
              See All Service Areas
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
