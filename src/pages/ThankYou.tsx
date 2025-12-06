import { CheckCircleIcon } from '../components/Icons';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

export default function ThankYou() {
  return (
    <div className="pt-20 min-h-screen bg-slate-50 flex items-center">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircleIcon className="h-12 w-12 text-green-600" />
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Thank You for Your Request!
            </h1>

            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              We've received your estimate request and appreciate your interest in working with Vieira Contracting.
            </p>

            <div className="bg-orange-50 border-l-4 border-brand-orange p-6 rounded-r-lg mb-8 text-left">
              <h2 className="font-bold text-slate-800 mb-3">What Happens Next?</h2>
              <ol className="space-y-2 text-slate-700">
                <li className="flex">
                  <span className="font-bold text-brand-orange mr-2">1.</span>
                  We'll review your request and respond within one business day
                </li>
                <li className="flex">
                  <span className="font-bold text-brand-orange mr-2">2.</span>
                  We'll call or email to discuss your project and schedule a site visit
                </li>
                <li className="flex">
                  <span className="font-bold text-brand-orange mr-2">3.</span>
                  We'll visit your property at a convenient time for you
                </li>
                <li className="flex">
                  <span className="font-bold text-brand-orange mr-2">4.</span>
                  You'll receive a detailed written estimate with no obligation
                </li>
              </ol>
            </div>

            <div className="mb-8">
              <p className="text-slate-600 mb-4">
                Need to reach us sooner?
              </p>
              <a
                href="tel:+17323518198"
                className="text-2xl font-bold text-brand-orange hover:text-orange-700 transition-colors"
              >
                (732) 351-8198
              </a>
              <p className="text-sm text-slate-500 mt-2">
                Monday–Friday: 7:30 AM–6:00 PM<br />
                Saturday: 8:00 AM–1:00 PM
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button to="/" variant="primary">
                Return to Home
              </Button>
              <Button to="/services" variant="outline">
                View Our Services
              </Button>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-500">
                In the meantime, explore our{' '}
                <Link to="/projects" className="text-brand-orange hover:text-orange-700 underline">
                  recent projects
                </Link>
                {' '}or read{' '}
                <Link to="/reviews" className="text-brand-orange hover:text-orange-700 underline">
                  customer reviews
                </Link>
                {' '}to learn more about our work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
