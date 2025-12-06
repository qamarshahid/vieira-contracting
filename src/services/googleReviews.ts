// Google Reviews Service
// You'll need to get your Google Place ID from: https://developers.google.com/maps/documentation/places/web-service/place-id
// And set up a Google Cloud project with Places API enabled

interface GoogleReview {
  author_name: string;
  author_url?: string;
  language?: string;
  profile_photo_url?: string;
  rating: number;
  relative_time_description: string;
  text: string;
  time: number;
}

interface GooglePlaceResponse {
  result?: {
    reviews?: GoogleReview[];
    rating?: number;
    user_ratings_total?: number;
  };
  error_message?: string;
}

// Replace this with your actual Google Place ID
// Find it here: https://developers.google.com/maps/documentation/places/web-service/place-id
const GOOGLE_PLACE_ID = import.meta.env.VITE_GOOGLE_PLACE_ID || '';

// You'll need to set up a backend proxy or use a serverless function
// to avoid exposing your API key. For now, this is a placeholder.
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY || '';

export interface Review {
  name: string;
  location?: string;
  project?: string;
  rating: number;
  text: string;
  date?: string;
  photoUrl?: string;
  profileUrl?: string;
}

// Fetch reviews from Google Places API
export async function fetchGoogleReviews(): Promise<Review[]> {
  if (!GOOGLE_PLACE_ID || !GOOGLE_API_KEY) {
    console.warn('Google Place ID or API Key not configured. Using fallback reviews.');
    return [];
  }

  try {
    // Note: In production, this should call your backend API, not the Google API directly
    // to protect your API key
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${GOOGLE_PLACE_ID}&fields=reviews,rating,user_ratings_total&key=${GOOGLE_API_KEY}`
    );

    const data: GooglePlaceResponse = await response.json();

    if (data.error_message) {
      console.error('Google Places API Error:', data.error_message);
      return [];
    }

    if (data.result?.reviews) {
      return data.result.reviews.map((review) => ({
        name: review.author_name,
        rating: review.rating,
        text: review.text,
        date: review.relative_time_description,
        photoUrl: review.profile_photo_url,
        profileUrl: review.author_url,
      }));
    }

    return [];
  } catch (error) {
    console.error('Error fetching Google reviews:', error);
    return [];
  }
}

// Alternative: Fetch via backend proxy (recommended)
export async function fetchGoogleReviewsViaProxy(): Promise<Review[]> {
  try {
    const response = await fetch('/api/google-reviews'); // Your backend endpoint
    if (!response.ok) {
      throw new Error('Failed to fetch reviews');
    }
    const data = await response.json();
    return data.reviews || [];
  } catch (error) {
    console.error('Error fetching reviews via proxy:', error);
    return [];
  }
}

