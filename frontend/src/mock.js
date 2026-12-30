// Mock data for ArtNovaX Home page (frontend-only)

export const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'Events', href: '/events' },
  { label: 'Research', href: '/research' },
  { label: 'Our App', href: '/app' },
  {
    label: 'Get Involved', href: '/get-involved', hasDropdown: true, children: [
      { label: 'Partner With Us', href: '/get-involved/partner' },
      { label: 'Volunteer', href: '/get-involved/volunteer' },
      { label: 'Support Our Work', href: '/get-involved/support' },
      { label: 'Shop for the Cause', href: '/get-involved/shop' },
      { label: 'Subscribe to our Newsletter', href: '/newsletters' },
      { label: 'Contact Us', href: '/contact' },
    ]
  },

];

export const HERO = {
  eyebrow: ['ART', 'WELLBEING', 'TECHNOLOGY'],
  title: 'Creativity can become a place to breathe.',
  body: 'We create spaces where art, mental wellbeing and thoughtful technology come together to help people slow down, express themselves, connect with others and make something of their own.',
  primaryCta: { label: 'Explore Our Work', href: '/our-work' },
  secondaryCta: { label: 'Discover ArtNovaX', href: '/app' },
  image: '/assets/images/home/home-art-therapy.webp',
  imageAlt: 'Young person engaged in a creative ArtNovaX session with paintbrush and colorful paper',
  bullets: [
    { icon: 'users', label: 'Creative wellbeing' },
    { icon: 'book-open', label: 'Mental-health education' },
    { icon: 'smartphone', label: 'Digital innovation' },
  ],
};

export const MISSION_BAND = {
  headline: [
    { text: 'Where ', style: 'normal' },
    { text: 'art', style: 'italic' },
    { text: ' heals, ', style: 'normal' },
    { text: 'tech', style: 'italic' },
    { text: ' empowers, & ', style: 'normal' },
    { text: 'minds', style: 'italic' },
    { text: ' transform.', style: 'normal' },
  ],
  subhead: 'From creative sessions and open mental-health conversations to a digital experience in development, we are building more ways for people to create and reflect.',
};

export const WHAT_WE_DO = {
  eyebrow: 'WHAT WE DO',
  title: 'Creativity, conversation and technology—working together.',
  items: [
    {
      icon: 'brush',
      title: 'Creative Wellbeing',
      body: 'We create guided and free-form art experiences that give people room to express themselves, reflect and connect with others.',
      link: { label: 'Explore our programs', href: '/our-work' },
    },
    {
      icon: 'brain',
      title: 'Mental Health Education',
      body: 'Through talks, webinars and open Q&A sessions, we create space for practical conversations about mental health and support.',
      link: { label: 'See our events', href: '/events' },
    },
    {
      icon: 'app',
      title: 'Digital Innovation',
      body: 'We are developing ArtNovaX as a focused digital experience for guided creativity, reflection and in-app art making.',
      link: { label: 'Discover the app', href: '/app' },
    },
  ],
};

export const FOOTER = {
  tagline: 'Where art heals,\ntech empowers,\n& minds transform.',
  columns: [
    {
      title: 'Explore', links: [
        { label: 'About Us', href: '/about' },
        { label: 'Our Work', href: '/our-work' },
        { label: 'Events', href: '/events' },
        { label: 'Research & Insights', href: '/research' },
      ]
    },
    {
      title: 'ArtNovaX', links: [
        { label: 'ArtNovaX App', href: '/app' },
        { label: 'Our Story', href: '/about#story' },
        { label: 'Founders', href: '/about#founders' },
        { label: 'Contact Us', href: '/contact' }
      ]
    },
    {
      title: 'Get Involved', links: [
        { label: 'Partner With Us', href: '/get-involved/partner' },
        { label: 'Volunteer', href: '/get-involved/volunteer' },
        { label: 'Support Our Work', href: '/get-involved/support' },
        { label: 'Shop for the Cause', href: '/get-involved/shop' },
      ]
    },
    {
      title: 'Connect', links: [
        {
          label: 'Instagram',
          href: 'https://www.instagram.com/artnova.x?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
          icon: 'instagram'
        },
        {
          label: 'LinkedIn',
          href: 'https://www.linkedin.com/company/artnovax-mental-health-foundation/posts/?feedView=all',
          icon: 'linkedin'
        },
        {
          label: 'Email',
          href: 'mailto:info@artnovax.org',
          icon: 'mail'
        },
        {
          label: 'Nairobi, Kenya',
          href: 'https://maps.app.goo.gl/tcFi1tdZWTcgfsq68',
          icon: 'map-pin'
        },
      ]
    },
  ],
  newsletter: {
    title: 'Stay Updated',
    body: 'Get the latest updates on events, resources and more.',
    placeholder: 'Enter your email',
  },
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'App Privacy', href: '/app/privacy' },
    { label: 'Delete App Account', href: '/app/delete-account' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
  copyright: '© 2026 ArtNovaX Mental Health Foundation. All rights reserved.'
};
