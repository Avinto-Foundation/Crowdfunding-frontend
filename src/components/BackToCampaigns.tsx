import { Link } from "react-router-dom";

export default function BackToCampaigns() {
  return (
    <Link
      to="/browse"
      className="inline-block bg-light-primary text-white px-6 py-3 rounded-lg"
    >
      ← Back to campaigns
    </Link>
  );
}