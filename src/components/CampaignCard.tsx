
import { Link } from "react-router-dom";
import type { Campaign } from "../campaignTypes";


type Props = {
  campaign: Campaign;
};

export default function CampaignCard({ campaign }: Props) {
 const progress =
  campaign.goal > 0
    ? Math.min((campaign.raised / campaign.goal) * 100, 100)
    : 0;

const progressPercentage = Math.round(progress);

  return (
    <article className="bg-white border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between">
      <div>
      {/* Campaign image */}
<div className="relative bg-light-surface-container-low">
  {campaign.coverImage ? (
    <img
      src={campaign.coverImage}
      alt={campaign.title}
      className="w-full h-48 object-cover"
      onError={(e) => {
        e.currentTarget.style.visibility = "hidden";
      }}
    />
  ) : (
    <div className="w-full h-48" />
  )}

  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-white text-success text-label-sm">
    Live
  </span>
</div>
        </div>

        {/* Campaign information */}
        <div className="p-gutter-lg pb-0 flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap gap-gutter-xs">
            <span className="px-2.5 py-1 rounded-full bg-light-surface-variant text-label-sm">
              {campaign.type}
            </span>

            <span className="px-2.5 py-1 rounded-full bg-light-secondary-container text-label-sm">
              {campaign.category}
            </span>
          </div>

          <h3 className="font-title text-title-lg text-light-on-surface">
            {campaign.title}
          </h3>

          <p className="text-body-sm text-light-on-surface-variant">
            by {campaign.organiser} · {campaign.location}
          </p>
        </div>
     


      {/* Campaign progress */}
      <div className="p-gutter-lg flex flex-col gap-gutter-xs">
        <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
          <div
            className="h-full bg-light-primary rounded-full"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <span className="font-mono text-mono-md">
          NPR {campaign.raised.toLocaleString()}
        </span>

        <span className="text-body-sm text-light-on-surface-variant">
  {progressPercentage}% funded
</span>

        <span className="text-body-sm text-light-on-surface-variant">
          Goal: NPR {campaign.goal.toLocaleString()}
        </span>

        <p className="text-body-sm text-light-on-surface-variant">
          {campaign.donors} donors · {campaign.detail}
        </p>

        <Link
          to={`/campaigns/${campaign.id}`}
          className="w-full inline-flex items-center justify-center py-2 rounded bg-light-primary text-white font-label text-label-lg"
        >
          View campaign
        </Link>
      </div>
    </article>
  );
}
