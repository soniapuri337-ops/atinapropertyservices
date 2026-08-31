import LegalPage from '../../components/LegalPage';
import { routeByPath } from '../../data/seo';

const meta = routeByPath('/privacy');

const blocks = [
  {
    heading: 'Who controls your data',
    paragraphs: [
      'ATINA Property Services Ltd is the data controller for personal data collected through this website. That means we decide what is collected and why, and we are responsible for looking after it.',
    ],
  },
  {
    heading: 'What we collect',
    paragraphs: ['Only what you give us, and only through the enquiry form or by contacting us directly:'],
    list: [
      'Your name, so we know who we are replying to',
      'Your email address and, if you give one, your phone number',
      'The property address or postcode the enquiry is about',
      'Whether you are a director, freeholder, landlord or homeowner, and which service you need',
      'The number of units, where the enquiry concerns a block',
      'Anything you choose to write in the message field',
    ],
  },
  {
    heading: 'Why we use it, and our lawful basis',
    paragraphs: [
      'We use these details to answer your enquiry, to arrange a site visit, and to prepare a fee proposal. The lawful basis is legitimate interests under Article 6(1)(f) of the UK GDPR: you have approached us about a service, and replying to you is the obvious and expected use of what you sent.',
      'If we go on to manage a building or a property for you, a separate agreement will cover the data processing involved in that work, and this notice will no longer be the relevant one.',
      'We do not use your details for marketing, we do not add you to a mailing list, and we do not sell or share them with anyone for their own purposes.',
    ],
  },
  {
    heading: 'How long we keep it',
    paragraphs: [
      'Enquiries that do not lead to work are deleted after twelve months. Enquiries that do become a client relationship are kept for as long as we act for you, and then for six years afterwards, which is the period during which a claim relating to the work could still be brought.',
    ],
  },
  {
    heading: 'Who else sees it',
    paragraphs: [
      'The website is hosted by a third-party hosting provider, and enquiry submissions pass through a form-handling service and an email provider on their way to us. Those companies process the data on our instructions only, under a written agreement, and cannot use it for anything of their own.',
      'We will disclose personal data to anyone else only where the law requires it.',
    ],
  },
  {
    heading: 'Your rights',
    paragraphs: ['Under UK GDPR you can ask us to:'],
    list: [
      'Give you a copy of the personal data we hold about you',
      'Correct anything that is wrong',
      'Delete it, where we have no continuing reason to keep it',
      'Restrict or object to how we are using it',
      'Provide it in a portable format',
    ],
  },
  {
    heading: 'Complaints',
    paragraphs: [
      'Tell us first and we will try to put it right. If you are not satisfied you can complain to the Information Commissioner’s Office at ico.org.uk, or by calling their helpline. Complaining to us first does not affect your right to go to the ICO.',
    ],
  },
  {
    heading: 'Changes to this notice',
    paragraphs: [
      'If we change how we handle personal data we will update this page and change the review date at the top of it.',
    ],
  },
];

export default function Privacy() {
  return (
    <LegalPage
      meta={meta}
      title="Privacy notice"
      updated="Draft, pending review"
      lead="What we collect through this website, why we collect it, how long we keep it, and what you can ask us to do about it."
      blocks={blocks}
    />
  );
}
