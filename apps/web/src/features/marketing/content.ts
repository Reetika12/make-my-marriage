export const navigationLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
] as const;

export const exampleWedding = {
  couple: "Ananya & Arjun",
  date: "14 February 2027",
  shortDate: "14 Feb 2027",
  countdown: "43 days to go",
  expenses: "₹4,25,000",
  ceremonies: [
    { name: "Mehendi", date: "12 Feb", time: "2:00 PM", venue: "Courtyard" },
    { name: "Haldi", date: "13 Feb", time: "10:30 AM", venue: "Poolside" },
    { name: "Wedding", date: "14 Feb", time: "7:00 PM", venue: "Main Lawn" },
  ],
} as const;

export const comparison = {
  without: [
    "Scattered WhatsApp conversations",
    "Multiple spreadsheets",
    "Confusing guest lists",
    "Untracked expenses",
    "Missed responsibilities",
    "Photos scattered across phones",
  ],
  with: [
    "One centralized wedding workspace",
    "Organized events and tasks",
    "Personalized invitations and RSVP tracking",
    "Clear expense records",
    "Shared family responsibilities",
    "A private wedding photo gallery",
  ],
} as const;

export const features = [
  {
    id: "events",
    title: "Plan every celebration",
    description:
      "Organize engagement, Haldi, Mehendi, Sangeet, wedding, reception and custom ceremonies in one place.",
  },
  {
    id: "invitations",
    title: "Manage invitations effortlessly",
    description:
      "Organize your guest list, share personalized invitations and track overall RSVP responses.",
  },
  {
    id: "expenses",
    title: "Keep expenses organized",
    description:
      "Track actual wedding expenditure and manage your selected vendors.",
  },
  {
    id: "family",
    title: "Plan together as a family",
    description:
      "Share responsibilities with your family, assign tasks and keep everyone organized.",
  },
  {
    id: "website",
    title: "Share your wedding",
    description:
      "Create a personal wedding website, share your ceremony schedule and let guests watch your wedding livestream.",
  },
  {
    id: "gallery",
    title: "Collect every special moment",
    description:
      "Give your guests one private place to upload and explore wedding photos using a simple QR code.",
  },
] as const;

export const steps = [
  {
    title: "Create your wedding",
    description: "Sign in with Google and enter your wedding details.",
  },
  {
    title: "Invite your family",
    description:
      "Invite trusted family members and friends to help organize your wedding.",
  },
  {
    title: "Plan and celebrate",
    description:
      "Manage your events, guests, tasks, expenses, invitations and memories together.",
  },
] as const;

export const frequentlyAskedQuestions = [
  {
    question: "Do my guests need an account?",
    answer:
      "No. Guests can view the published wedding website, open their personalized invitation to submit an overall RSVP, and access the private gallery through its link or QR code.",
  },
  {
    question: "Can my family help manage the wedding?",
    answer:
      "Yes. Invite trusted family members and friends into your shared wedding workspace to coordinate tasks, guests and ceremonies.",
  },
  {
    question: "Can I manage multiple wedding ceremonies?",
    answer:
      "Yes. Create Engagement, Haldi, Mehendi, Sangeet, Wedding, Reception and custom ceremonies with their own dates, times and venues.",
  },
  {
    question: "Can guests upload wedding photos?",
    answer:
      "Yes. When organizers enable uploads, guests can use the private gallery link or QR code to upload wedding photos.",
  },
  {
    question: "Can I invite different guests to different ceremonies?",
    answer:
      "Yes. Each personalized invitation shows the ceremonies selected for that guest group. RSVP remains one overall response for the wedding.",
  },
] as const;
