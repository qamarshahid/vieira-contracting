import { useState, useEffect } from 'react';
import Button from '../components/Button';
import { fetchGoogleReviews, type Review } from '../services/googleReviews';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fallback reviews if Google API is not configured or fails
  const fallbackReviews: Review[] = [
    {
      name: 'Robert and Susan M.',
      location: 'East Brunswick, NJ',
      project: 'Concrete Driveway and Patio Installation',
      rating: 5,
      text: 'We hired Vieira Contracting to replace our cracked driveway and install a small patio in the backyard. The crew was professional, punctual, and did excellent work. They cleaned up every day and finished right on schedule. We couldn\'t be happier with the results.',
    },
    {
      name: 'Linda R.',
      location: 'Sayreville, NJ',
      project: 'Sidewalk Leveling and Repair',
      rating: 5,
      text: 'Our sidewalk had settled and become a tripping hazard. Vieira Contracting came out, gave us a fair estimate, and completed the repair quickly. The new sections match the rest of the sidewalk perfectly. Great service and quality work.',
    },
    {
      name: 'James P.',
      location: 'Old Bridge, NJ',
      project: 'Foundation Repair and Property Maintenance',
      rating: 5,
      text: 'I manage several rental properties in Middlesex County and I\'ve used Vieira Contracting for foundation repairs, driveway work, and general maintenance. They\'re reliable, honest, and do quality work. I recommend them to other property owners all the time.',
    },
    {
      name: 'Maria and Carlos S.',
      location: 'South River, NJ',
      project: 'Custom Stamped Concrete Patio',
      rating: 5,
      text: 'We wanted a patio where we could relax and entertain guests. Vieira Contracting listened to our ideas, made helpful suggestions, and built a beautiful stamped concrete patio that exceeded our expectations. The crew was respectful, and the jobsite was always clean. Highly recommend.',
    },
    {
      name: 'David K.',
      location: 'New Brunswick, NJ',
      project: 'Commercial Asphalt Driveway',
      rating: 5,
      text: 'Needed a new asphalt driveway for our commercial property. Vieira Contracting handled everything from permits to the final seal coat. The work was done efficiently with minimal disruption to our business. Very professional.',
    },
    {
      name: 'Jennifer L.',
      location: 'Spotswood, NJ',
      project: 'Demolition and Foundation Work',
      rating: 5,
      text: 'The team at Vieira Contracting demolished our old detached garage and poured a new foundation for a replacement structure. They were careful, thorough, and left the site ready for the next phase. I appreciated their communication and cleanup.',
    },
    {
      name: 'Michael T.',
      location: 'Highland Park, NJ',
      project: 'Excavation and Drainage Solutions',
      rating: 5,
      text: 'We had water pooling near our foundation every time it rained. Vieira Contracting assessed the problem, recommended regrading and a small retaining wall, and solved the drainage issue completely. No more water problems, and the work looks great.',
    },
    {
      name: 'Patricia D.',
      location: 'South River, NJ',
      project: 'Curb and Sidewalk Installation',
      rating: 5,
      text: 'Fair price, quality work, and finished on time. That\'s exactly what we got from Vieira Contracting. We\'ve recommended them to several neighbors already.',
    },
    {
      name: 'Thomas and Angela B.',
      location: 'East Brunswick, NJ',
      project: 'Patio and Outdoor Steps',
      rating: 5,
      text: 'Vieira Contracting built our backyard patio and connecting steps. The work is beautiful and functional. They showed up when they said they would and kept us informed throughout the project.',
    },
    {
      name: 'Steven R.',
      location: 'Sayreville, NJ',
      project: 'Concrete Driveway Replacement',
      rating: 5,
      text: 'Our old driveway was cracked and uneven. Vieira Contracting removed it and installed a new concrete driveway with proper drainage. The crew was friendly and respectful. Very happy with the final result.',
    },
    {
      name: 'Karen M.',
      location: 'Old Bridge, NJ',
      project: 'Foundation and Basement Waterproofing',
      rating: 5,
      text: 'We had water issues in our basement for years. Vieira Contracting did foundation work and waterproofing that finally solved the problem. Professional, knowledgeable, and fair pricing.',
    },
    {
      name: 'Daniel P.',
      location: 'South River, NJ',
      project: 'Property Maintenance and Repairs',
      rating: 5,
      text: 'I use Vieira Contracting for ongoing maintenance on my rental property. They respond quickly, do good work, and charge fair prices. It\'s nice to have a contractor I can trust.',
    },
  ];

  useEffect(() => {
    const loadReviews = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Try to fetch from Google first
        const googleReviews = await fetchGoogleReviews();
        
        if (googleReviews.length > 0) {
          setReviews(googleReviews);
        } else {
          // Fallback to hardcoded reviews if Google API not configured
          setReviews(fallbackReviews);
        }
      } catch (err) {
        console.error('Error loading reviews:', err);
        setError('Failed to load reviews. Showing sample reviews.');
        setReviews(fallbackReviews);
      } finally {
        setLoading(false);
      }
    };

    loadReviews();
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Customer Reviews and Testimonials for Vieira Contracting
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Our reputation is built on satisfied customers throughout South River, East Brunswick, Sayreville, Old Bridge, and Middlesex County. Read what homeowners and property owners say about working with Vieira Contracting.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-brand-orange border-t-transparent"></div>
              <p className="mt-4 text-slate-600">Loading reviews...</p>
            </div>
          ) : error ? (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6 max-w-2xl mx-auto">
              <p className="text-orange-800 text-sm">{error}</p>
            </div>
          ) : null}
          
          {reviews.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {reviews.map((review, idx) => (
                <div key={idx} className="bg-slate-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-3">
                    {review.photoUrl && (
                      <img 
                        src={review.photoUrl} 
                        alt={review.name}
                        className="w-10 h-10 rounded-full mr-3 object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex mb-1">
                        {[...Array(5)].map((_, i) => (
                          <span 
                            key={i} 
                            className={i < review.rating ? 'text-brand-orange text-xl' : 'text-slate-300 text-xl'}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-700 mb-4 leading-relaxed italic">
                    "{review.text}"
                  </p>
                  <div className="border-t border-slate-200 pt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-slate-800">{review.name}</p>
                        {review.location && (
                          <p className="text-sm text-slate-600">{review.location}</p>
                        )}
                        {review.project && (
                          <p className="text-xs text-slate-500 mt-1">{review.project}</p>
                        )}
                        {review.date && (
                          <p className="text-xs text-slate-500 mt-1">{review.date}</p>
                        )}
                      </div>
                      {review.profileUrl && (
                        <a 
                          href={review.profileUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-brand-orange hover:text-orange-700 text-sm"
                        >
                          View on Google →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Leave Us a Review</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            We appreciate your feedback. If Vieira Contracting worked on your property, please consider leaving a review on Google or telling your friends and neighbors about your experience.
          </p>
          <Button href="https://www.google.com/search?q=vieira+contracting+south+river+nj" variant="primary">
            Leave a Google Review
          </Button>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-brand-orange to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join Our List of Satisfied Customers in Middlesex County
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience the quality workmanship and professional service that our customers appreciate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/contact" className="text-lg bg-white text-brand-orange hover:bg-orange-50 shadow-lg hover:shadow-xl">
              Request Your Free Estimate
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
