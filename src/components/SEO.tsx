import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: string;
  noindex?: boolean;
}

export default function SEO({
  title = 'Vieira Contracting LLC - Expert Construction Services in New Jersey, New York & Pennsylvania',
  description = 'Professional construction and contracting services including concrete foundations, driveways, patios, renovations, and more. Serving New Jersey, New York, and Pennsylvania. Free estimates available.',
  keywords = 'construction, contractor, concrete, foundations, driveways, patios, renovations, New Jersey, New York, Pennsylvania, South River NJ, construction services',
  image = '/vieira-logo.svg',
  type = 'website',
  noindex = false,
}: SEOProps) {
  const location = useLocation();
  // Use GitHub Pages URL for development, production URL for live site
  const isGitHubPages = typeof window !== 'undefined' && window.location.hostname.includes('github.io');
  const baseUrl = isGitHubPages
    ? `https://${window.location.hostname}${window.location.pathname.split('/').slice(0, -1).join('/')}`
    : 'https://vieiracontracting.com';
  // For HashRouter, remove the hash from pathname
  const pathname = location.pathname || '/';
  const canonicalUrl = `${baseUrl}${pathname}`;

  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Basic SEO meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('robots', noindex ? 'noindex,nofollow' : 'index,follow');
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes');

    // Open Graph tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', image.startsWith('http') ? image : `https://vieiracontracting.com${image}`, true);
    updateMetaTag('og:url', canonicalUrl, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:site_name', 'Vieira Contracting LLC', true);

    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', image.startsWith('http') ? image : `https://vieiracontracting.com${image}`);

    // Additional meta tags
    updateMetaTag('author', 'Vieira Contracting LLC');
    updateMetaTag('theme-color', '#FF6B35');

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Structured Data - Local Business
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'ContractorService',
      'name': 'Vieira Contracting LLC',
      'image': `https://vieiracontracting.com${image}`,
      'description': description,
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '411 Whitehead Ave Suite 1',
        'addressLocality': 'South River',
        'addressRegion': 'NJ',
        'postalCode': '08882',
        'addressCountry': 'US'
      },
      'telephone': '+17323518198',
      'priceRange': '$$',
      'areaServed': [
        {
          '@type': 'State',
          'name': 'New Jersey'
        },
        {
          '@type': 'State',
          'name': 'New York'
        },
        {
          '@type': 'State',
          'name': 'Pennsylvania'
        }
      ],
      'openingHoursSpecification': [
        {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          'opens': '07:30',
          'closes': '18:00'
        },
        {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': 'Saturday',
          'opens': '08:00',
          'closes': '13:00'
        }
      ],
      'serviceType': [
        'Concrete Foundations',
        'Driveways & Asphalt',
        'Sidewalks & Curbs',
        'Patios & Outdoor Living',
        'Home Renovations',
        'Property Maintenance'
      ]
    };

    // Remove old structured data script
    const oldScript = document.querySelector('script[type="application/ld+json"]');
    if (oldScript) {
      oldScript.remove();
    }

    // Add new structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);
  }, [title, description, keywords, image, type, noindex, canonicalUrl]);

  return null;
}
