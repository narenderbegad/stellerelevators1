import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
}

const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    title:
      'Steller Elevators | Home, Commercial, Hospital & Industrial Lifts in Gujarat & India',
    description:
      'Steller Elevators — Vadodara HQ & Pan-India precision elevator company. Gearless MRL Home Lifts, Residential Towers, Hospital Stretcher Lifts, 5-Ton Goods & Automobile Lifts, plus 24/7 Multi-Brand AMC.',
    canonical: 'https://stellerelevators.in/',
  },
  '/services': {
    title:
      'Elevator Solutions | Home, Residential, Hospital, Goods, Car & Platform Lifts — Steller Elevators',
    description:
      'Explore all 8 BIS IS 14665 compliant elevator systems by Steller Elevators: Home Lifts, Residential Towers, Hospital Stretcher, Goods, Automobile, Mast, Kitchen Dumbwaiter & Platform Lifts.',
    canonical: 'https://stellerelevators.in/services',
  },
  '/technologies': {
    title:
      'MRL Gearless, Machine Room & Hydraulic Elevator Technologies | Steller Elevators',
    description:
      'Compare Gearless PMSM MRL, Machine Room Traction, and Electro-Hydraulic elevator drive systems, pit depths, overhead clearances, and ARD safety features with our Architect Drive Advisor.',
    canonical: 'https://stellerelevators.in/technologies',
  },
  '/amc': {
    title:
      '24/7 Multi-Brand Elevator AMC & Lift Modernization (4-Hr SLA) | Steller Elevators',
    description:
      'Reliable elevator maintenance & modernization across Vadodara, Ahmedabad, Surat & Gujarat. 4-hour breakdown SLA for KONE, Otis, Schindler, Johnson & regional lifts. Book a free 28-point safety audit.',
    canonical: 'https://stellerelevators.in/amc',
  },
  '/about': {
    title:
      'About Steller Elevators | Partners Sanjay Thakarda & Nikhil Vasava — Est. 2014',
    description:
      'Meet Steller Elevators Managing Partners Sanjay C. Thakarda & Nikhil M. Vasava. Over 12 years and 650+ safe elevator installations across Vadodara, Gujarat & India.',
    canonical: 'https://stellerelevators.in/about',
  },
  '/contact': {
    title:
      'Book Free Site Survey & Lift Quote | Steller Elevators Vadodara (Waghodia Road)',
    description:
      'Request an elevator quotation, CAD shaft drawing, or AMC inspection directly from Steller Elevators Partners (+91 76987 82971 / +91 97275 48689) at Waghodia Road, Vadodara.',
    canonical: 'https://stellerelevators.in/contact',
  },
};

function upsertMeta(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrVal);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
    document.title = meta.title;

    upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', meta.canonical);
  }, [pathname]);

  return null;
}
