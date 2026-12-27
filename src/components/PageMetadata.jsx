import { useEffect } from 'react';
import { useLocation } from 'react-router';

const siteUrl = 'https://kadam-shah-cricket-portfolio.vercel.app';

const pageMetadata = {
  '/': {
    title: 'Kadam Shah | Cricketer, Coach in Development & Cricket Entrepreneur',
    description:
      'Explore Kadam Shah’s cricket playing career, coaching and academy experience, cricket industry initiatives, and complementary IT background.',
  },
  '/about': {
    title: 'About Kadam Shah | Cricket and Professional Journey',
    description:
      'Learn about Kadam Shah’s cricket journey since 2002, playing profile, coaches and mentors, IT experience, and current professional interests.',
  },
  '/playing-career': {
    title: 'Playing Career | Kadam Shah Cricket Portfolio',
    description:
      'Review Kadam Shah’s cricket profile and career milestones, including district and university representation, selection trials, and 2011 World Cup net-bowling duties.',
  },
  '/achievements': {
    title: 'Cricket Awards and Achievements | Kadam Shah',
    description:
      'See Kadam Shah’s CBCA Highest Run Scorer Award for 2010–2011 and Highest Wicket Taker Award for 2012–2013.',
  },
  '/coaching': {
    title: 'Cricket Coaching and Academy Experience | Kadam Shah',
    description:
      'Explore Kadam Shah’s practical cricket coaching and academy management experience, alongside his professional coaching and sports management learning.',
  },
  '/cricket-industry': {
    title: 'Cricket Industry and Entrepreneurship | Kadam Shah',
    description:
      'Learn about Kadam Shah’s previous Sportsgood venture, KhelXI Sports development initiative, and interests across cricket business and sports technology.',
  },
  '/it-experience': {
    title: 'IT Experience and Professional Skills | Kadam Shah',
    description:
      'Review Kadam Shah’s IT career in project management, Scrum, quality assurance and SEO, plus his certifications, education, and transferable capabilities.',
  },
  '/contact': {
    title: 'Contact Kadam Shah | Cricket and Sports Collaboration',
    description:
      'Contact Kadam Shah by email or LinkedIn about cricket coaching, academy operations, sports management, cricket business, or sports technology partnerships.',
  },
};

function setMeta(selector, attribute, key, value) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement(selector.startsWith('meta') ? 'meta' : 'link');
    document.head.append(element);
  }

  element.setAttribute(attribute, key);
  element.setAttribute('content', value);
}

function PageMetadata() {
  const { pathname } = useLocation();
  const pagePath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';

  useEffect(() => {
    const page = pageMetadata[pagePath];
    const isNotFound = !page;
    const metadata = page ?? {
      title: 'Page Not Found | Kadam Shah Cricket Portfolio',
      description: 'The requested page was not found on Kadam Shah’s cricket portfolio.',
    };

    document.title = metadata.title;
    setMeta('meta[name="description"]', 'name', 'description', metadata.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', metadata.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', metadata.description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', metadata.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metadata.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (isNotFound) {
      canonical?.remove();
      setMeta('meta[name="robots"]', 'name', 'robots', 'noindex,follow');
      return;
    }

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = `${siteUrl}${pagePath}`;
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical.href);

    document.head.querySelector('meta[name="robots"]')?.remove();
  }, [pagePath]);

  return null;
}

export default PageMetadata;
