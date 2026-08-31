import LegalPage from '../../components/LegalPage';
import { routeByPath } from '../../data/seo';

const meta = routeByPath('/accessibility');

const blocks = [
  {
    heading: 'What we are aiming at',
    paragraphs: [
      'This site is built to meet the Web Content Accessibility Guidelines 2.2 at level AA. That is the standard UK public bodies are held to, and it is a reasonable bar for anyone else.',
    ],
  },
  {
    heading: 'What that means in practice',
    list: [
      'Every text and background pairing has been checked with a calculated contrast ratio, not by eye. Body text on the page ground measures 15.3:1 and the muted secondary text 7.5:1, both above the 4.5:1 the standard requires.',
      'The brass used for hairlines and rules measures 2.9:1 on the page ground, so it fails as text. It is used as decoration only and never carries a word.',
      'Every part of the site can be operated from a keyboard, and the focus indicator is a 2px outline with a 2px offset. It is never removed.',
      'A skip-to-content link is the first thing a keyboard user reaches on every page.',
      'Headings run in order, one h1 per page, and the page is divided into landmark regions.',
      'The FAQ accordions are real buttons with aria-expanded, not clickable divs.',
      'Form fields have real labels, and errors are tied to their field so a screen reader announces them.',
      'Images carry meaningful alternative text, or are marked as decorative where they carry no information.',
      'Tables of compliance data are marked up as tables with row and column headers.',
      'If your device is set to reduce motion, every animation on the site is switched off rather than merely shortened.',
      'The layout works from 360px upward and reflows without horizontal scrolling.',
    ],
  },
  {
    heading: 'Where it currently falls short',
    paragraphs: [
      'We would rather tell you than let you find out. Two things are outstanding on this build:',
    ],
    list: [
      'The photography is placeholder artwork. Alternative text is written for each slot in the image brief, but it describes the intended photograph rather than the image currently in place. This is corrected when real photographs are supplied.',
      'The site has been tested with automated tooling and by keyboard. It has not yet been tested with a screen reader by someone who uses one daily, which is the only test that really settles the question.',
    ],
  },
  {
    heading: 'Telling us about a problem',
    paragraphs: [
      'If something on this site is difficult or impossible for you to use, tell us what you were trying to do and what got in the way. Email or phone are both fine, and the contact details are below.',
      'We will reply within one working day and tell you either how to get what you needed another way, or when the barrier will be fixed. If you need any information on this site in a different format, ask and we will provide it.',
    ],
  },
];

export default function Accessibility() {
  return (
    <LegalPage
      meta={meta}
      title="Accessibility statement"
      updated="Draft, pending review"
      lead="How this site is built to meet WCAG 2.2 AA, what has been tested, the two places it currently falls short, and how to tell us about a barrier."
      blocks={blocks}
    />
  );
}
