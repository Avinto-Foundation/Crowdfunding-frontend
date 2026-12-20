import { useParams, Link } from "react-router-dom";
import { campaigns } from "./Home";

export default function CampaignDetails() {
  const { id } = useParams();

  const campaign = campaigns.find(
    (item) => item.id === Number(id)
  );

  if (!campaign) {
    return (
      <div style={{ padding: "30px" }}>
        <h1>Campaign not found.</h1>

        <Link
          to="/browse"
          style={{
            display: "inline-block",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            padding: "12px 24px",
            borderRadius: "8px",
            textDecoration: "none",
            marginTop: "16px"
          }}
        >
        ← Back to campaigns    
            </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-gutter-md py-section">
      <Link
        to="/browse"
        style={{
          display: "inline-block",
          backgroundColor: "#2563eb",
          color: "#ffffff",
          padding: "12px 24px",
          borderRadius: "8px",
          textDecoration: "none"
        }}
      >
       ← Back to campaigns
      </Link>

      <h1 className="font-headline text-headline-lg mt-gutter-lg">
        {campaign.title}
      </h1>

      <p>Organiser: {campaign.organiser}</p>
      <p>Location: {campaign.location}</p>
      <p>Category: {campaign.category}</p>
      <p>Raised: NPR {campaign.raised.toLocaleString()}</p>
      <p>Goal: NPR {campaign.goal.toLocaleString()}</p>
      <p>Donors: {campaign.donors}</p>
      <p>{campaign.detail}</p>
    </div>
  );
}