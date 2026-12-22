export type Campaign = {
  id: number;
  title: string;
  organiser: string;
  location: string;
  type: string;
  category: string;
  raised: number;
  goal: number;
  donors: number;
  detail: string;
  coverImage?: string; // Optional property for cover image URL
};