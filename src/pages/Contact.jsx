import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Phone } from 'lucide-react';

import Seo from '../components/Seo';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import LedgerHeading from '../components/LedgerHeading';
import Field from '../components/Field';
import Reveal from '../components/Reveal';
import { SourceNote } from '../components/DraftNotice';

import { routeByPath } from '../data/seo';
import { breadcrumbs } from '../lib/jsonld';
import { business, addressLines } from '../data/site';

const meta = routeByPath('/contact');

const trail = [
  { label: 'Home', to: '/' },
  { label: 'Contact', to: '/contact' },
];

const sections = [
  { id: 'enquiry', ref: '01', label: 'Enquiry form', title: 'Send an enquiry', value: '1 day reply' },
  { id: 'direct', ref: '02', label: 'Direct details', title: 'Or contact us directly', value: 'SG14 2TE' },
];

const ROLES = [
  'RMC / RTM director',
  'Freeholder',
  'Landlord',
  'Homeowner',
  'Other',
];

const SERVICES = ['Block management', 'Maintenance', 'Lettings', 'Not sure'];

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  address: '',
  role: '',
  service: '',
  units: '',
  message: '',
  consent: false,
};

/** Mirrors api/enquiry.js so the two cannot drift. */
function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Enter your name so we know who we are replying to.';
  }

  if (!values.email.trim()) {
    errors.email = 'Enter an email address so we can send the proposal.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'That email address is missing an @ or a domain. Check it and try again.';
  }

  if (values.phone.trim() && !/^[\d\s+()-]{7,}$/.test(values.phone.trim())) {
    errors.phone = 'Use digits, spaces and + only, or leave it blank.';
  }

  if (!values.address.trim()) {
    errors.address = 'Enter the property address or at least the postcode.';
  }

  if (values.service === 'Block management' && values.units) {
    const units = Number(values.units);
    if (!Number.isInteger(units) || units < 1 || units > 1000) {
      errors.units = 'Enter the number of flats in the block as a whole number.';
    }
  }

  if (!values.consent) {
    errors.consent = 'Tick the box to confirm we can use your details to reply.';
  }

  return errors;
}

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

function EnquiryForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const summaryRef = useRef(null);

  const showUnits = values.service === 'Block management';

  const update = (key) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setValues((prev) => ({ ...prev, [key]: value }));
    // Clear a field's error as soon as the person starts fixing it.
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus('idle');
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus('sending');

    // No endpoint configured: validate, confirm, and send nothing. The README
    // explains how to point VITE_FORM_ENDPOINT at a real handler.
    if (!ENDPOINT) {
      setStatus('sent');
      return;
    }

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, units: showUnits ? values.units : '' }),
      });

      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      setStatus('sent');
      setValues(EMPTY);
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="border-t-2 border-verdigris bg-mist p-8" role="status">
        <p className="u-mono-xs flex items-center gap-2 text-verdigris">
          <Check aria-hidden="true" strokeWidth={1.5} className="size-4" />
          Enquiry sent
        </p>
        <h3 className="u-h3 mt-4">Enquiry sent. We will come back to you within one working day.</h3>
        <p className="u-prose mt-4 font-body text-sm leading-relaxed text-slate">
          If it is urgent, call{' '}
          <a href={`tel:${business.phone.href}`} className="font-mono">
            {business.phone.display}
          </a>{' '}
          rather than waiting for the reply.
        </p>
        {!ENDPOINT ? (
          <p className="u-mono-xs mt-6 border-t border-mist-deep pt-5 text-brass-deep">
            Demo mode — no form endpoint configured, so nothing was sent. Set
            VITE_FORM_ENDPOINT to go live.
          </p>
        ) : null}
      </div>
    );
  }

  const errorList = Object.entries(errors).filter(([, message]) => Boolean(message));

  return (
    <form onSubmit={onSubmit} noValidate>
      {/* Error summary. Focused on failed submit so it is announced. */}
      {errorList.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-8 border-l-2 border-danger bg-mist px-5 py-4"
        >
          <p className="u-mono-xs text-danger">
            {errorList.length} {errorList.length === 1 ? 'field needs' : 'fields need'} fixing
          </p>
          <ul className="mt-3 space-y-1.5">
            {errorList.map(([key, message]) => (
              <li key={key}>
                <a href={`#${key}`} className="font-body text-sm text-slate underline">
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {status === 'failed' ? (
        <div role="alert" className="mb-8 border-l-2 border-danger bg-mist px-5 py-4">
          <p className="u-mono-xs text-danger">Enquiry not sent</p>
          <p className="mt-2 font-body text-sm leading-relaxed text-slate">
            The form could not reach our server, so nothing has been received. Your answers are
            still here — press Send enquiry to try again, or call{' '}
            <a href={`tel:${business.phone.href}`} className="font-mono underline">
              {business.phone.display}
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" required error={errors.name}>
          {(props) => (
            <input
              {...props}
              type="text"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={update('name')}
            />
          )}
        </Field>

        <Field id="email" label="Email" required error={errors.email}>
          {(props) => (
            <input
              {...props}
              type="email"
              name="email"
              autoComplete="email"
              value={values.email}
              onChange={update('email')}
            />
          )}
        </Field>

        <Field id="phone" label="Phone" error={errors.phone}>
          {(props) => (
            <input
              {...props}
              type="tel"
              name="phone"
              autoComplete="tel"
              value={values.phone}
              onChange={update('phone')}
            />
          )}
        </Field>

        <Field
          id="address"
          label="Property address or postcode"
          required
          error={errors.address}
          className="sm:col-span-1"
        >
          {(props) => (
            <input
              {...props}
              type="text"
              name="address"
              autoComplete="street-address"
              value={values.address}
              onChange={update('address')}
            />
          )}
        </Field>

        <Field id="role" label="I am a">
          {(props) => (
            <select {...props} name="role" value={values.role} onChange={update('role')}>
              <option value="">Select one</option>
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field id="service" label="Service needed">
          {(props) => (
            <select {...props} name="service" value={values.service} onChange={update('service')}>
              <option value="">Select one</option>
              {SERVICES.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          )}
        </Field>

        {showUnits ? (
          <Field
            id="units"
            label="Number of units"
            hint="How many flats are in the block."
            error={errors.units}
          >
            {(props) => (
              <input
                {...props}
                type="number"
                name="units"
                min="1"
                max="1000"
                step="1"
                value={values.units}
                onChange={update('units')}
              />
            )}
          </Field>
        ) : null}

        <Field id="message" label="Message" className="sm:col-span-2">
          {(props) => (
            <textarea
              {...props}
              name="message"
              rows={5}
              value={values.message}
              onChange={update('message')}
            />
          )}
        </Field>
      </div>

      <div className="mt-7">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={update('consent')}
            aria-invalid={errors.consent ? 'true' : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-1 size-4 shrink-0 accent-[var(--color-verdigris)]"
          />
          <label htmlFor="consent" className="font-body text-sm leading-relaxed text-slate">
            I am happy for ATINA Property Services to use these details to reply to this
            enquiry. See the <Link to="/privacy" className="underline">privacy notice</Link>.
          </label>
        </div>
        {errors.consent ? (
          <p id="consent-error" className="mt-2 font-body text-xs text-danger">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <button type="submit" className="btn btn-primary mt-8 w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending enquiry…' : 'Send enquiry'}
      </button>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <Seo meta={meta} schemas={[breadcrumbs(trail)]} />

      <PageHeader
        trail={trail}
        eyebrow="Contact & request a quote"
        title="Tell us about the building"
        lead="The address, the number of units and what is going wrong is enough to start. We will come and look at it, and the site visit costs you nothing."
      />

      <Section tone="paper" size="md">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <LedgerHeading section={sections[0]} level={2} />
            <div className="mt-10">
              <EnquiryForm />
            </div>
          </div>

          <div className="lg:col-span-5">
            <LedgerHeading section={sections[1]} level={2} />

            <Reveal className="mt-10">
              <Reveal.Item>
                <address className="not-italic">
                  <p className="font-body text-base leading-relaxed text-ink">
                    {addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>

                  <dl className="mt-8">
                    <div className="flex gap-5 border-t border-mist-deep py-4">
                      <dt className="u-mono-xs w-24 shrink-0 pt-1 text-slate">Telephone</dt>
                      <dd>
                        <a
                          href={`tel:${business.phone.href}`}
                          className="font-mono text-base text-ink transition-colors duration-150 hover:text-verdigris"
                        >
                          {business.phone.display}
                        </a>
                      </dd>
                    </div>
                    <div className="flex gap-5 border-t border-mist-deep py-4">
                      <dt className="u-mono-xs w-24 shrink-0 pt-1 text-slate">Mobile</dt>
                      <dd>
                        <a
                          href={`tel:${business.mobile.href}`}
                          className="font-mono text-base text-ink transition-colors duration-150 hover:text-verdigris"
                        >
                          {business.mobile.display}
                        </a>
                      </dd>
                    </div>
                    <div className="flex flex-wrap gap-x-5 border-t border-mist-deep py-4">
                      <dt className="u-mono-xs w-24 shrink-0 pt-1 text-slate">Bookings</dt>
                      <dd>
                        <a
                          href={`mailto:${business.email.bookings}`}
                          className="break-all font-body text-sm text-verdigris underline"
                        >
                          {business.email.bookings}
                        </a>
                      </dd>
                    </div>
                    <div className="flex flex-wrap gap-x-5 border-y border-mist-deep py-4">
                      <dt className="u-mono-xs w-24 shrink-0 pt-1 text-slate">General</dt>
                      <dd>
                        <a
                          href={`mailto:${business.email.general}`}
                          className="break-all font-body text-sm text-verdigris underline"
                        >
                          {business.email.general}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </address>
              </Reveal.Item>

              <Reveal.Item>
                <SourceNote text="[PLACEHOLDER] OPENING_HOURS — client to confirm. Do not guess them." />
                <div className="mt-8 border-l-2 border-brass bg-mist px-5 py-4">
                  <p className="u-mono-xs mb-2 text-brass-deep">
                    {'{{ OPENING_HOURS }}'} — client to confirm
                  </p>
                  <p className="font-body text-sm leading-relaxed text-slate">
                    Not published, because we do not know them. Guessing office hours is a
                    quick way to have someone turn up to a locked door.
                  </p>
                </div>
              </Reveal.Item>

              <Reveal.Item>
                <a
                  href={`tel:${business.phone.href}`}
                  className="btn btn-ghost mt-8 w-full font-mono sm:w-auto"
                >
                  <Phone aria-hidden="true" strokeWidth={1.5} className="size-4" />
                  {business.phone.display}
                </a>
              </Reveal.Item>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
