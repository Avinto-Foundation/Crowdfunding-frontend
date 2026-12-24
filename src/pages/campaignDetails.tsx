import { useEffect, useState } from "react";
import api from "../api";
import type { Campaign } from "../campaignTypes";
import { useParams, useNavigate } from "react-router-dom";
import BackToCampaigns from "../components/BackToCampaigns";

export default function CampaignDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCampaign() {
      try {
        const response = await api.get(`/campaigns/${id}/`, {
          headers: {
            Authorization: null,
          },
        });

        const item = response.data;

        if (item) {
          setCampaign({
            id: item.id,
            title: item.title,
            organiser: item.organiser_email,
            location: "Not specified",
            type: item.funding_model,
            category: item.category,
            raised: Number(item.raised ?? 0),
            goal: Number(item.goal_amount),
            donors: Number(item.donors ?? 0),
            detail: item.story || "No description available.",
          });
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchCampaign();
  }, [id]);

  if (loading) {
    return <p className="p-6">Loading campaign details...</p>;
  }

  if (!campaign) {
    return (
      <div style={{ padding: "30px" }}>
        <h1>Campaign not found.</h1>

        <BackToCampaigns />
      </div>
    );
  }

  const progress =
    campaign.goal > 0
      ? Math.min((campaign.raised / campaign.goal) * 100, 100)
      : 0;

  const progressPercentage = Math.round(progress);

  return (
    <div className="max-w-[1200px] mx-auto px-gutter-md py-section">
      <BackToCampaigns />

      <h1 className="font-headline text-headline-lg mt-gutter-lg">
        {campaign.title}
      </h1>

      <div className="mt-gutter-lg bg-white border border-light-outline-variant rounded-lg p-gutter-lg">
        <p className="font-headline text-headline-md">
          NPR {campaign.raised.toLocaleString()}
        </p>

        <p className="text-body-sm text-light-on-surface-variant">
          Goal: NPR {campaign.goal.toLocaleString()}
        </p>

        <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden mt-gutter-md">
          <div
            className="h-full bg-light-primary rounded-full"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <p className="text-body-sm mt-2">{progressPercentage}% funded</p>
      </div>

      <div className="bg-white border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm mt-gutter-lg">
        <h2 className="font-headline text-headline-md">Campaign details</h2>

        <p>Organiser: {campaign.organiser}</p>
        <p>Location: {campaign.location}</p>
        <p>Category: {campaign.category}</p>
        <p>Donors: {campaign.donors}</p>
        <p>{campaign.detail}</p>

        <button
          className="bg-light-primary text-white px-6 py-3 rounded-lg mt-4"
          onClick={() => navigate(`/donate/${campaign.id}`)}
        >
          Donate Now
        </button>
      </div>
    </div>
  );
}
