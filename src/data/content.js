/**
 * Page content.
 *
 * IMPORTANT: with the single exception of the verified positioning line and
 * the contact details (which live in site.js), EVERY string in this file is
 * [DRAFT]. It is plausible and industry-accurate. It is not fact, and the
 * client has not approved it.
 *
 * Each exported block carries a `draft: true` marker so it is greppable, and
 * every claim in here is itemised in CONTENT-TO-APPROVE.md at the repo root.
 *
 * Nothing in this file may assert: a testimonial, a named client, a review
 * score, an award, membership of ARMA / RICS / TPO / Propertymark, an
 * insurance figure, a staff count, or a years-in-business number other than
 * the verified "over 30 years".
 */

/* ============================================================
   HOME
   ============================================================ */

export const heroLedger = [
  { value: '30+', label: 'Years in property' },
  { value: 'RMC / RTM', label: 'Block & estate management' },
  { value: 'Fixed', label: 'Low management fees' },
  { value: '01992 93 98 99', label: 'Hertford office' },
];

export const homeServices = [
  {
    ref: 'S-01',
    to: '/block-management',
    title: 'Block & Estate Management',
    image: '/images/services/service-block-management.svg',
    alt: 'Frontage of a residential block with communal grounds',
    definition:
      'Day-to-day running of residential blocks and estates for RMCs, RTM companies and freeholders.',
    proofs: [
      'Service-charge budgets and accounts',
      'Compliance calendar and certificates',
      'Contractors instructed and checked',
    ],
    draft: true,
  },
  {
    ref: 'S-02',
    to: '/property-maintenance',
    title: 'Property Maintenance',
    image: '/images/services/service-property-maintenance.svg',
    alt: 'Ladder against an exterior wall during maintenance work',
    definition: 'Reactive repairs and planned works for communal areas and private homes.',
    proofs: [
      'Repairs, roofline and drainage',
      'Communal cleaning and grounds',
      'Decorating and void works',
    ],
    draft: true,
  },
  {
    ref: 'S-03',
    to: '/lettings-management',
    title: 'Landlord & Lettings Management',
    image: '/images/services/service-lettings-management.svg',
    alt: 'Empty, freshly cleaned rental flat interior',
    definition: 'Letting and looking after single properties and small portfolios.',
    proofs: ['Tenant find and referencing', 'Rent collection', 'Inspections and safety certificates'],
    draft: true,
  },
];

export const whyProse = [
  'Most people find us after a bad year with a large managing agent. The complaint is usually the same one: nobody answers, the service charge went up, and no one can explain what it bought.',
  'We are small on purpose. You get a named manager, a written schedule of what we do, and a fee that does not move without you agreeing to it first.',
];

export const whyRows = [
  {
    label: 'Fees',
    value: 'Fixed, per unit, quoted in writing before you commit',
    draft: true,
  },
  {
    label: 'Contact',
    value: 'One named manager. Direct line and email, not a ticket queue',
    draft: true,
  },
  {
    label: 'Reporting',
    value: 'Budget, expenditure and works status, issued quarterly',
    draft: true,
  },
  {
    label: 'Notice',
    value: 'Leave on one month notice. No exit fee, no handover charge',
    draft: true,
  },
];

export const onboardingSteps = [
  {
    title: 'Site visit and survey',
    body: 'We walk the building with you, look at the current schedule of works, and read the lease. Free, and it is yours to keep.',
    draft: true,
  },
  {
    title: 'Written proposal',
    body: 'A schedule of exactly what we will do, what it costs per unit, and what sits outside the fee. One page, no annexes.',
    draft: true,
  },
  {
    title: 'Handover',
    body: 'We collect records from the outgoing agent, chase what is missing, and rebuild the compliance file from scratch if we have to.',
    draft: true,
  },
  {
    title: 'Management',
    body: 'Routine inspections, contractors instructed, budget monitored, quarterly report to directors.',
    draft: true,
  },
];

/* ============================================================
   COMPLIANCE — the section that convinces an RMC director.
   `months` marks which months of a calendar year the check
   typically falls in, for the annual schedule view.
   ============================================================ */

export const compliance = [
  {
    code: 'FRA',
    name: 'Fire risk assessment',
    frequency: 'Annually, or on material change',
    cadence: 'annual',
    months: [3],
    detail:
      'A competent assessor reviews the building and issues an action plan. The actions are the part that matters: they get scheduled, costed and signed off, not filed.',
  },
  {
    code: 'EICR',
    name: 'Fixed wire testing, communal supply',
    frequency: 'Every 5 years',
    cadence: 'multi-year',
    months: [6],
    detail:
      'Covers the landlord supply — communal lighting, risers, plant. Any C1 or C2 code is remedial work, not a note for next time.',
  },
  {
    code: 'LOLER',
    name: 'Lift thorough examination',
    frequency: 'Every 6 months',
    cadence: 'biannual',
    months: [2, 8],
    detail:
      'A statutory examination, separate from the maintenance visit. A lift contract that includes servicing does not always include this, which is a common and expensive gap.',
  },
  {
    code: 'ASB',
    name: 'Asbestos register and management plan',
    frequency: 'Reviewed annually',
    cadence: 'annual',
    months: [4],
    detail:
      'Applies to communal areas of buildings built before 2000. The register is only useful if contractors are actually shown it before they start cutting into anything.',
  },
  {
    code: 'L8',
    name: 'Water hygiene and legionella risk',
    frequency: 'Every 2 years, monitored between',
    cadence: 'multi-year',
    months: [5],
    detail:
      'Risk assessment on the communal water system, with temperature monitoring and flushing of little-used outlets in between.',
  },
  {
    code: 'GAS',
    name: 'Landlord gas safety, communal plant',
    frequency: 'Annually',
    cadence: 'annual',
    months: [9],
    detail:
      'Communal boilers and plant only. Individual flats are the leaseholder or their tenant responsibility, and the distinction is worth stating clearly in writing.',
  },
  {
    code: 'EL',
    name: 'Emergency lighting function test',
    frequency: 'Monthly and annually',
    cadence: 'monthly',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    detail:
      'A short monthly function test plus a full duration test once a year. Cheap to do, and one of the first things an insurer asks about after an incident.',
  },
];

export const complianceFootnote =
  'Frequencies are the usual position and depend on the building. We confirm the correct schedule for yours after the site visit.';

export const homeFaqs = [
  {
    q: 'What does a managing agent actually do?',
    a: 'Three things, in order of how much they cost you. It collects and spends the service charge, and accounts for it. It keeps the building legally compliant, which means a calendar of inspections and certificates that do not lapse. And it instructs and checks contractors so the work is done, insured and paid for correctly. Everything else a good agent does is communication about those three.',
  },
  {
    q: 'Who decides the service charge?',
    a: 'The lease does. It sets out what can be charged for and how the total is divided between the flats. The agent builds a budget for the coming year from that, the directors approve it, and the demands go out on the dates the lease specifies. If a cost is not something the lease allows, it cannot go in the service charge, however sensible spending it would be.',
  },
  {
    q: 'Can we change agent in the middle of the year?',
    a: 'Yes. Check your management agreement for the notice period first, because that is what sets the timing rather than the accounting year. We serve notice on your behalf once appointed, collect the records, and take over. A mid-year handover means the outgoing agent produces accounts to the changeover date, which is normal and not a problem.',
  },
  {
    q: 'Do you take commission from contractors?',
    a: 'No. Contractor invoices are passed through at cost, and our fee is the fixed annual amount agreed with you. Insurance commission is the one place this is common in the industry, so we will tell you in writing what any insurance placement pays before it is placed, and you decide.',
  },
];

/* ============================================================
   BLOCK MANAGEMENT
   ============================================================ */

export const blockIncluded = [
  {
    ref: 'M-01',
    title: 'Money',
    items: [
      'Service-charge budget prepared and issued to directors before the year starts',
      'Demands raised on the dates the lease specifies',
      'Collection, and a written arrears procedure that escalates in stages',
      'Year-end accounts prepared and passed to an independent accountant',
      'Reserve fund planning against a costed cyclical schedule',
    ],
  },
  {
    ref: 'M-02',
    title: 'Compliance',
    items: [
      'A compliance calendar per building, with renewal dates tracked',
      'Fire risk assessment commissioned, and the actions scheduled and closed',
      'Fixed wire, lift, asbestos, water hygiene and gas checks booked before expiry',
      'Certificates held in one file and issued to directors on request',
      'Contractors shown the asbestos register before works start',
    ],
  },
  {
    ref: 'M-03',
    title: 'Contractors',
    items: [
      'Procurement, with comparable quotes for anything above an agreed threshold',
      'Public liability insurance and trade qualifications checked before instruction',
      'Works instructed in writing with a defined scope',
      'Invoices checked against the instruction before approval',
      'No commission retained on contractor invoices',
    ],
  },
  {
    ref: 'M-04',
    title: 'The building',
    items: [
      'Routine inspections on an agreed frequency, with a written report',
      'Defects logged, prioritised and tracked to completion',
      'A cyclical decoration plan costed over its full cycle, not year by year',
      'Communal cleaning and grounds specified and monitored',
    ],
  },
  {
    ref: 'M-05',
    title: 'Insurance',
    items: [
      'Buildings policy placed and renewed, with the terms explained in plain English',
      'Reinstatement cost assessment kept current so the sum insured is not guesswork',
      'Claims handled end to end, including the loss adjuster',
      'Any commission on placement disclosed in writing before it is placed',
    ],
  },
  {
    ref: 'M-06',
    title: 'People',
    items: [
      'One named manager with a direct line and email',
      'Directors meetings and AGM support, including papers and minutes',
      'Notices to residents written to be understood rather than to cover us',
      'A written response standard, so you know when to expect an answer',
    ],
  },
];

export const section20Stages = [
  {
    ref: 'ST-01',
    title: 'Notice of intention',
    body: 'You tell leaseholders what you propose to do and why. They get 30 days to comment and to nominate a contractor of their own. Every observation has to be responded to, in writing, and that response goes to everyone.',
  },
  {
    ref: 'ST-02',
    title: 'Estimates and statement',
    body: 'At least two estimates are obtained, one of them from any contractor a leaseholder nominated. A statement setting them out goes to every leaseholder, with another 30 days to comment.',
  },
  {
    ref: 'ST-03',
    title: 'Notice of award',
    body: 'Once a contractor is chosen, you tell leaseholders who, and why. If you did not pick the lowest estimate, you explain the reason. This stage is skipped only where the chosen contractor was the lowest or was leaseholder-nominated.',
  },
];

export const section20Intro = [
  'If a single leaseholder will be charged more than £250 for one set of works, or more than £100 in a year under a long-term contract, the law requires a consultation before the money is spent. That is a Section 20. Get it wrong and the recoverable amount drops to those caps, and the shortfall lands on the freeholder or on the company the directors run.',
  'It is not complicated. It is a sequence of notices with fixed comment periods, and the discipline is in the dates and in genuinely answering what leaseholders write back.',
];

export const feesPoints = [
  {
    label: 'Structure',
    value: 'A fixed annual fee per unit, agreed in advance for the year',
  },
  {
    label: 'Contractors',
    value: 'Invoices passed through at cost. No commission retained',
  },
  {
    label: 'Correspondence',
    value: 'No charge for routine letters, calls or emails',
  },
  {
    label: 'Extras',
    value: 'Anything outside the fee is listed in the proposal, not discovered later',
  },
];

export const switchingSteps = [
  {
    title: 'Check your notice period',
    body: 'It is in the management agreement, and it is usually one to three months. This sets the timing of everything else.',
  },
  {
    title: 'Appoint us',
    body: 'The directors resolve to appoint, and we agree the fee and the scope in writing before anything is served.',
  },
  {
    title: 'We serve notice and collect records',
    body: 'We give notice to the outgoing agent and request the file: accounts, certificates, contracts, leases, insurance and the arrears position.',
  },
  {
    title: 'Handover completed',
    body: 'Funds and records transferred, gaps identified and rebuilt. Typically inside a quarter, though a poor outgoing file can take longer.',
  },
];

export const blockFaqs = [
  {
    q: 'Do you hold our reserve fund, and where?',
    a: 'Service-charge money, including the reserve, is held in a designated client account and is trust money under section 42 of the Landlord and Tenant Act 1987. It is not our money and it does not appear on our balance sheet. It is held separately from our own funds, per client, and you can ask for the balance at any time.',
  },
  {
    q: 'What is your notice period?',
    a: 'One month, either way. There is no exit fee and no charge for handing over the records. We would rather you stayed because the service is right than because leaving is expensive, and a short notice period is the clearest way to commit to that.',
  },
  {
    q: 'How many units do you take on?',
    a: 'Blocks and estates from a handful of flats upward. Small conversions of four to six are worth doing properly and are often the ones large agents serve worst, because the fee is too small to interest them. We will tell you at the site visit if a building is genuinely outside what we can do well.',
  },
  {
    q: 'Who signs off spending?',
    a: 'You do, above an agreed threshold set in the management agreement. Below it we instruct routine repairs so the building does not wait for a meeting. Above it, you get the quotes and the recommendation and you decide. Emergencies are the exception, and we tell you the same day.',
  },
  {
    q: 'What happens if the outgoing agent will not release the records?',
    a: 'It is more common than it should be. We chase in writing on a schedule, escalate to their professional body if they belong to one, and in the meantime rebuild the compliance file from source: re-commissioning assessments and requesting certificates directly from the contractors who issued them. You are not left uncovered while it is argued about.',
  },
  {
    q: 'Do you attend directors meetings and the AGM?',
    a: 'Yes, and we prepare the papers beforehand rather than turning up to them. That means the budget, the expenditure against it, the works status and anything needing a decision, circulated in advance so the meeting is spent deciding rather than reading.',
  },
];

/* ============================================================
   PROPERTY MAINTENANCE
   ============================================================ */

export const trades = [
  { ref: 'T-01', name: 'General repairs and carpentry' },
  { ref: 'T-02', name: 'Plumbing and drainage' },
  { ref: 'T-03', name: 'Gutters, downpipes and roofline' },
  { ref: 'T-04', name: 'Communal cleaning' },
  { ref: 'T-05', name: 'Grounds and garden maintenance' },
  { ref: 'T-06', name: 'Internal and external decorating' },
  { ref: 'T-07', name: 'Fencing and gates' },
  { ref: 'T-08', name: 'Pressure washing to paths and paving' },
  { ref: 'T-09', name: 'Lock and door-entry repairs' },
  { ref: 'T-10', name: 'Void and end-of-tenancy works' },
];

export const plannedVsReactive = [
  {
    ref: 'P-01',
    title: 'Planned',
    body: 'Work scheduled before it is urgent: gutters cleared each autumn, decoration on a costed cycle, grounds on a contract. You know when it happens and roughly what it costs, so it can be budgeted and funded from reserves rather than found.',
    points: [
      'Priced against a scope, with comparable quotes',
      'Scheduled in quiet periods, so access is easier',
      'Funded from the reserve rather than a mid-year demand',
    ],
  },
  {
    ref: 'P-02',
    title: 'Reactive',
    body: 'Work that could not wait: a failed pump, a leak into a flat below, a broken door entry. It costs more per job because it is priced at short notice, and it costs more again in consequential damage when it comes from something planned that was skipped.',
    points: [
      'Priced at short notice, so less room to compare',
      'Attended around other jobs, not around access',
      'Often repairs damage as well as the original fault',
    ],
  },
];

export const plannedVsReactiveNote =
  'The reason a planned schedule costs less over five years is not that the trades are cheaper. It is that a cleared gutter is a fifty pound job and the wall it saves is a five thousand pound job.';

export const jobFlow = [
  { title: 'Report it', body: 'By phone or email, with the address and what is happening.' },
  { title: 'We attend and quote', body: 'We look at it and put a price and a scope in writing.' },
  { title: 'You approve in writing', body: 'Nothing starts before you have said yes to the cost.' },
  { title: 'Works done', body: 'By our own trades or a checked and insured contractor.' },
  { title: 'Photos and invoice', body: 'What was done, shown, with the invoice against the quote.' },
];

export const responseTimes = [
  { code: 'EMERGENCY', name: 'Risk to people, or active water ingress', value: 'Same day' },
  { code: 'URGENT', name: 'Security, access, or a fault getting worse', value: 'Within 48 hours' },
  { code: 'ROUTINE', name: 'Repairs that are not spreading', value: 'Within 5 working days' },
  { code: 'PLANNED', name: 'Cyclical and scheduled works', value: 'Scheduled with you' },
];

export const responseTimesWarning =
  'These response times are a draft and must be confirmed with the client before this page goes live. Publishing a service standard the business cannot meet is a contractual risk, not a marketing one.';

export const maintenanceFaqs = [
  {
    q: 'Do you work on private houses, or only blocks?',
    a: 'Both. A good part of the work is communal areas of blocks we manage, but we also take maintenance instructions from private homeowners and from landlords for properties we do not otherwise manage. The difference is only who instructs and who is billed, not how the job is run.',
  },
  {
    q: 'What counts as an emergency?',
    a: 'Anything that puts people at risk or is actively causing damage: water coming through a ceiling, a failed communal door left insecure, a lift with someone in it, loss of power or heating to communal plant in cold weather. If you are unsure, call it in as an emergency and we will tell you honestly whether it can wait.',
  },
  {
    q: 'Will I get a price before the work starts?',
    a: 'Yes, in writing, and work does not begin until you have approved it. The exception is a genuine emergency, where making the situation safe comes first and the cost of doing that is confirmed to you the same day.',
  },
  {
    q: 'Do you use your own trades or subcontract?',
    a: 'Both, depending on the job. Routine repairs, decorating and grounds are generally done directly. Specialist work such as lifts, gas plant and fixed wire testing goes to a qualified contractor, because the certificate is only worth anything if the person issuing it is competent to.',
  },
  {
    q: 'Can you take on a one-off job?',
    a: 'Yes. There is no requirement to have a management agreement with us to instruct maintenance work. Give us the address and what is wrong, and we will attend and quote it like any other job.',
  },
];

/* ============================================================
   LETTINGS  [DRAFT — confirm ATINA offers lettings at all]
   ============================================================ */

export const lettingsWarning =
  'This entire page is a draft. Only property management and maintenance are verified services. Confirm that ATINA offers lettings before publishing, and remove the page and its nav entry if not.';

export const lettingsTiers = [
  {
    ref: 'L-01',
    code: 'TENANT FIND',
    title: 'Tenant find',
    body: 'We market the property, find and reference the tenant, and hand it back to you to manage.',
    items: [
      'Marketing and viewings',
      'Referencing and Right to Rent checks',
      'Tenancy agreement drawn up',
      'Deposit registered in a government scheme',
      'Inventory and check-in',
    ],
  },
  {
    ref: 'L-02',
    code: 'RENT COLLECTION',
    title: 'Rent collection',
    body: 'Everything in tenant find, plus we collect the rent and chase it when it is late.',
    items: [
      'Everything in tenant find',
      'Rent collected and paid over on a fixed date',
      'Arrears chased on a written procedure',
      'Monthly statement',
      'Annual income summary for your tax return',
    ],
  },
  {
    ref: 'L-03',
    code: 'FULL MANAGEMENT',
    title: 'Full management',
    body: 'We hold the relationship with the tenant and run the property so you do not have to.',
    items: [
      'Everything in rent collection',
      'First point of contact for the tenant',
      'Repairs instructed and managed',
      'Periodic inspections with a written report',
      'Safety certificates booked before they expire',
      'Renewals, notices and end-of-tenancy',
    ],
  },
];

export const landlordObligations = [
  {
    code: 'GAS',
    name: 'Gas safety',
    body: 'An annual safety check by a Gas Safe registered engineer on every gas appliance and flue, with the record given to the tenant.',
    handled: 'We book it and hold the record',
  },
  {
    code: 'EICR',
    name: 'Electrical safety',
    body: 'An electrical installation condition report at least every five years, and at the start of a new tenancy if the current one has expired.',
    handled: 'We book it and hold the record',
  },
  {
    code: 'EPC',
    name: 'Energy performance',
    body: 'A valid EPC of band E or above before the property can be let, given to the tenant before they move in.',
    handled: 'We commission it if none is valid',
  },
  {
    code: 'DEP',
    name: 'Deposit protection',
    body: 'The deposit must be in a government-approved scheme within 30 days, with the prescribed information served on the tenant.',
    handled: 'We register and serve it',
  },
  {
    code: 'R2R',
    name: 'Right to Rent',
    body: 'Every adult occupier must have their right to be in the UK checked before the tenancy starts, and the check must be documented.',
    handled: 'We carry out and record the check',
  },
  {
    code: 'ALARM',
    name: 'Smoke and CO alarms',
    body: 'A smoke alarm on every storey, a carbon monoxide alarm in any room with a fixed combustion appliance, all tested on the first day of the tenancy.',
    handled: 'We fit, test and record on check-in',
  },
];

export const lettingsFaqs = [
  {
    q: 'What does it cost?',
    a: 'It is quoted per property, because the work is not the same for a one-bed flat five minutes away and a house at the edge of the area. Tenant find is normally a one-off fee, and the managed services a percentage of rent collected. You get the figure in writing before you commit to anything.',
  },
  {
    q: 'Do you hold the deposit?',
    a: 'The deposit goes into a government-approved protection scheme within 30 days of receipt, and the prescribed information is served on the tenant. It is not held as working capital by us or by you, and at the end of the tenancy any deduction has to be evidenced against the inventory.',
  },
  {
    q: 'What happens if the tenant stops paying?',
    a: 'We contact them the day the payment is missed, because most arrears are an administrative problem that gets worse when it is ignored. If it does not resolve, we follow a written escalation and keep you informed at each stage, so that if notice does become necessary the paperwork behind it is already in order.',
  },
  {
    q: 'How often do you inspect?',
    a: 'On full management, periodically through the tenancy with a written report and photographs, and always at check-in and check-out against the inventory. The purpose is to catch the small things, a slow leak or a ventilation problem, while they are still small.',
  },
  {
    q: 'Can I use you for lettings if you do not manage my block?',
    a: 'Yes. The two services are separate and neither requires the other.',
  },
];

/* ============================================================
   ABOUT
   ============================================================ */

export const aboutValues = [
  {
    ref: 'V-01',
    title: 'Small on purpose',
    body: 'We take on the number of buildings we can actually attend. Growth past that point is how agents end up with a call centre and a ticket number, and it is the thing our clients left behind. The limit is deliberate and we will say no when we reach it.',
  },
  {
    ref: 'V-02',
    title: 'Fees you can predict',
    body: 'A fixed annual fee per unit, agreed before the year starts, with anything outside it listed in the proposal. No commission retained on contractor invoices. If a fee changes, it changes because you agreed to it, not because a schedule of charges was updated quietly.',
  },
  {
    ref: 'V-03',
    title: 'Records you can audit',
    body: 'Budgets, expenditure, certificates and works status kept so that a director can check them without asking us to assemble anything. If we cannot show you where a number came from, it should not be in the accounts.',
  },
];

export const aboutStory = [
  'ATINA Property Services manages residential blocks and estates, and maintains private homes, from an office on Ladywood Road in Hertford. The work is what it sounds like: budgets, compliance dates, contractors, and answering the phone.',
  'The positioning has not changed since the business started. Over 30 years of expertise in the property sector, and low management fees. Those two things are usually presented as a trade-off. They are not, if the operation is small enough that the overhead is not being recovered from the service charge.',
];

/* ============================================================
   WORK — layout only. No fabricated case studies.
   ============================================================ */

export const caseStudies = [
  {
    ref: 'CS-01',
    image: '/images/work/work-01.svg',
    buildingType: '{{BUILDING_TYPE}}',
    town: '{{TOWN}}',
    units: '{{UNITS}}',
    taken: '{{YEAR_TAKEN_ON}}',
    did: '{{WHAT_WE_DID}}',
    outcome: '{{OUTCOME}}',
  },
  {
    ref: 'CS-02',
    image: '/images/work/work-02.svg',
    buildingType: '{{BUILDING_TYPE}}',
    town: '{{TOWN}}',
    units: '{{UNITS}}',
    taken: '{{YEAR_TAKEN_ON}}',
    did: '{{WHAT_WE_DID}}',
    outcome: '{{OUTCOME}}',
  },
  {
    ref: 'CS-03',
    image: '/images/work/work-03.svg',
    buildingType: '{{BUILDING_TYPE}}',
    town: '{{TOWN}}',
    units: '{{UNITS}}',
    taken: '{{YEAR_TAKEN_ON}}',
    did: '{{WHAT_WE_DID}}',
    outcome: '{{OUTCOME}}',
  },
  {
    ref: 'CS-04',
    image: '/images/work/work-04.svg',
    buildingType: '{{BUILDING_TYPE}}',
    town: '{{TOWN}}',
    units: '{{UNITS}}',
    taken: '{{YEAR_TAKEN_ON}}',
    did: '{{WHAT_WE_DID}}',
    outcome: '{{OUTCOME}}',
  },
];

export const workWarning =
  'All case study content on this page is illustrative structure only. Populate with real, client-approved examples before this site goes live. Do not publish with placeholders visible.';

/* ============================================================
   FAQS — twelve, in three groups
   ============================================================ */

export const faqGroups = [
  {
    ref: 'Q-01',
    title: 'Block management',
    faqs: [
      homeFaqs[0],
      homeFaqs[1],
      {
        q: 'What is a Section 20 notice and when do I get one?',
        a: 'It is the consultation the law requires before large works are charged to leaseholders. It is triggered when one leaseholder would pay more than £250 for a single set of works, or more than £100 in a year under a contract lasting over twelve months. You get a notice of intention first, then a statement of estimates, and you have 30 days to comment at each stage.',
      },
      {
        q: 'What happens in an out-of-hours emergency?',
        a: 'You get a number that reaches a person, not a recorded message directing you to email. Out of hours we deal with what is urgent: making the situation safe, stopping water, restoring access or security. Anything that can wait until the morning is logged and attended then, and you are told which of the two it is.',
      },
      {
        q: 'Do you inspect the building, and how often?',
        a: 'Yes, on a frequency agreed with the directors and written into the management agreement, with a short written report each time. The report covers defects found, the state of communal areas and grounds, and progress on anything outstanding from the previous visit. It is circulated, not filed.',
      },
    ],
  },
  {
    ref: 'Q-02',
    title: 'Maintenance',
    faqs: [
      maintenanceFaqs[1],
      maintenanceFaqs[2],
      maintenanceFaqs[3],
      {
        q: 'Who is responsible for a leak between two flats?',
        a: 'The lease decides, and it usually turns on where the failure is rather than where the damage shows. A failed pipe inside a flat is normally the leaseholder. A failure in a communal riser or the structure is normally the service charge. We establish which before instructing anyone, because getting it wrong means the wrong party is billed and it has to be unwound.',
      },
    ],
  },
  {
    ref: 'Q-03',
    title: 'Fees and switching',
    faqs: [
      homeFaqs[3],
      blockFaqs[0],
      blockFaqs[1],
      homeFaqs[2],
    ],
  },
];

/* ============================================================
   404
   ============================================================ */

export const notFoundHelp =
  'The address is wrong, or the page has moved. The three things most people are looking for are below.';
