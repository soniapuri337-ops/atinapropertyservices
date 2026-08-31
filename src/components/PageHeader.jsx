import Breadcrumb from './Breadcrumb';
import Reveal from './Reveal';
import { Container } from './Section';

/**
 * Interior page opener.
 *
 * Deliberately quiet: a breadcrumb, a mono eyebrow, the h1, and a lead
 * paragraph on the paper ground. The homepage gets the only full-bleed
 * image opener on the site, so interior pages do not compete with it.
 */
export default function PageHeader({ eyebrow, title, lead, trail, aside }) {
  return (
    <header className="bg-paper pt-28 lg:pt-36">
      <Container className="pb-14 lg:pb-20">
        {trail ? <Breadcrumb trail={trail} /> : null}

        <Reveal className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16" stagger={0.05}>
          <Reveal.Item className="lg:col-span-7">
            {eyebrow ? <p className="u-mono-xs mb-5 text-brass-deep">{eyebrow}</p> : null}
            <h1 className="u-h1 max-w-[18ch]">{title}</h1>
          </Reveal.Item>

          <Reveal.Item className="lg:col-span-5 lg:pt-3">
            {lead ? <p className="u-lead u-prose">{lead}</p> : null}
            {aside}
          </Reveal.Item>
        </Reveal>
      </Container>
    </header>
  );
}
