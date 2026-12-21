import { useParams ,useNavigate} from "react-router-dom";
import { campaigns } from "../data/campaignData";
import BackToCampaigns from "../components/BackToCampaigns";
    
export default function CampaignDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const campaign = campaigns.find(
    (item) => item.id === Number(id)
  );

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

  <p className="text-body-sm mt-2">
    {progressPercentage}% funded
  </p>
</div>


  <div className="bg-white border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm mt-gutter-lg">

<h2 className="font-headline text-headline-md">
  Campaign details
</h2>

      <p>Organiser: {campaign.organiser}</p>
      <p>Location: {campaign.location}</p>
      <p>Category: {campaign.category}</p>
      <p>Donors: {campaign.donors}</p>
      <p>{campaign.detail}</p>
      
      <button
        className="bg-light-primary text-white px-6 py-3 rounded-lg mt-4"
          onClick={() =>  navigate(`/donate/${campaign.id}`)}
      >
        Donate Now
      </button>

    </div>
    </div>

  );
}