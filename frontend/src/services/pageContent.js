import { supabase } from '@/lib/supabase';
import { HERO, MISSION_BAND, WHAT_WE_DO } from '../mock';
import { ABOUT, EVENTS, OUR_WORK } from '../mock_pages';
import { APP, CONTACT, GET_INVOLVED, RESEARCH, SHOP } from '../mock_pages2';

const clone = (value) => JSON.parse(JSON.stringify(value));

export const formatMissionHeadline = (segments = []) => segments
  .map((segment) => segment.style === 'italic' ? `_${segment.text}_` : segment.text)
  .join('');

export const parseMissionHeadline = (value = '') => {
  const segments = [];
  const pattern = /_([^_]+)_/g;
  let cursor = 0;
  let match;
  while ((match = pattern.exec(value)) !== null) {
    if (match.index > cursor) {
      segments.push({ text: value.slice(cursor, match.index), style: 'normal' });
    }
    segments.push({ text: match[1], style: 'italic' });
    cursor = match.index + match[0].length;
  }
  if (cursor < value.length) {
    segments.push({ text: value.slice(cursor), style: 'normal' });
  }
  return segments.length ? segments : [{ text: value, style: 'normal' }];
};

export const defaultHomePageContent = () => ({
  hero: {
    ...clone(HERO),
    title: 'Creativity can\nbecome a place\nto breathe.',
  },
  mission: {
    ...clone(MISSION_BAND),
    headlineMarkup: formatMissionHeadline(MISSION_BAND.headline),
  },
  whatWeDo: clone(WHAT_WE_DO),
});

export const defaultAboutPageContent = () => clone(ABOUT);

export const defaultOurWorkPageContent = () => ({
  ...clone(OUR_WORK),
  imageMediaId: null,
  programs: clone(OUR_WORK.programs).map((program) => ({
    ...program,
    imgAlt: program.imgAlt || program.title.replace(/\n/g, ' '),
    imageMediaId: null,
  })),
});

export const defaultEventsPageContent = () => ({
  ...clone(EVENTS),
  imageMediaId: null,
});

export const defaultResearchPageContent = () => ({
  ...clone(RESEARCH),
  imageMediaId: null,
  libraryEyebrow: 'INSIGHTS LIBRARY',
  libraryTitle: 'Read the full articles',
  searchPlaceholder: 'Search insights…',
});

export const defaultAppPageContent = () => ({
  ...clone(APP),
  statusLabel: 'In development',
});

export const defaultGetInvolvedPageContent = () => ({
  ...clone(GET_INVOLVED),
  imageMediaId: null,
});

export const defaultContactPageContent = () => ({
  ...clone(CONTACT),
  imageMediaId: null,
  sendButton: 'Send Message',
});

export const defaultShopPageContent = () => ({
  ...clone(SHOP),
  imageMediaId: null,
  allProductsLabel: 'All Products',
});

export const defaultSupportPageContent = () => ({
  eyebrow: 'SUPPORT OUR WORK',
  title: 'Help us run more sessions.',
  body: 'Donations help us pay for art materials, events, research and the day-to-day cost of running our programmes. Give once here, or contact us if you would like to support a specific project or make a longer-term contribution.',
  impactItems: [
    'Help us buy art materials for workshops and community sessions.',
    'Support venue, transport and event costs when we take programmes to new spaces.',
    'Contribute to research, digital tools and the everyday costs behind the work.',
  ],
  formTitle: 'Give today',
  presets: [100, 500, 1000, 5000, 10000, 25000],
  customAmountLabel: 'Or custom amount (KES)',
  customAmountPlaceholder: 'e.g. 200',
  namePlaceholder: 'Your name (optional)',
  emailPlaceholder: 'Email (for receipt) *',
  messagePlaceholder: 'A note (optional)',
  donateButtonLabel: 'Donate',
  loadingLabel: 'Redirecting…',
  securityPrefix: 'Secure card payments are processed by Paystack. For other ways to support us: ',
  contactLabel: 'contact us',
  contactHref: '/contact',
  securitySuffix: '.',
  thanks: {
    title: 'Thank you for supporting ArtNovaX.',
    body: 'Your card payment has been confirmed. We’ll send confirmation to the email you provided, and your donation will go toward our programmes and operating costs.',
    button: { label: 'Back to home', href: '/' },
  },
});

export const defaultVolunteerPageContent = () => ({
  landing: {
    eyebrow: 'VOLUNTEER WITH US',
    title: 'Volunteer with ArtNovaX.',
    body: 'See where we currently need help, what each role involves and how much time it usually takes.',
    loadingText: 'Loading roles…',
    emptyPrefix: 'No open roles right now. Check back soon or send us a note via ',
    emptyContactLabel: 'Contact',
    emptyContactHref: '/contact',
    emptySuffix: '.',
    defaultDepartmentLabel: 'Volunteer',
    applyLabel: 'Apply',
    detailsLabel: 'View details',
  },
  application: {
    loadingText: 'Loading…',
    notFoundTitle: 'Role not found',
    backLabel: 'All roles',
    responsibilitiesLabel: 'RESPONSIBILITIES',
    requirementsLabel: 'REQUIREMENTS',
    formTitle: 'Application',
    namePlaceholder: 'Full name *',
    emailPlaceholder: 'Email *',
    phonePlaceholder: 'Phone (optional)',
    selectPlaceholder: 'Select…',
    submitLabel: 'Submit application',
    submittingLabel: 'Submitting…',
    successTitle: 'Thanks — we received your application.',
    successBody: 'We review applications regularly. If there is a next step, someone from the team will contact you.',
    successButtonLabel: 'See other roles',
  },
});

export const defaultPartnerPageContent = () => ({
  eyebrow: 'PARTNER WITH US',
  title: 'Interested in working with ArtNovaX?',
  body: 'We work with universities, student groups, nonprofits and organisations to create art-based wellbeing experiences, mental-health conversations and community programmes. If you have a clear idea for something we could build together, tell us about it.',
  organisationHeading: 'ORGANISATION',
  orgNamePlaceholder: 'Organisation name *',
  websitePlaceholder: 'Website',
  orgTypePlaceholder: 'Organisation type…',
  orgTypeOptions: [
    'University / School',
    'NGO / Non-profit',
    'Corporate / Brand',
    'Government',
    'Community group',
    'Other',
  ],
  partnershipTypePlaceholder: 'Partnership type…',
  partnershipTypeOptions: [
    'Program collaboration',
    'Event / Workshop',
    'Sponsorship',
    'Research collaboration',
    'Content / Media',
    'Other',
  ],
  contactHeading: 'POINT OF CONTACT',
  contactNamePlaceholder: 'Contact name *',
  rolePlaceholder: 'Role at your organisation',
  emailPlaceholder: 'Work email *',
  phonePlaceholder: 'Phone',
  detailsHeading: 'PARTNERSHIP DETAILS',
  goalsPlaceholder: 'What do you hope to achieve with ArtNovaX?',
  audiencePlaceholder: 'Audience (e.g. university students, staff, community)',
  timelinePlaceholder: 'Timeline (e.g. Q2 2026)',
  budgetPlaceholder: 'Indicative budget (optional)',
  messagePlaceholder: 'Anything else you’d like us to know',
  responseNote: 'We usually reply within 5 business days.',
  submitLabel: 'Submit inquiry',
  submittingLabel: 'Sending…',
  success: {
    title: 'Thanks — we received your inquiry.',
    body: 'Our partnerships team will review it and follow up if we need more information or there is a clear next step.',
    button: { label: 'Back to home', href: '/' },
  },
});

export const INFORMATION_PAGE_KEYS = [
  'privacy',
  'terms',
  'accessibility',
  'research_approach',
  'app_privacy',
  'delete_account',
];

const INFORMATION_PAGE_DEFAULTS = {
  privacy: {
    eyebrow: 'LEGAL & TRUST',
    title: 'Privacy Policy',
    intro: 'This policy explains what information ArtNovaX collects through this website, why we use it, and the choices available to you.',
    updatedLabel: 'Last updated: August 2026',
    sections: [
      {
        title: 'Information we collect',
        body: 'We collect information you choose to provide when you register for events, apply to volunteer, contact us, join a waitlist or newsletter, partner with us, purchase an item, or make a donation. This may include your name, contact details, responses, order information, and payment references.',
      },
      {
        title: 'How we use information',
        body: 'We use information to deliver requested services, respond to enquiries, manage events and applications, process transactions, communicate relevant updates, improve our programmes, and protect the security of our services.',
      },
      {
        title: 'Service providers and sharing',
        body: 'We may use trusted service providers for hosting, email, payments, analytics, and other operational needs. We do not sell personal information. We only share information when needed to provide a service, meet a legal obligation, or protect people and our organisation.',
      },
      {
        title: 'Retention and security',
        body: 'We retain information only for as long as reasonably necessary for the purpose it was collected, including legal, accounting, and safeguarding needs. We use appropriate technical and organisational safeguards, while recognising that no online system can guarantee absolute security.',
      },
      {
        title: 'Your choices and contact',
        body: 'You may ask to access, correct, or delete information we hold about you, subject to applicable requirements. You may also unsubscribe from newsletter emails at any time. Contact info@artnovax.org with a privacy question or request.',
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL & TRUST",
    title: "Terms and Conditions",
    intro: "These Terms and Conditions apply to the ArtNovaX website, online community, future digital products, workshops, art-based activities, community events, educational programmes and research initiatives.",
    updatedLabel: "Effective date: 12/10/2026 · Last reviewed: 12/10/2026",
    sections: [
      {
        title: "About ArtNovaX",
        body: "ArtNovaX is a mental wellness initiative that uses art, creative expression, community engagement, education, technology and research to promote mental well-being.\n\nLegal entity: ArtNovaX Mental Health Foundation\nOfficial contact: info@artnovax.org\nLocation: Nairobi, Kenya",
      },
      {
        title: "Acceptance of the Terms",
        body: "By accessing our website or digital platforms, registering for an event or participating in an activity, you agree to the terms applicable to that service.\n\nWhere separate permission is required for research, collection of sensitive personal data, photographs, recordings or promotional content, ArtNovaX will seek that permission separately.\n\nAcceptance of these Terms does not automatically mean that you consent to research participation, marketing communications, publication of your image or any optional use of your personal information.",
      },
      {
        title: "Eligibility and Participation",
        body: "ArtNovaX activities may be available to young adults aged 18–30.\n\nArtNovaX may restrict or discontinue participation where reasonably necessary to protect a participant or another person, address misconduct or meet legal and safeguarding obligations.",
      },
      {
        title: "Nature of Our Activities",
        body: "ArtNovaX provides creative activities, mental health education, community engagement and, where applicable, research.\n\nUnless expressly stated otherwise, our workshops and art-based activities are not a substitute for professional medical diagnosis, psychological treatment, psychiatric care or emergency services.\n\nParticipation does not guarantee a particular mental health outcome. Participants should seek qualified professional support where appropriate.\n\nAny future technology product will be subject to additional service-specific terms where necessary.",
      },
      {
        title: "Participant Conduct and Community Standards",
        body: "Participants must:\n\n• Treat others with dignity and respect.\n• Refrain from harassment, discrimination, intimidation and abusive conduct.\n• Respect other participants’ privacy and personal boundaries.\n• Obtain appropriate permission before recording, photographing or sharing another participant’s contributions.\n• Avoid sharing personal disclosures made by other participants outside the activity.\n• Follow reasonable safety and safeguarding instructions.\n\nArtNovaX may moderate online discussions, remove inappropriate content or suspend participation where necessary to maintain a safe and respectful environment.\n\nParticipants should not use ArtNovaX platforms to impersonate others, harass users, disclose another person’s private information or distribute unlawful or harmful content.",
      },
      {
        title: "Privacy and Personal Data Protection",
        body: "ArtNovaX aims to process personal data in accordance with Kenya’s Data Protection Act, 2019, applicable regulations and other relevant laws.\n\nWe may collect basic personal information and, for specific activities, sensitive personal data such as mental health information.\n\nThe details of what we collect, why we collect it, the applicable lawful basis, who may receive it, how long we retain it and how individuals can exercise their rights are set out in our Privacy Notice.\n\nParticipants should read the Privacy Notice before submitting personal information.",
      },
      {
        title: "Research and Surveys",
        body: "Participation in research is voluntary unless a particular study lawfully provides otherwise and clearly explains the applicable arrangement.\n\nBefore collecting research data, ArtNovaX will provide appropriate study information explaining the research purpose, procedures, foreseeable risks, expected benefits, data-handling arrangements, confidentiality limits and withdrawal arrangements.\n\nResearch participation is not a condition for attending unrelated community activities unless a clearly explained programme is specifically designed as a research study.\n\nArtNovaX will obtain any ethics approvals, research licences or other authorisations required for the particular study before commencing activities that require them.",
      },
      {
        title: "Photography, Recordings and Creative Work",
        body: "ArtNovaX may document activities for reporting, education, research or promotional purposes.\n\nParticipation in an event does not automatically grant ArtNovaX permission to publish an identifiable participant’s image, voice, personal story or artwork.\n\nWhere required, we will request separate permission identifying the intended purpose, channels of publication and relevant conditions. Additional safeguards will apply when children are involved.\n\nParticipants generally retain ownership of their original artwork and creative contributions. Any permission for ArtNovaX to reproduce, publish or otherwise use that work must be separately agreed where required.",
      },
      {
        title: "Intellectual Property",
        body: "ArtNovaX’s original branding, logo, website content and programme materials may not be reproduced or commercially exploited without permission, except where permitted by law.\n\nParticipants retain ownership of their original creative work unless a separate agreement provides otherwise.\n\nNo general licence to publish or commercially exploit participant work is created merely by attending an ArtNovaX event or uploading content to a platform.",
      },
      {
        title: "Online Community and Future Technology",
        body: "Where ArtNovaX provides online community features or a technology product, participants must use the service responsibly and comply with any additional platform rules.\n\nUsers should not share information about another person without appropriate authority or permission.\n\nOnline discussions are not automatically confidential or equivalent to a private consultation with a qualified mental health professional. ArtNovaX will explain the actual privacy arrangements and limitations of any service.\n\nAny future features involving automated assessments, profiling, personalised recommendations or other processing that could significantly affect individuals will require an appropriate legal, privacy and safety review before launch.",
      },
      {
        title: "Confidentiality and Safeguarding",
        body: "ArtNovaX will take reasonable steps to protect information shared during its activities.\n\nHowever, confidentiality cannot be guaranteed absolutely in group settings or on digital platforms where other participants may access or disclose information.\n\nInformation may be disclosed where required or permitted by law, or where necessary to address a serious safeguarding or safety concern, subject to applicable legal requirements.\n\nRelevant confidentiality limits will be explained before activities where sensitive disclosures may reasonably be expected.",
      },
      {
        title: "Third-Party Services",
        body: "ArtNovaX may use third-party services for registration, communications, surveys, video meetings, data storage or online community features.\n\nSuch providers may process information on ArtNovaX’s behalf or independently under their own terms. ArtNovaX will assess relevant privacy and security risks and put appropriate safeguards in place where required.",
      },
      {
        title: "Changes and Cancellations",
        body: "ArtNovaX may amend, postpone or cancel activities because of safety, operational, funding or other reasonable circumstances.\n\nWhere practicable, registered participants will be notified of significant changes.\n\nAny fees, refunds, cancellation periods or event-specific requirements will be disclosed separately before a participant commits to a paid activity.",
      },
      {
        title: "Limitation of Liability",
        body: "To the extent permitted by Kenyan law, ArtNovaX does not guarantee uninterrupted access to its platforms or any particular outcome from participation.\n\nNothing in these Terms excludes or limits liability where exclusion or limitation is prohibited by law, including applicable obligations relating to personal data protection and participant safety.",
      },
      {
        title: "Complaints and Dispute Resolution",
        body: "Questions, complaints or concerns about our activities or use of personal data may be sent to info@artnovax.org.\n\nArtNovaX will seek to address complaints fairly and promptly.\n\nThese Terms are governed by the laws of Kenya, subject to applicable legal requirements and the jurisdiction of competent courts.",
      },
      {
        title: "Updates",
        body: "We may update these Terms to reflect changes in our activities, technology or legal obligations.\n\nMaterial changes will be communicated where appropriate. Where a change requires fresh consent under applicable law, ArtNovaX will seek that consent.",
      },
      {
        title: "Contact Details",
        body: "Organisation: ArtNovaX Mental Health Foundation\nEmail: info@artnovax.org\nPostal code: 00600\nInquiry contact: +254796454368\n\nThese Terms should be read alongside the ArtNovaX Privacy Notice and any separate consent or programme documents that apply to a participant’s chosen activity.",
      }
    ],
  },
  accessibility: {
    eyebrow: 'ACCESSIBILITY',
    title: 'Accessibility at ArtNovaX',
    intro: 'We want our digital experiences and creative-wellbeing resources to be usable by as many people as possible.',
    updatedLabel: 'Last reviewed: August 2026',
    sections: [
      {
        title: 'Our commitment',
        body: 'We aim to design clear, calm, and inclusive experiences that work across devices and support different ways of navigating, reading, and understanding content.',
      },
      {
        title: 'What we work toward',
        body: 'Our ongoing work includes keyboard-friendly navigation, meaningful headings and labels, useful alternative text, readable contrast, responsive layouts, and content written in plain language where possible.',
      },
      {
        title: 'Ongoing improvement',
        body: 'Accessibility is an ongoing practice. We review new features and content, address reported barriers, and improve the website as standards, technology, and community needs evolve.',
      },
      {
        title: 'Tell us about a barrier',
        body: 'If you cannot access part of this website or need information in another format, email info@artnovax.org. Please include the page or task involved and the assistive technology or device you were using, if you are comfortable sharing it.',
      },
    ],
  },
  research_approach: {
    eyebrow: 'RESEARCH & INSIGHTS',
    title: 'Our Research Approach',
    intro: 'We explain research on creativity and wellbeing in plain language and try not to make claims that the evidence cannot support.',
    updatedLabel: 'Last reviewed: August 2026',
    sections: [
      {
        title: 'Evidence before certainty',
        body: 'We look at study quality, sample size, limitations and whether a finding has been repeated. A small early study is useful evidence, but we do not present it as settled fact.',
      },
      {
        title: 'Clear and accessible communication',
        body: 'We explain technical ideas in plain language without stripping away the uncertainty. When evidence is mixed, limited or changing, we say that directly.',
      },
      {
        title: 'Culture and lived experience',
        body: 'Evidence does not exist outside culture. We consider whose experiences were represented, where research took place, and how local knowledge and lived experience can inform responsible interpretation.',
      },
      {
        title: 'Boundaries and safety',
        body: 'Creative-wellbeing activities can support reflection and connection, but they are not automatically art therapy or clinical treatment. We clearly distinguish non-clinical programmes from services delivered by qualified health professionals.',
      },
      {
        title: 'Transparency and corrections',
        body: 'We aim to name sources, conflicts, and limitations where relevant. If we identify a meaningful error or better evidence becomes available, we update the material and its review date.',
      },
    ],
  },
  app_privacy: {
    eyebrow: "THE ARTNOVAX APP",
    title: "App Privacy Policy",
    intro: "This policy is about the ArtNovaX app for phones, tablets and computers. It explains what the app keeps about you, where it is kept, and what you can decide. Our website has its own privacy policy.",
    updatedLabel: "Last updated: December 2026",
    sections: [
      {
        title: "Who is responsible",
        body: "ArtNovaX Mental Health Foundation, Nairobi, Kenya.\nEmail: info@artnovax.org\n\nWe handle personal data in line with Kenya’s Data Protection Act, 2019.",
      },
      {
        title: "Who can use the app",
        body: "The app is for people aged 18 to 30. We ask for your birth date when you create an account, and you can only join at this age. If you turn 31 later, you can keep your account.\n\nIf you know that someone under 18 has an account, please write to info@artnovax.org. We will delete the account and its data.",
      },
      {
        title: "What stays on your device",
        body: "Your drawings and what you write in the steps of a session stay on your device, where they are encrypted. We cannot see them and do not have a copy. If you delete the app or lose the device, they are gone.",
      },
      {
        title: "What is kept in your account",
        body: "• Your name, account name, email address and birth date\n• Your password, stored in a form that nobody can read\n• The sessions that you started or finished, and when\n• The moods, ratings and final notes that you choose to add\n• Your reminders, the topics that you want to avoid and your privacy choices\n• The communities that you join\n\nMoods and notes can say something about your health. You never have to add them, and the app works without them.",
      },
      {
        title: "What we use it for",
        body: "We use this information to show you your own journey on all your devices, to send you codes when you confirm your email address or set a new password, and to keep your account safe.\n\nOnly if you allow it, we also use your past sessions and moods to suggest sessions that may help you. This follows simple rules, and you can turn it off at any time. If you agreed to news by email, you can stop it at any time.",
      },
      {
        title: "What we do not do",
        body: "We do not sell your data. The app has no advertising. It does not read your contacts, your location, your camera or your microphone.",
      },
      {
        title: "Who works for us",
        body: "These companies store or send data for us:\n\n• Supabase: our database\n• Railway: our server\n• Resend: emails with codes\n\nTheir computers may be outside Kenya.",
      },
      {
        title: "Videos from YouTube",
        body: "Some steps offer a video from YouTube, a service of Google. Nothing is loaded from YouTube until you choose to watch. Then YouTube receives technical data such as your internet address, and its own privacy policy applies.",
      },
      {
        title: "Getting help",
        body: "The app shows numbers of help lines. We do not record that you opened this page or called a number.",
      },
      {
        title: "How long we keep it",
        body: "We keep your data for as long as you have an account. When you delete your account, your data is deleted from our database at once. Copies in security backups disappear when these backups are replaced.\n\nIf you wrote sessions for ArtNovaX, the sessions remain, but without your name.",
      },
      {
        title: "Your rights",
        body: "In the app, under Me and then Privacy and data, you can download your data, change your choices, or delete your account.\n\nYou can also write to info@artnovax.org to see, correct or delete your data, or to object to its use. If you are not happy with our answer, you can complain to the Office of the Data Protection Commissioner in Kenya.",
      },
      {
        title: "Not a medical service",
        body: "ArtNovaX does not replace medical or psychological treatment, and it is not an emergency service. In an emergency in Kenya, call 999.",
      },
      {
        title: "Changes",
        body: "When we change this policy, we change the date at the top. If a change is important, we tell you in the app or by email.",
      },
    ],
  },
  delete_account: {
    eyebrow: "THE ARTNOVAX APP",
    title: "Delete your ArtNovaX account",
    intro: "You can delete your account in the app at any time. If you no longer have the app, you can ask us to do it.",
    updatedLabel: "Last updated: December 2026",
    sections: [
      {
        title: "In the app",
        body: "1. Open ArtNovaX and choose Me.\n2. Choose Privacy and data.\n3. If you want to keep something, choose Download my data first.\n4. Choose Delete my account and enter your password.\n\nYour account is deleted at once. This cannot be undone.",
      },
      {
        title: "Without the app",
        body: "Send an email to info@artnovax.org from the email address of your account. Use the subject “Delete my account”. Please do not send your password.\n\nWe may ask you to confirm that the account is yours. We then delete it and tell you when it is done, within 30 days at the latest.",
      },
      {
        title: "What is deleted",
        body: "• Your name, account name, email address, birth date and password\n• Your sessions, moods, ratings and notes\n• Your reminders and privacy choices\n• Your memberships in communities, and communities that have no other members\n• When you delete in the app: the drawings and texts on that device\n\nIf you own a community with other members, give it to someone else first.",
      },
      {
        title: "What is kept",
        body: "If you wrote sessions for ArtNovaX, the sessions remain, but without your name. Copies in security backups disappear when these backups are replaced.\n\nOrders, donations and event registrations on our website are not part of your app account. Write to us if you want us to delete those too.",
      },
      {
        title: "Accounts of people under 18",
        body: "The app is for people aged 18 to 30. If you know that someone under 18 has an account, please write to info@artnovax.org. We will delete the account and its data.",
      },
      {
        title: "Delete only a part",
        body: "You can delete single sessions from your journey without deleting your account. Open Journey in the app, choose a session, and then choose to delete it.",
      },
    ],
  },
};

export const defaultInformationPagesContent = () => clone(INFORMATION_PAGE_DEFAULTS);

const mergeHomePageContent = (rows = []) => {
  const defaults = defaultHomePageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const heroRow = bySection.hero;
  const missionRow = bySection.mission;
  const whatWeDoRow = bySection.what_we_do;

  const heroContent = heroRow?.content || {};
  const hero = {
    ...defaults.hero,
    ...heroContent,
    primaryCta: { ...defaults.hero.primaryCta, ...(heroContent.primaryCta || {}) },
    secondaryCta: { ...defaults.hero.secondaryCta, ...(heroContent.secondaryCta || {}) },
    bullets: defaults.hero.bullets.map((item, index) => ({
      ...item,
      ...(heroContent.bullets?.[index] || {}),
    })),
    image: heroRow?.image || defaults.hero.image,
    imageAlt: heroRow?.image_alt_text || defaults.hero.imageAlt,
    imageMediaId: heroRow?.image_media_id || null,
  };

  const missionContent = missionRow?.content || {};
  const headlineMarkup = missionContent.headlineMarkup || defaults.mission.headlineMarkup;
  const mission = {
    ...defaults.mission,
    ...missionContent,
    headlineMarkup,
    headline: parseMissionHeadline(headlineMarkup),
  };

  const whatContent = whatWeDoRow?.content || {};
  const whatWeDo = {
    ...defaults.whatWeDo,
    ...whatContent,
    items: defaults.whatWeDo.items.map((item, index) => ({
      ...item,
      ...(whatContent.items?.[index] || {}),
      link: {
        ...item.link,
        ...(whatContent.items?.[index]?.link || {}),
      },
    })),
  };

  return { hero, mission, whatWeDo };
};

export async function getPageSections(pageKey) {
  const { data, error } = await supabase
    .from('page_sections')
    .select('*')
    .eq('page_key', pageKey)
    .order('section_key', { ascending: true });
  if (error) throw error;
  return data || [];
}

export async function getHomePageContent() {
  return mergeHomePageContent(await getPageSections('home'));
}

const mergeAboutPageContent = (rows = []) => {
  const defaults = defaultAboutPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const heroRow = bySection.hero;
  const heroContent = heroRow?.content || {};
  const pillarsContent = bySection.pillars?.content || {};
  const foundersContent = bySection.founders?.content || {};
  const statsContent = bySection.stats?.content || {};
  const ctaContent = bySection.cta?.content || {};

  return {
    ...defaults,
    ...heroContent,
    image: heroRow?.image || defaults.image,
    imageAlt: heroRow?.image_alt_text || defaults.imageAlt,
    imageMediaId: heroRow?.image_media_id || null,
    pillars: defaults.pillars.map((pillar, index) => ({
      ...pillar,
      ...(pillarsContent.items?.[index] || {}),
      list: pillarsContent.items?.[index]?.list || pillar.list,
    })),
    founders: {
      ...defaults.founders,
      ...foundersContent,
      people: defaults.founders.people,
    },
    stats: {
      ...defaults.stats,
      ...statsContent,
      items: defaults.stats.items.map((item, index) => ({
        ...item,
        ...(statsContent.items?.[index] || {}),
      })),
    },
    cta: {
      ...defaults.cta,
      ...ctaContent,
      button: {
        ...defaults.cta.button,
        ...(ctaContent.button || {}),
      },
    },
  };
};

export async function getAboutPageContent() {
  return mergeAboutPageContent(await getPageSections('about'));
}

const mergeOurWorkPageContent = (rows = []) => {
  const defaults = defaultOurWorkPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const heroRow = bySection.hero;
  const heroContent = heroRow?.content || {};
  const headingContent = bySection.programs_heading?.content || {};
  const statsContent = bySection.stats?.content || {};
  const partnerContent = bySection.partner_cta?.content || {};

  return {
    ...defaults,
    ...heroContent,
    cta: { ...defaults.cta, ...(heroContent.cta || {}) },
    image: heroRow?.image || defaults.image,
    imageAlt: heroRow?.image_alt_text || defaults.imageAlt,
    imageMediaId: heroRow?.image_media_id || null,
    programsEyebrow: headingContent.programsEyebrow || defaults.programsEyebrow,
    programsTitle: headingContent.programsTitle || defaults.programsTitle,
    programs: defaults.programs.map((program, index) => {
      const row = bySection[`program_${index + 1}`];
      const programContent = row?.content || {};
      return {
        ...program,
        ...programContent,
        link: { ...program.link, ...(programContent.link || {}) },
        img: row?.image || program.img,
        imgAlt: row?.image_alt_text || program.imgAlt,
        imageMediaId: row?.image_media_id || null,
      };
    }),
    stats: {
      ...defaults.stats,
      ...statsContent,
      items: defaults.stats.items.map((item, index) => ({
        ...item,
        ...(statsContent.items?.[index] || {}),
      })),
    },
    partnerCta: {
      ...defaults.partnerCta,
      ...partnerContent,
      button: {
        ...defaults.partnerCta.button,
        ...(partnerContent.button || {}),
      },
    },
  };
};

export async function getOurWorkPageContent() {
  return mergeOurWorkPageContent(await getPageSections('our_work'));
}

const mergeEventsPageContent = (rows = []) => {
  const defaults = defaultEventsPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const heroRow = bySection.hero;
  const heroContent = heroRow?.content || {};
  const testimonialContent = bySection.testimonials?.content || {};
  const ideaContent = bySection.idea_cta?.content || {};

  return {
    ...defaults,
    ...heroContent,
    primaryCta: { ...defaults.primaryCta, ...(heroContent.primaryCta || {}) },
    secondaryCta: { ...defaults.secondaryCta, ...(heroContent.secondaryCta || {}) },
    image: heroRow?.image || defaults.image,
    imageAlt: heroRow?.image_alt_text || defaults.imageAlt,
    imageMediaId: heroRow?.image_media_id || null,
    testimonials: defaults.testimonials.map((testimonial, index) => ({
      ...testimonial,
      ...(testimonialContent.items?.[index] || {}),
    })),
    ideaCta: {
      ...defaults.ideaCta,
      ...ideaContent,
      button: {
        ...defaults.ideaCta.button,
        ...(ideaContent.button || {}),
      },
    },
  };
};

export async function getEventsPageContent() {
  return mergeEventsPageContent(await getPageSections('events'));
}

const mergeResearchPageContent = (rows = []) => {
  const defaults = defaultResearchPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const heroRow = bySection.hero;
  const heroContent = heroRow?.content || {};
  const topicsContent = bySection.topics?.content || {};
  const libraryContent = bySection.library?.content || {};
  const bandContent = bySection.band?.content || {};
  const newsletterContent = bySection.newsletter?.content || {};

  return {
    ...defaults,
    ...heroContent,
    cta: { ...defaults.cta, ...(heroContent.cta || {}) },
    image: heroRow?.image || defaults.image,
    imageAlt: heroRow?.image_alt_text || defaults.imageAlt,
    imageMediaId: heroRow?.image_media_id || null,
    topicsTitle: topicsContent.topicsTitle || defaults.topicsTitle,
    topics: defaults.topics.map((topic, index) => ({
      ...topic,
      ...(topicsContent.items?.[index] || {}),
    })),
    libraryEyebrow: libraryContent.libraryEyebrow || defaults.libraryEyebrow,
    libraryTitle: libraryContent.libraryTitle || defaults.libraryTitle,
    searchPlaceholder: libraryContent.searchPlaceholder || defaults.searchPlaceholder,
    band: {
      ...defaults.band,
      ...bandContent,
      integrity: {
        ...defaults.band.integrity,
        ...(bandContent.integrity || {}),
        link: {
          ...defaults.band.integrity.link,
          ...(bandContent.integrity?.link || {}),
        },
      },
    },
    newsletter: {
      ...defaults.newsletter,
      ...newsletterContent,
    },
  };
};

export async function getResearchPageContent() {
  return mergeResearchPageContent(await getPageSections('research'));
}

const mergeAppPageContent = (rows = []) => {
  const defaults = defaultAppPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const heroContent = bySection.hero?.content || {};
  const featuresContent = bySection.features?.content || {};
  const howContent = bySection.how_it_works?.content || {};
  const waitlistContent = bySection.waitlist?.content || {};

  return {
    ...defaults,
    ...heroContent,
    primaryCta: { ...defaults.primaryCta, ...(heroContent.primaryCta || {}) },
    secondaryCta: { ...defaults.secondaryCta, ...(heroContent.secondaryCta || {}) },
    bullets: defaults.bullets.map((bullet, index) => ({
      ...bullet,
      ...(heroContent.bullets?.[index] || {}),
    })),
    featuresTitle: featuresContent.featuresTitle || defaults.featuresTitle,
    features: defaults.features.map((feature, index) => ({
      ...feature,
      ...(featuresContent.items?.[index] || {}),
    })),
    howTitle: howContent.howTitle || defaults.howTitle,
    steps: defaults.steps.map((step, index) => ({
      ...step,
      ...(howContent.steps?.[index] || {}),
    })),
    journey: {
      ...defaults.journey,
      ...(howContent.journey || {}),
    },
    waitlist: {
      ...defaults.waitlist,
      ...waitlistContent,
    },
  };
};

export async function getAppPageContent() {
  return mergeAppPageContent(await getPageSections('app'));
}

const mergeGetInvolvedPageContent = (rows = []) => {
  const defaults = defaultGetInvolvedPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const heroRow = bySection.hero;
  const heroContent = heroRow?.content || {};
  const waysContent = bySection.ways?.content || {};
  const strongerContent = bySection.stronger?.content || {};

  return {
    ...defaults,
    ...heroContent,
    image: heroRow?.image || defaults.image,
    imageAlt: heroRow?.image_alt_text || defaults.imageAlt,
    imageMediaId: heroRow?.image_media_id || null,
    waysTitle: waysContent.waysTitle || defaults.waysTitle,
    ways: defaults.ways.map((way, index) => ({
      ...way,
      ...(waysContent.items?.[index] || {}),
      link: {
        ...way.link,
        ...(waysContent.items?.[index]?.link || {}),
      },
    })),
    stronger: {
      ...defaults.stronger,
      ...strongerContent,
      cta: {
        ...defaults.stronger.cta,
        ...(strongerContent.cta || {}),
      },
    },
  };
};

export async function getGetInvolvedPageContent() {
  return mergeGetInvolvedPageContent(await getPageSections('get_involved'));
}

const mergeContactPageContent = (rows = []) => {
  const defaults = defaultContactPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const heroRow = bySection.hero;
  const heroContent = heroRow?.content || {};
  const quickInfoContent = bySection.quick_info?.content || {};
  const formContent = bySection.form?.content || {};
  const sidebarContent = bySection.sidebar?.content || {};
  const newsletterContent = bySection.newsletter?.content || {};

  return {
    ...defaults,
    ...heroContent,
    image: heroRow?.image || defaults.image,
    imageAlt: heroRow?.image_alt_text || defaults.imageAlt,
    imageMediaId: heroRow?.image_media_id || null,
    quickInfo: defaults.quickInfo.map((item, index) => ({
      ...item,
      ...(quickInfoContent.items?.[index] || {}),
    })),
    formTitle: formContent.formTitle || defaults.formTitle,
    form: defaults.form.map((field, index) => ({
      ...field,
      ...(formContent.fields?.[index] || {}),
    })),
    sendButton: formContent.sendButton || defaults.sendButton,
    sidebar: {
      ...defaults.sidebar,
      ...sidebarContent,
      details: defaults.sidebar.details.map((item, index) => ({
        ...item,
        ...(sidebarContent.details?.[index] || {}),
      })),
      quote: {
        ...defaults.sidebar.quote,
        ...(sidebarContent.quote || {}),
      },
    },
    newsletter: {
      ...defaults.newsletter,
      ...newsletterContent,
    },
  };
};

export async function getContactPageContent() {
  return mergeContactPageContent(await getPageSections('contact'));
}

const mergeShopPageContent = (rows = []) => {
  const defaults = defaultShopPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const heroRow = bySection.hero;
  const heroContent = heroRow?.content || {};
  const collectionContent = bySection.collection?.content || {};
  const thanksContent = bySection.thanks?.content || {};

  return {
    ...defaults,
    ...heroContent,
    cta: { ...defaults.cta, ...(heroContent.cta || {}) },
    bullets: defaults.bullets.map((bullet, index) => ({
      ...bullet,
      ...(heroContent.bullets?.[index] || {}),
    })),
    image: heroRow?.image || defaults.image,
    imageAlt: heroRow?.image_alt_text || defaults.imageAlt,
    imageMediaId: heroRow?.image_media_id || null,
    collectionTitle: collectionContent.collectionTitle || defaults.collectionTitle,
    allProductsLabel: collectionContent.allProductsLabel || defaults.allProductsLabel,
    thanks: {
      ...defaults.thanks,
      ...thanksContent,
      cta: {
        ...defaults.thanks.cta,
        ...(thanksContent.cta || {}),
      },
    },
  };
};

export async function getShopPageContent() {
  return mergeShopPageContent(await getPageSections('shop'));
}

const mergeSupportPageContent = (rows = []) => {
  const defaults = defaultSupportPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const introContent = bySection.intro?.content || {};
  const donationContent = bySection.donation?.content || {};
  const thanksContent = bySection.thanks?.content || {};
  const savedPresets = Array.isArray(donationContent.presets)
    ? donationContent.presets
      .map(Number)
      .filter((value) => Number.isFinite(value) && value >= 100)
    : [];

  return {
    ...defaults,
    ...introContent,
    impactItems: defaults.impactItems.map((item, index) =>
      introContent.impactItems?.[index] || item
    ),
    ...donationContent,
    presets: savedPresets.length ? savedPresets : defaults.presets,
    thanks: {
      ...defaults.thanks,
      ...thanksContent,
      button: {
        ...defaults.thanks.button,
        ...(thanksContent.button || {}),
      },
    },
  };
};

export async function getSupportPageContent() {
  return mergeSupportPageContent(await getPageSections('support'));
}

const mergeVolunteerPageContent = (rows = []) => {
  const defaults = defaultVolunteerPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));

  return {
    landing: {
      ...defaults.landing,
      ...(bySection.landing?.content || {}),
    },
    application: {
      ...defaults.application,
      ...(bySection.application?.content || {}),
    },
  };
};

export async function getVolunteerPageContent() {
  return mergeVolunteerPageContent(await getPageSections('volunteer'));
}

const mergePartnerPageContent = (rows = []) => {
  const defaults = defaultPartnerPageContent();
  const bySection = Object.fromEntries(rows.map((row) => [row.section_key, row]));
  const introContent = bySection.intro?.content || {};
  const formContent = bySection.form?.content || {};
  const successContent = bySection.success?.content || {};

  return {
    ...defaults,
    ...introContent,
    ...formContent,
    orgTypeOptions: Array.isArray(formContent.orgTypeOptions) && formContent.orgTypeOptions.length
      ? formContent.orgTypeOptions
      : defaults.orgTypeOptions,
    partnershipTypeOptions: Array.isArray(formContent.partnershipTypeOptions) && formContent.partnershipTypeOptions.length
      ? formContent.partnershipTypeOptions
      : defaults.partnershipTypeOptions,
    success: {
      ...defaults.success,
      ...successContent,
      button: {
        ...defaults.success.button,
        ...(successContent.button || {}),
      },
    },
  };
};

export async function getPartnerPageContent() {
  return mergePartnerPageContent(await getPageSections('partner'));
}

const assertInformationPageKey = (pageKey) => {
  if (!INFORMATION_PAGE_KEYS.includes(pageKey)) {
    throw new Error(`Unknown information page: ${pageKey}`);
  }
};

export async function getInformationPageContent(pageKey) {
  assertInformationPageKey(pageKey);
  const defaults = defaultInformationPagesContent()[pageKey];
  const rows = await getPageSections(pageKey);
  const saved = rows.find((row) => row.section_key === 'content')?.content || {};

  return {
    ...defaults,
    ...saved,
    sections: defaults.sections.map((section, index) => ({
      ...section,
      ...(saved.sections?.[index] || {}),
    })),
  };
}

export async function getInformationPagesContent() {
  const entries = await Promise.all(
    INFORMATION_PAGE_KEYS.map(async (pageKey) => [
      pageKey,
      await getInformationPageContent(pageKey),
    ])
  );
  return Object.fromEntries(entries);
}

const upsertSection = async (pageKey, sectionKey, payload) => {
  const { data, error } = await supabase
    .from('page_sections')
    .upsert({
      page_key: pageKey,
      section_key: sectionKey,
      ...payload,
    }, { onConflict: 'page_key,section_key' })
    .select()
    .single();
  if (error) throw error;
  return data;
};

export async function saveHomePageContent(homePage) {
  const hero = homePage.hero;
  const mission = homePage.mission;
  const whatWeDo = homePage.whatWeDo;

  await Promise.all([
    upsertSection('home', 'hero', {
      content: {
        eyebrow: hero.eyebrow,
        title: hero.title,
        body: hero.body,
        primaryCta: hero.primaryCta,
        secondaryCta: hero.secondaryCta,
        bullets: hero.bullets,
      },
      image: hero.image || null,
      image_media_id: hero.imageMediaId || null,
      image_alt_text: hero.imageAlt || null,
    }),
    upsertSection('home', 'mission', {
      content: {
        headlineMarkup: mission.headlineMarkup,
        subhead: mission.subhead,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('home', 'what_we_do', {
      content: {
        eyebrow: whatWeDo.eyebrow,
        title: whatWeDo.title,
        items: whatWeDo.items,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getHomePageContent();
}

export async function saveAboutPageContent(aboutPage) {
  await Promise.all([
    upsertSection('about', 'hero', {
      content: {
        eyebrow: aboutPage.eyebrow,
        title: aboutPage.title,
        body: aboutPage.body,
      },
      image: aboutPage.image || null,
      image_media_id: aboutPage.imageMediaId || null,
      image_alt_text: aboutPage.imageAlt || null,
    }),
    upsertSection('about', 'pillars', {
      content: { items: aboutPage.pillars },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('about', 'founders', {
      content: {
        eyebrow: aboutPage.founders.eyebrow,
        title: aboutPage.founders.title,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('about', 'stats', {
      content: {
        title: aboutPage.stats.title,
        items: aboutPage.stats.items,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('about', 'cta', {
      content: aboutPage.cta,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getAboutPageContent();
}

export async function saveOurWorkPageContent(ourWorkPage) {
  const programmeRows = ourWorkPage.programs.map((program, index) =>
    upsertSection('our_work', `program_${index + 1}`, {
      content: {
        icon: program.icon,
        title: program.title,
        body: program.body,
        link: program.link,
      },
      image: program.img || null,
      image_media_id: program.imageMediaId || null,
      image_alt_text: program.imgAlt || null,
    })
  );

  await Promise.all([
    upsertSection('our_work', 'hero', {
      content: {
        eyebrow: ourWorkPage.eyebrow,
        title: ourWorkPage.title,
        body: ourWorkPage.body,
        cta: ourWorkPage.cta,
      },
      image: ourWorkPage.image || null,
      image_media_id: ourWorkPage.imageMediaId || null,
      image_alt_text: ourWorkPage.imageAlt || null,
    }),
    upsertSection('our_work', 'programs_heading', {
      content: {
        programsEyebrow: ourWorkPage.programsEyebrow,
        programsTitle: ourWorkPage.programsTitle,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    ...programmeRows,
    upsertSection('our_work', 'stats', {
      content: ourWorkPage.stats,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('our_work', 'partner_cta', {
      content: ourWorkPage.partnerCta,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getOurWorkPageContent();
}

export async function saveEventsPageContent(eventsPage) {
  await Promise.all([
    upsertSection('events', 'hero', {
      content: {
        eyebrow: eventsPage.eyebrow,
        title: eventsPage.title,
        body: eventsPage.body,
        primaryCta: eventsPage.primaryCta,
        secondaryCta: eventsPage.secondaryCta,
      },
      image: eventsPage.image || null,
      image_media_id: eventsPage.imageMediaId || null,
      image_alt_text: eventsPage.imageAlt || null,
    }),
    upsertSection('events', 'testimonials', {
      content: { items: eventsPage.testimonials },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('events', 'idea_cta', {
      content: eventsPage.ideaCta,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getEventsPageContent();
}

export async function saveResearchPageContent(researchPage) {
  await Promise.all([
    upsertSection('research', 'hero', {
      content: {
        eyebrow: researchPage.eyebrow,
        title: researchPage.title,
        body: researchPage.body,
        cta: researchPage.cta,
      },
      image: researchPage.image || null,
      image_media_id: researchPage.imageMediaId || null,
      image_alt_text: researchPage.imageAlt || null,
    }),
    upsertSection('research', 'topics', {
      content: {
        topicsTitle: researchPage.topicsTitle,
        items: researchPage.topics,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('research', 'library', {
      content: {
        libraryEyebrow: researchPage.libraryEyebrow,
        libraryTitle: researchPage.libraryTitle,
        searchPlaceholder: researchPage.searchPlaceholder,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('research', 'band', {
      content: researchPage.band,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('research', 'newsletter', {
      content: researchPage.newsletter,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getResearchPageContent();
}

export async function saveAppPageContent(appPage) {
  await Promise.all([
    upsertSection('app', 'hero', {
      content: {
        eyebrow: appPage.eyebrow,
        statusLabel: appPage.statusLabel,
        title: appPage.title,
        body: appPage.body,
        primaryCta: appPage.primaryCta,
        secondaryCta: appPage.secondaryCta,
        bullets: appPage.bullets,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('app', 'features', {
      content: {
        featuresTitle: appPage.featuresTitle,
        items: appPage.features,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('app', 'how_it_works', {
      content: {
        howTitle: appPage.howTitle,
        steps: appPage.steps,
        journey: appPage.journey,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('app', 'waitlist', {
      content: appPage.waitlist,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getAppPageContent();
}

export async function saveGetInvolvedPageContent(getInvolvedPage) {
  await Promise.all([
    upsertSection('get_involved', 'hero', {
      content: {
        eyebrow: getInvolvedPage.eyebrow,
        title: getInvolvedPage.title,
        body: getInvolvedPage.body,
        tagline: getInvolvedPage.tagline,
      },
      image: getInvolvedPage.image || null,
      image_media_id: getInvolvedPage.imageMediaId || null,
      image_alt_text: getInvolvedPage.imageAlt || null,
    }),
    upsertSection('get_involved', 'ways', {
      content: {
        waysTitle: getInvolvedPage.waysTitle,
        items: getInvolvedPage.ways,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('get_involved', 'stronger', {
      content: getInvolvedPage.stronger,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getGetInvolvedPageContent();
}

export async function saveContactPageContent(contactPage) {
  await Promise.all([
    upsertSection('contact', 'hero', {
      content: {
        eyebrow: contactPage.eyebrow,
        title: contactPage.title,
        body: contactPage.body,
      },
      image: contactPage.image || null,
      image_media_id: contactPage.imageMediaId || null,
      image_alt_text: contactPage.imageAlt || null,
    }),
    upsertSection('contact', 'quick_info', {
      content: { items: contactPage.quickInfo },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('contact', 'form', {
      content: {
        formTitle: contactPage.formTitle,
        fields: contactPage.form,
        sendButton: contactPage.sendButton,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('contact', 'sidebar', {
      content: contactPage.sidebar,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('contact', 'newsletter', {
      content: contactPage.newsletter,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getContactPageContent();
}

export async function saveShopPageContent(shopPage) {
  await Promise.all([
    upsertSection('shop', 'hero', {
      content: {
        eyebrow: shopPage.eyebrow,
        title: shopPage.title,
        body: shopPage.body,
        cta: shopPage.cta,
        bullets: shopPage.bullets,
      },
      image: shopPage.image || null,
      image_media_id: shopPage.imageMediaId || null,
      image_alt_text: shopPage.imageAlt || null,
    }),
    upsertSection('shop', 'collection', {
      content: {
        collectionTitle: shopPage.collectionTitle,
        allProductsLabel: shopPage.allProductsLabel,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('shop', 'thanks', {
      content: shopPage.thanks,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getShopPageContent();
}

export async function saveSupportPageContent(supportPage) {
  await Promise.all([
    upsertSection('support', 'intro', {
      content: {
        eyebrow: supportPage.eyebrow,
        title: supportPage.title,
        body: supportPage.body,
        impactItems: supportPage.impactItems,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('support', 'donation', {
      content: {
        formTitle: supportPage.formTitle,
        presets: supportPage.presets.map(Number),
        customAmountLabel: supportPage.customAmountLabel,
        customAmountPlaceholder: supportPage.customAmountPlaceholder,
        namePlaceholder: supportPage.namePlaceholder,
        emailPlaceholder: supportPage.emailPlaceholder,
        messagePlaceholder: supportPage.messagePlaceholder,
        donateButtonLabel: supportPage.donateButtonLabel,
        loadingLabel: supportPage.loadingLabel,
        securityPrefix: supportPage.securityPrefix,
        contactLabel: supportPage.contactLabel,
        contactHref: supportPage.contactHref,
        securitySuffix: supportPage.securitySuffix,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('support', 'thanks', {
      content: supportPage.thanks,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getSupportPageContent();
}

export async function saveVolunteerPageContent(volunteerPage) {
  await Promise.all([
    upsertSection('volunteer', 'landing', {
      content: volunteerPage.landing,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('volunteer', 'application', {
      content: volunteerPage.application,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getVolunteerPageContent();
}

export async function savePartnerPageContent(partnerPage) {
  await Promise.all([
    upsertSection('partner', 'intro', {
      content: {
        eyebrow: partnerPage.eyebrow,
        title: partnerPage.title,
        body: partnerPage.body,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('partner', 'form', {
      content: {
        organisationHeading: partnerPage.organisationHeading,
        orgNamePlaceholder: partnerPage.orgNamePlaceholder,
        websitePlaceholder: partnerPage.websitePlaceholder,
        orgTypePlaceholder: partnerPage.orgTypePlaceholder,
        orgTypeOptions: partnerPage.orgTypeOptions,
        partnershipTypePlaceholder: partnerPage.partnershipTypePlaceholder,
        partnershipTypeOptions: partnerPage.partnershipTypeOptions,
        contactHeading: partnerPage.contactHeading,
        contactNamePlaceholder: partnerPage.contactNamePlaceholder,
        rolePlaceholder: partnerPage.rolePlaceholder,
        emailPlaceholder: partnerPage.emailPlaceholder,
        phonePlaceholder: partnerPage.phonePlaceholder,
        detailsHeading: partnerPage.detailsHeading,
        goalsPlaceholder: partnerPage.goalsPlaceholder,
        audiencePlaceholder: partnerPage.audiencePlaceholder,
        timelinePlaceholder: partnerPage.timelinePlaceholder,
        budgetPlaceholder: partnerPage.budgetPlaceholder,
        messagePlaceholder: partnerPage.messagePlaceholder,
        responseNote: partnerPage.responseNote,
        submitLabel: partnerPage.submitLabel,
        submittingLabel: partnerPage.submittingLabel,
      },
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
    upsertSection('partner', 'success', {
      content: partnerPage.success,
      image: null,
      image_media_id: null,
      image_alt_text: null,
    }),
  ]);

  return getPartnerPageContent();
}

export async function saveInformationPageContent(pageKey, informationPage) {
  assertInformationPageKey(pageKey);
  await upsertSection(pageKey, 'content', {
    content: {
      eyebrow: informationPage.eyebrow,
      title: informationPage.title,
      intro: informationPage.intro,
      updatedLabel: informationPage.updatedLabel,
      sections: informationPage.sections,
    },
    image: null,
    image_media_id: null,
    image_alt_text: null,
  });
  return getInformationPageContent(pageKey);
}
