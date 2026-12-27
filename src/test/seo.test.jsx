import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import App from '../App.jsx';

const siteUrl = 'https://kadam-shah-cricket-portfolio.vercel.app';

const routes = [
  ['/', 'Kadam Shah', 'Kadam Shah | Cricketer, Coach in Development & Cricket Entrepreneur'],
  ['/about', 'About Kadam Shah', 'About Kadam Shah | Cricket and Professional Journey'],
  ['/playing-career', 'Cricket Journey', 'Playing Career | Kadam Shah Cricket Portfolio'],
  ['/achievements', 'Achievements & Recognition', 'Cricket Awards and Achievements | Kadam Shah'],
  ['/coaching', 'Coaching & Academy Journey', 'Cricket Coaching and Academy Experience | Kadam Shah'],
  ['/cricket-industry', 'Cricket Industry & Entrepreneurship', 'Cricket Industry and Entrepreneurship | Kadam Shah'],
  ['/it-experience', 'IT Experience', 'IT Experience and Professional Skills | Kadam Shah'],
  ['/contact', 'Have a Conversation', 'Contact Kadam Shah | Cricket and Sports Collaboration'],
];

describe('search metadata and page semantics', () => {
  it.each(routes)('sets a unique title, description and canonical URL for %s', async (path, heading, title) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { name: heading, exact: true, level: 1 })).toBeTruthy();
    await waitFor(() => expect(document.title).toBe(title));
    expect(document.querySelector('meta[name="description"]')?.content.length).toBeGreaterThan(40);
    expect(document.querySelector('link[rel="canonical"]')?.href).toBe(`${siteUrl}${path}`);
    expect(document.querySelector('meta[property="og:url"]')?.content).toBe(`${siteUrl}${path}`);
  });

  it('marks unknown routes as noindex and removes the homepage canonical', async () => {
    render(
      <MemoryRouter initialEntries={['/unknown-route']}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { name: 'Page Not Found', level: 1 })).toBeTruthy();
    await waitFor(() => expect(document.title).toBe('Page Not Found | Kadam Shah Cricket Portfolio'));
    expect(document.querySelector('meta[name="robots"]')?.content).toBe('noindex,follow');
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it('provides valid Person, WebSite and ProfilePage JSON-LD for confirmed public information', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    const [, json] = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) ?? [];
    expect(json).toBeTruthy();

    const structuredData = JSON.parse(json);
    const entities = structuredData['@graph'];
    expect(entities.map((entity) => entity['@type'])).toEqual(['WebSite', 'ProfilePage', 'Person']);

    const person = entities.find((entity) => entity['@type'] === 'Person');
    expect(person.name).toBe('Kadam Shah');
    expect(person.sameAs).toEqual(['https://www.linkedin.com/in/kadamshahh/']);
    expect(person.url).toBe(`${siteUrl}/about`);
    expect(html).toContain(`${siteUrl}/images/kadam-shah-about-share.jpg`);
    expect(html).toContain('<meta property="og:image:type" content="image/jpeg" />');
  });
});
