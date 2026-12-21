import type { Campaign } from "../campaignTypes";



// Sample campaigns for UI development
export const campaigns: Campaign[] = [
  {
    id: 1,
    title: "Melamchi Flood Relief",
    organiser: "Himalayan Relief Foundation",
    location: "Sindhupalchok",
    type: "Verified org",
    category: "Disaster relief (0% fee)",
    raised: 418500,
    goal: 500000,
    donors: 142,
    detail: "Keep what you raise",
  },
  {
    id: 2,
    title: "Dhaka Loom Revival",
    organiser: "Sita Limbu",
    location: "Patan, Lalitpur",
    type: "Individual",
    category: "Reward-based",
    raised: 186000,
    goal: 250000,
    donors: 58,
    detail: "3 limited perks left",
  },
  {
    id: 3,
    title: "School Meals for 120 Kids",
    organiser: "Pokhara Shiksha Trust",
    location: "Kaski",
    type: "Verified org",
    category: "Education & schools",
    raised: 312000,
    goal: 400000,
    donors: 89,
    detail: "Stripe monthly & eSewa",
  },
];

export const categories = [
  "All campaigns",
  "Disaster relief (0% fee)",
  "Medical & emergency",
  "Education & schools",
  "Reward-based",
];

const steps = [
  {
    title: "Browse",
    description:
      "Find verified NGOs, disaster relief, or local causes.",
  },
  {
    title: "Donate",
    description:
      "Give via eSewa or Stripe with 0% default optional tip.",
  },
  {
    title: "Track",
    description:
      "Receive instant email receipts and follow campaign updates.",
  },
];
