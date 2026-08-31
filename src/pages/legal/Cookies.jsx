import LegalPage from '../../components/LegalPage';
import { routeByPath } from '../../data/seo';

const meta = routeByPath('/cookies');

const blocks = [
  {
    heading: 'The short version',
    paragraphs: [
      'This website sets no cookies of its own, and no advertising, analytics or third-party tracking cookies. There is no consent banner because there is nothing to consent to.',
    ],
  },
  {
    heading: 'What that means',
    paragraphs: [
      'A cookie is a small file a website asks your browser to store so it can recognise you on a later visit. The law requires your consent before a site stores anything on your device that is not strictly necessary for a service you asked for.',
      'We do not need that consent because we do not store anything. The site is a set of static pages: no login, no basket, no session to remember, and no profile being built.',
    ],
  },
  {
    heading: 'What your browser does anyway',
    paragraphs: [
      'Your browser will cache the pages, images and fonts so the site loads faster next time. That is your browser managing its own storage, not us tracking you, and clearing your browsing data removes it.',
      'Fonts are served from this site rather than from a third-party font service, so loading a page does not tell any other company that you visited.',
    ],
  },
  {
    heading: 'If that changes',
    paragraphs: [
      'If analytics are added later, this page will be updated first and a consent mechanism will be in place before anything is set. Anything non-essential would be off until you actively agreed to it.',
    ],
  },
];

export default function Cookies() {
  return (
    <LegalPage
      meta={meta}
      title="Cookie notice"
      updated="Draft, pending review"
      lead="This site sets no cookies and runs no third-party tracking. This page explains what that means and what your browser stores regardless."
      blocks={blocks}
    />
  );
}
