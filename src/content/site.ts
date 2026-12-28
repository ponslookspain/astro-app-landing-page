/*
  All the words, links and numbers of the site live in this file.
  Edit the text here and every page updates. You do not need to touch the components.
*/
import heroScreen from '../assets/screens/hero.jpg'
import altitudeScreen from '../assets/screens/altitude.jpg'
import routeScreen from '../assets/screens/route.jpg'
import recoveryScreen from '../assets/screens/recovery.jpg'
import downloadScreen from '../assets/screens/download.jpg'
import fieldPhoto from '../assets/photos/field.jpg'
import avatarKovac from '../assets/avatars/kovac.jpg'
import avatarBerger from '../assets/avatars/berger.jpg'
import avatarSato from '../assets/avatars/sato.jpg'
import qrCode from '../assets/icons/qr.svg'

export const site = {
  name: 'Alpine',
  // The language of every page (<html lang>) and the locale for dates, numbers and prices.
  // Change both when the site is in another language, for example 'de' and 'de-DE'.
  lang: 'en',
  locale: 'en-US',
  title: 'Alpine — Altitude, route and recovery tracker',
  description:
    'Altitude to the metre, routes that work offline and a daily recovery score. Free on iOS and Android.',
}

// Words that only screen readers get, plus image descriptions. Translate them with the rest.
export const ui = {
  navLabel: 'Main',
  billingLabel: 'Billing period',
  qrAlt: 'QR code to install the app',
  downloadScreenAlt: 'Alpine app',
}

// Store links are used by the hero and the download section.
export const stores = {
  appStore: { label: 'APP STORE', caption: 'DOWNLOAD ON', href: 'https://apps.apple.com' },
  googlePlay: { label: 'GOOGLE PLAY', caption: 'GET IT ON', href: 'https://play.google.com' },
}

export const nav = {
  links: [
    { label: 'SPECS', href: '/#specs' },
    { label: 'SYSTEMS', href: '/#systems' },
    { label: 'REVIEWS', href: '/#reviews' },
    { label: 'PRICING', href: '/#pricing' },
    { label: 'FAQ', href: '/#faq' },
  ],
  cta: { label: 'DOWNLOAD', href: '/#download' },
  menu: 'MENU',
  close: 'CLOSE',
}

export const hero = {
  corners: ['IOS / ANDROID', 'V 2.0 · 11.2026', 'N 45°58′ · 4 478 M'],
  titleLines: ['ENGINEERED', 'FOR PEAK.'],
  lead: 'Altitude to the metre, routes offline, recovery you can read at a glance.',
  cta: { label: 'EXPLORE', href: '/#specs' },
  rating: '4.9 · 12 400 REVIEWS',
  screen: heroScreen,
  screenAlt: 'Alpine app screen',
}

export const statement = 'FORM. FUNCTION. FORCE.'

export const press = {
  label: 'AS FEATURED IN',
  names: ['SUMMIT WEEKLY', 'RIDGE & RANGE', 'THE ASCENT', 'VERTICAL', 'OUTPOST'],
}

// `icon` is a file name from src/assets/icons.
export const specs = {
  id: 'specs',
  eyebrow: '02 / SPECS',
  title: 'ZERO TOLERANCE.',
  items: [
    {
      icon: 'spec-1',
      title: 'BAROMETRIC ALTITUDE',
      text: 'Pressure and GPS fused into one reading.',
      value: '±1 M',
    },
    {
      icon: 'spec-2',
      title: 'OFFLINE TOPO MAPS',
      text: 'Download a region once. Navigate with no signal.',
      value: '0 BARS',
    },
    {
      icon: 'spec-3',
      title: 'ROUTE GUIDANCE',
      text: 'Cues on the ridge, not the road.',
      value: '11.2 KM',
    },
    {
      icon: 'spec-4',
      title: 'HEART RATE ZONES',
      text: 'Five zones from any watch or strap.',
      value: '142 BPM',
    },
    {
      icon: 'spec-5',
      title: 'WEATHER WINDOW',
      text: 'Storm and wind alerts six hours ahead.',
      value: '6 H',
    },
    {
      icon: 'spec-6',
      title: 'RECOVERY SCORE',
      text: 'HRV and sleep turned into one number.',
      value: '78%',
    },
    {
      icon: 'spec-7',
      title: 'BATTERY DISCIPLINE',
      text: 'GPS sampling tuned for a full summit day.',
      value: '48 H',
    },
    {
      icon: 'spec-8',
      title: 'LIVE SHARE',
      text: 'Your track, visible to the people who wait.',
      value: '1 LINK',
    },
  ],
}

export const systems = {
  id: 'systems',
  eyebrow: '03 / SYSTEMS',
  title: 'THREE SYSTEMS. ONE INSTRUMENT.',
  blocks: [
    {
      number: '01',
      label: 'ALTITUDE',
      title: 'READ THE MOUNTAIN TO THE METRE.',
      text: 'Barometer and GPS work together. Recalibrated at every hut you pass.',
      screen: altitudeScreen,
    },
    {
      number: '02',
      label: 'ROUTE',
      title: 'THE LINE, EVEN WITHOUT SIGNAL.',
      text: 'Topo maps stored on the phone. Your route stays drawn when the bars drop to zero.',
      screen: routeScreen,
    },
    {
      number: '03',
      label: 'RECOVERY',
      title: 'KNOW WHEN TO GO AGAIN.',
      text: 'Sleep and heart-rate variability become one readiness score each morning.',
      screen: recoveryScreen,
    },
  ],
}

export const field = {
  label: '04 / FIELD',
  place: 'MONTE ROSA · 4 634 M',
  title: 'BUILT ABOVE THE TREELINE.',
  caption: 'Tested on 41 summits across the Pennine Alps, winter and summer.',
  photo: fieldPhoto,
}

export const steps = {
  eyebrow: '05 / START',
  title: 'THREE STEPS TO THE FIRST SUMMIT.',
  items: [
    { title: 'INSTALL', text: 'Free on iOS and Android. No account needed to start.' },
    { title: 'SET YOUR LINE', text: 'Import a GPX file or draw the route on the map.' },
    { title: 'GO', text: 'Lock the screen. Alpine keeps recording.' },
  ],
}

export const stats = [
  { value: '2.1M', unit: 'DOWNLOADS' },
  { value: '4.9', unit: 'APP STORE RATING' },
  { value: '140', unit: 'COUNTRIES' },
  { value: '8 848 M', unit: 'HIGHEST LOG' },
]

export const reviews = {
  id: 'reviews',
  eyebrow: '06 / FIELD NOTES',
  title: 'WORDS FROM THE RIDGE.',
  quotes: [
    {
      text: 'IT TOLD ME TO TURN BACK AT 4 100 M. THE STORM ARRIVED AN HOUR LATER.',
      name: 'M. KOVAČ',
      route: 'MATTERHORN',
      avatar: avatarKovac,
    },
    {
      text: 'THE MAP WORKED WITH ZERO BARS FOR THREE DAYS ON THE HAUTE ROUTE.',
      name: 'L. BERGER',
      route: 'HAUTE ROUTE',
      avatar: avatarBerger,
    },
    {
      text: 'I STOPPED GUESSING MY REST DAYS. THE SCORE IS RIGHT MORE OFTEN THAN I AM.',
      name: 'A. SATO',
      route: 'MONT BLANC',
      avatar: avatarSato,
    },
    {
      text: 'BATTERY AT 41% AFTER A 14-HOUR SUMMIT DAY. MY WATCH DIED AT NOON.',
      name: 'J. ORTEGA',
      route: 'ACONCAGUA',
      avatar: avatarKovac,
    },
    {
      text: 'MY PARTNER WATCHED THE LIVE TRACK FROM THE VALLEY. SHE SLEPT THAT NIGHT.',
      name: 'N. LINDQVIST',
      route: 'KEBNEKAISE',
      avatar: avatarBerger,
    },
    {
      text: 'ALTITUDE MATCHED THE SUMMIT CROSS TO THE METRE.',
      name: 'T. HUBER',
      route: 'GROSSGLOCKNER',
      avatar: avatarSato,
    },
  ],
}

export const pricing = {
  id: 'pricing',
  eyebrow: '07 / PRICING',
  title: 'FREE TO CLIMB. PRO TO GO FURTHER.',
  monthly: 'MONTHLY',
  yearly: 'YEARLY −30%',
  free: {
    name: 'FREE',
    price: '$0',
    period: 'FOREVER',
    note: 'Tracking, altitude and five saved routes.',
    features: [
      'ALTITUDE AND TRACKING',
      '5 SAVED ROUTES',
      'GPX IMPORT',
      'WATCH SYNC',
      'COMMUNITY LOGBOOK',
    ],
    cta: { label: 'DOWNLOAD FREE', href: '/#download' },
  },
  pro: {
    name: 'PRO',
    // The price and period swap when the visitor picks Monthly or Yearly.
    monthly: { price: '$4', period: 'PER MONTH' },
    yearly: { price: '$34', period: 'PER YEAR' },
    note: 'Everything in Free, plus offline maps and recovery.',
    features: [
      'OFFLINE TOPO MAPS',
      'RECOVERY SCORE',
      'LIVE TRACK SHARING',
      'WEATHER WINDOW',
      'UNLIMITED ROUTES',
    ],
    cta: { label: 'ORDER PRO', href: '/#download' },
  },
}

export const faq = {
  id: 'faq',
  eyebrow: '08 / FAQ',
  title: 'QUESTIONS.',
  items: [
    {
      q: 'DOES ALPINE WORK WITHOUT SIGNAL?',
      a: 'Yes. Download a region once and track routes, altitude and pace fully offline.',
    },
    {
      q: 'WHICH WATCHES ARE SUPPORTED?',
      a: 'Apple Watch, Garmin, Coros, Suunto and any Bluetooth heart-rate strap.',
    },
    {
      q: 'HOW ACCURATE IS THE ALTITUDE?',
      a: 'Within one metre after calibration. Alpine recalibrates at every known hut and summit.',
    },
    {
      q: 'HOW MUCH BATTERY DOES A DAY USE?',
      a: 'About 4% per hour with GPS on. A 14-hour summit day ends near 45%.',
    },
    {
      q: 'CAN I CANCEL PRO ANYTIME?',
      a: 'Yes. Cancel in your store account. Pro stays active until the end of the billing period.',
    },
    {
      q: 'WHERE IS MY DATA STORED?',
      a: 'On your phone first. Cloud backup is optional and encrypted.',
    },
  ],
}

export const download = {
  id: 'download',
  eyebrow: '09 / DOWNLOAD',
  title: 'GO HIGHER.',
  lead: 'Free on iOS and Android. Pro unlocks offline maps and recovery.',
  qr: qrCode,
  qrCaption: 'SCAN TO INSTALL',
  screen: downloadScreen,
}

export const footer = {
  tagline: 'Altitude, route and recovery. Built for the last 1 000 metres.',
  columns: [
    {
      title: 'PRODUCT',
      links: [
        { label: 'SPECS', href: '/#specs' },
        { label: 'PRICING', href: '/#pricing' },
        { label: 'SUPPORT', href: '/support' },
      ],
    },
    {
      title: 'LEGAL',
      links: [
        { label: 'PRIVACY POLICY', href: '/legal#privacy-policy' },
        { label: 'TERMS OF USE', href: '/legal#terms-of-use' },
      ],
    },
    {
      title: 'SOCIAL',
      links: [
        { label: 'INSTAGRAM', href: '#' },
        { label: 'STRAVA', href: '#' },
        { label: 'YOUTUBE', href: '#' },
      ],
    },
  ],
  copyright: '© 2026 ALPINE LABS',
  coordinates: 'N 45°58′ · E 7°39′ · 4 478 M',
}

export const supportPage = {
  title: 'Support — Alpine',
  description:
    'Contact the Alpine team about bugs, billing or route imports. Replies within 24 hours.',
  hero: { eyebrow: 'SUPPORT', title: 'HELP.', sub: 'REPLIES WITHIN 24 HOURS' },
  contact: {
    eyebrow: '01 / CONTACT',
    title: 'WRITE TO BASE CAMP.',
    text: 'Bug, billing or a route that will not import. Tell us what happened and which phone you use.',
    emailLabel: 'EMAIL',
    email: 'support@example.com',
    responseLabel: 'RESPONSE TIME',
    response: 'WITHIN 24 HOURS, 7 DAYS A WEEK',
  },
  form: {
    // Point this at your form service (Formspree, Web3Forms, Netlify Forms, your own API).
    action: '',
    nameLabel: 'NAME',
    namePlaceholder: 'Your name',
    emailLabel: 'EMAIL',
    emailPlaceholder: 'you@example.com',
    messageLabel: 'MESSAGE',
    messagePlaceholder: 'What happened, and on which device?',
    submit: 'SEND MESSAGE',
    pending: 'SENDING…',
    success: 'SENT. WE REPLY WITHIN 24 H.',
    error: 'NOT SENT. TRY AGAIN.',
  },
  faqEyebrow: '02 / FAQ',
}

export const legalPage = {
  title: 'Legal — Alpine',
  description: 'Privacy policy and terms of use for the Alpine app.',
  hero: { eyebrow: 'DOCUMENTS', title: 'LEGAL.', sub: 'LAST UPDATED 03.11.2026' },
  // Replace the sample text with documents that match your app and the laws where you operate.
  documents: [
    {
      id: 'privacy-policy',
      index: '01',
      title: 'PRIVACY POLICY',
      // An opening paragraph, then sections: a small heading and its text.
      intro:
        'Sample text. Replace it with a policy that matches your app and the laws where you operate.',
      sections: [
        {
          title: 'DATA WE COLLECT',
          text: 'Account email, recorded tracks, altitude, heart rate from paired devices and basic crash reports.',
        },
        {
          title: 'HOW WE USE IT',
          text: 'To show your tracks and statistics, sync them between your devices and fix errors. We do not sell personal data.',
        },
        {
          title: 'LOCATION',
          text: 'Location is recorded only while a track is running. You can stop recording or revoke access in system settings at any time.',
        },
        {
          title: 'SHARING',
          text: 'A live track is shared only with people who have your link. Links expire when the track ends.',
        },
        {
          title: 'YOUR RIGHTS',
          text: 'You can export or delete all of your data from the app settings. Deletion is permanent after 30 days.',
        },
        { title: 'CONTACT', text: 'privacy@example.com' },
      ],
    },
    {
      id: 'terms-of-use',
      index: '02',
      title: 'TERMS OF USE',
      intro: 'Sample text. Replace it with terms that match your app and business.',
      sections: [
        { title: 'ACCEPTANCE', text: 'By installing or using Alpine you agree to these terms.' },
        {
          title: 'SUBSCRIPTIONS',
          text: 'Pro renews automatically through your app store account until you cancel. Refunds follow the store’s policy.',
        },
        {
          title: 'SAFETY IN THE MOUNTAINS',
          text: 'Alpine is a navigation aid, not a safety device. Carry a map, check conditions and make your own decisions on the mountain.',
        },
        {
          title: 'LIABILITY',
          text: 'The app is provided as is. We are not liable for loss or injury arising from its use, to the extent permitted by law.',
        },
        {
          title: 'CHANGES',
          text: 'We may update these terms. The date at the top of this page shows the latest version.',
        },
      ],
    },
  ],
}

export const notFoundPage = {
  title: 'Page not found — Alpine',
  description: 'This page does not exist. Return to the Alpine home page.',
  code: '404',
  heading: 'OFF ROUTE.',
  text: 'This page is not on the map. Head back to base and pick a new line.',
  cta: { label: 'BACK TO BASE', href: '/' },
}

// The small line at the bottom of the footer. To remove it, write: = null
export const credit: { label: string; href: string } | null = {
  label: 'Template by Vonex Design',
  href: 'https://vonexdesign.com/templates/alpine-app/?utm_source=github&utm_medium=template&utm_campaign=alpine-app',
}
