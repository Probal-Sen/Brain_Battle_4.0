import { site } from './site'

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'faq', label: 'FAQ' },
]

export const objectives = [
  { title: 'Build something that runs', text: 'Turn an idea into a working project within the event, not a slide about one.' },
  { title: 'Work as a team', text: 'Split the problem, make decisions quickly and ship together.' },
  { title: 'Explain it clearly', text: 'Present what you made, why it matters and what you would do next.' },
]

/** Animated counters. Add real numbers only, such as participants or prize pool. */
export const stats: { value: number; label: string; suffix?: string }[] = [
  { value: 4, label: 'Editions, including this one' },
  { value: 5, label: 'Events from opening round to awards' },
]

export type Edition = {
  number: string
  name: string
  summary: string
  /** Put compressed photos in public/photos and list them here, e.g. "/photos/bb1-stage.webp" */
  photos: { src: string; alt: string }[]
  projects: string[]
  winners: string[]
}

export const editions: Edition[] = [
  {
    number: '01',
    name: 'Brain Battle 1.0',
    summary: 'The first edition, where Brain Battle began.',
    photos: [
      { src: '/photos/bb1-awards.webp', alt: 'Certificate presentation during Brain Battle 1.0' },
      { src: '/photos/bb1-hall.webp', alt: 'Participants gathered in the seminar hall at Brain Battle 1.0' },
      { src: '/photos/bb1-round.webp', alt: 'Teams competing in a problem-solving round at Brain Battle 1.0' },
    ],
    projects: [],
    winners: [],
  },
  {
    number: '02',
    name: 'Brain Battle 2.0',
    summary: 'The second edition of the competition.',
    photos: [
      { src: '/photos/bb2-winner.webp', alt: 'Brain Battle 2.0 winning team receiving their certificate' },
      { src: '/photos/bb2-runner-up-1.webp', alt: 'Brain Battle 2.0 first runner-up team with their certificate' },
      { src: '/photos/bb2-runner-up-2.webp', alt: 'Brain Battle 2.0 second runner-up team with their certificate' },
    ],
    projects: [],
    winners: [],
  },
  { number: '03', name: 'Brain Battle 3.0', summary: 'The third edition, and the one before this.', photos: [], projects: [], winners: [] },
]

export const timeline: { title: string; date: string; text: string }[] = [
  {
    title: 'Online Coding Round',
    date: 'Mar 2, 2027 (Tentative)',
    text: 'Test your coding skills in a fast-paced online challenge.',
  },
  {
    title: 'Tech Triad',
    date: 'Mar 4, 2027 (Tentative)',
    text: 'A multi-domain challenge testing skills in Hardware, Software, and Logical Reasoning. Teams of three tackle questions from each domain under a 15-minute limit.',
  },
  {
    title: 'Brain Brawl',
    date: 'Mar 5, 2027 (Tentative)',
    text: 'Face off in a battle of wits and logic with other teams.',
  },
  {
    title: 'Final Showdown - Hackathon',
    date: 'Mar 7, 2027 (Tentative)',
    text: 'The ultimate hackathon: build, innovate, and impress the judges.',
  },
  {
    title: 'Award Ceremony',
    date: 'Mar 12, 2027 (Tentative)',
    text: 'Celebrate the winners and all participants in style.',
  },
]

/** logo: path inside public, e.g. "/sponsors/acme.svg" */
export const sponsorTiers: { title: string; sponsors: { name: string; logo: string; url: string }[] }[] = [
  { title: 'Main sponsors', sponsors: [] },
  { title: 'Technical partners', sponsors: [] },
  { title: 'Community partners', sponsors: [] },
  { title: 'Supporting organizations', sponsors: [] },
]

const soon = 'This will be confirmed before registration opens.'
const e = site.event

export const faqs = [
  { q: 'Who can participate?', a: e.participation || `Eligibility rules have not been published yet. ${soon}` },
  { q: 'Can I participate individually?', a: `The rule on solo entries has not been published yet. ${soon}` },
  { q: 'What are the team size requirements?', a: e.teamSize || `Team size has not been published yet. ${soon}` },
  { q: 'Is there a registration fee?', a: 'No. Brain Battle 4.0 is a free event with no registration or entry fees.' },
  { q: 'What should I bring?', a: 'Plan on your laptop, charger and a photo ID. The organizers will confirm the full list with shortlisted teams.' },
  { q: 'Will accommodation be provided?', a: `Accommodation has not been confirmed yet. ${soon}` },
  { q: 'How can I contact the organizers?', a: 'Use the contact form on this page.' },
]
