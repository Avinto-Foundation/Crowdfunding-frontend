import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

type MyCampaign = {
  id: number;
  title: string;
  status: string;
  rejection_reason: string;
  is_locked: boolean;
};

export default function MyCampaigns() {
  const [campaigns, setCampaigns] = useState<MyCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCampaigns() {
      try {
        const response = await api.get("/my-campaigns/");
        setCampaigns(response.data);
      } catch (error) {
        console.log("Unable to load your campaigns:", error);
        setError("Unable to load your campaigns.");
      } finally {
        setLoading(false);
      }
    }

    fetchCampaigns();
  }, []);

  if (loading) return <p className="p-6">Loading campaigns...</p>;

  if (error) return <p className="p-6">{error}</p>;

  return (
    <div className="max-w-[1200px] mx-auto px-gutter-md py-section">
      <h1 className="text-headline-lg">My Campaigns</h1>

      {campaigns.length === 0 && <p className="mt-4">No campaigns found.</p>}

      {campaigns.map((campaign) => (
        <div key={campaign.id} className="border rounded-lg p-5 mt-4">
          <h2 className="text-headline-md">{campaign.title}</h2>

          <p className="mt-2">Status: {campaign.status}</p>

          {campaign.status === "rejected" && (
            <p className="mt-2 text-red-600">
              Rejection Reason: {campaign.rejection_reason}
            </p>
          )}

          {(campaign.status === "draft" || campaign.status === "rejected") &&
            !campaign.is_locked && (
              <Link
                to={`/edit-campaign/${campaign.id}`}
                className="inline-block mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg"
              >
                Edit Campaign
              </Link>
            )}
        </div>
      ))}
    </div>
  );
}
