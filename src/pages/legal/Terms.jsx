import LegalPage from '../../components/LegalPage';
import { routeByPath } from '../../data/seo';

const meta = routeByPath('/terms');

const blocks = [
  {
    heading: 'About these terms',
    paragraphs: [
      'These terms cover your use of this website. They do not cover the services we provide. If we manage a block for you, or carry out maintenance work, a separate written agreement governs that, and where the two differ the agreement wins.',
      'Using the site means you accept these terms. If you do not, please do not use it.',
    ],
  },
  {
    heading: 'What the information here is for',
    paragraphs: [
      'The pages on this site describe the services we offer in general terms. They are written to help you decide whether to contact us. They are not advice about your building, your lease or your legal obligations, and they are not an offer capable of acceptance.',
      'Where we describe statutory requirements — compliance frequencies, Section 20 consultation, landlord duties — we have set out the usual position. The position for your building depends on the building, its age, its plant and the wording of the lease. Do not act on the general description without checking it against your own circumstances.',
      'Nothing on this site is a quotation. Fees are quoted per building, in writing, after a site visit.',
    ],
  },
  {
    heading: 'Keeping it accurate',
    paragraphs: [
      'We take care to keep the site accurate and current, but we do not warrant that it is free of error or that it is complete. Legislation and guidance change, and there may be a period during which a page has not caught up.',
      'Tell us if you find something wrong and we will correct it.',
    ],
  },
  {
    heading: 'Availability',
    paragraphs: [
      'We do not guarantee that the site will always be available or uninterrupted. We may suspend, withdraw or change any part of it without notice.',
    ],
  },
  {
    heading: 'Our liability',
    paragraphs: [
      'To the extent the law allows, we exclude liability for loss arising from use of, or reliance on, the content of this site. Nothing here limits liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot lawfully be limited.',
    ],
  },
  {
    heading: 'Content and links',
    paragraphs: [
      'The text, images and design of this site belong to us or are used with permission, and may not be reproduced commercially without our agreement. You are welcome to link to the site.',
      'Where we link out to another site, we do not control it and are not responsible for its content.',
    ],
  },
  {
    heading: 'Governing law',
    paragraphs: [
      'These terms are governed by the law of England and Wales, and the courts of England and Wales have exclusive jurisdiction.',
    ],
  },
];

export default function Terms() {
  return (
    <LegalPage
      meta={meta}
      title="Terms of use"
      updated="Draft, pending review"
      lead="The terms on which you may use this website, and the limits of what the information published here is intended to do."
      blocks={blocks}
    />
  );
}
