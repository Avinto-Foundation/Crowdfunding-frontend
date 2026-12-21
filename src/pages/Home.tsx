import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CampaignCard from "../components/CampaignCard";
import SearchBar from "../components/SearchBar";
import { campaigns, categories } from "../data/campaignData";
import CategoryFilter from "../components/CategoryFilter";


const steps = [
  {
    title: "Create a campaign",
    description: "Create a campaign and submit it for approval.",
  },
  {
    title: "Share your campaign",
    description: "Share your campaign with friends and communities.",
  },
  {
    title: "Receive donations",
    description: "Receive donations from supporters across Nepal.",
  },
];

export default function Home() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All campaigns");

  const filteredCampaigns = campaigns.filter(
    (campaign) =>
      category === "All campaigns" ||
      campaign.category === category
  );

function handleSearch() {
  navigate(`/browse?search=${encodeURIComponent(search)}`);
}

  return (
    <>
      {/* Hero Section */}
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">

            {/* Left Side */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
                Fund the change you want to see across Nepal.
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                Support verified organisations and local individuals
                in NPR via eSewa or Stripe, with every rupee tracked
                in a transparent ledger.
              </p>

              {/* Search Bar */}
             <SearchBar
  search={search}
  setSearch={setSearch}
  onSearch={handleSearch}
/>

              {/* Statistics */}
              <div className="flex flex-wrap items-center gap-gutter-xl pt-gutter-sm">

                <div className="flex flex-col">
                  <span className="font-headline text-headline-md">
                    86
                  </span>
                  <span className="text-body-sm text-light-on-surface-variant">
                    live campaigns
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="font-headline text-headline-md">
                    NPR 4.8M
                  </span>
                  <span className="text-body-sm text-light-on-surface-variant">
                    raised this month
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="font-headline text-headline-md">
                    1,240
                  </span>
                  <span className="text-body-sm text-light-on-surface-variant">
                    verified donors
                  </span>
                </div>

              </div>
            </div>

            {/* Right Side */}
            <div className="lg:col-span-5">
              <div className="rounded-md overflow-hidden border border-light-outline-variant bg-white">

                <div className="w-full h-64 md:h-72 bg-light-surface-container-low" />

                <div className="p-gutter-md flex items-center justify-between gap-gutter-sm">
                  <span className="text-body-sm text-light-on-surface-variant">
                    0% platform fee on approved disaster relief
                  </span>

                  <span className="text-label-sm">
                    eSewa & Stripe
                  </span>
                </div>

              </div>
            </div>

          </div>

         {/* Category Filters */}
<CategoryFilter
  categories={categories}
  category={category}
  setCategory={setCategory}
/>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section">

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-gutter-xs mb-gutter-lg">

          <h2 className="font-headline text-headline-md text-light-on-surface">
            Featured campaigns
          </h2>

          <span className="text-body-sm text-light-on-surface-variant">
            Showing {filteredCampaigns.length} live fundraisers
          </span>

        </div>

        {filteredCampaigns.length === 0 && (
          <p className="text-light-on-surface-variant">
            No campaigns found in this category.
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">

          {filteredCampaigns.map((campaign) => (
          <CampaignCard
    key={campaign.id}
    campaign={campaign}
  />
          
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white border-t border-light-outline-variant py-gutter-xl">

        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin">

          <h2 className="font-headline text-headline-md mb-gutter-lg">
            How it works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg text-center">

            {steps.map((step, index) => (
              <div
                key={step.title}
                className="flex flex-col items-center gap-gutter-xs"
              >

                <span className="w-9 h-9 rounded-full bg-light-surface-variant font-headline text-title-md flex items-center justify-center">
                  {index + 1}
                </span>

                <h3 className="font-title text-title-md">
                  {step.title}
                </h3>

                <p className="text-body-sm text-light-on-surface-variant">
                  {step.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Platform Fees */}
      <section className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">

          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-lg">
            <h3 className="font-headline text-headline-md text-light-success">
              0% platform fee
            </h3>
            <p className="font-title text-title-md mt-2">
              Disaster relief
            </p>
            <p className="text-body-sm text-light-on-surface-variant mt-2">
              Approved earthquake, flood, or landslide relief
              campaigns pay no platform fee.
            </p>
          </div>

          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-lg">
            <h3 className="font-headline text-headline-md text-light-primary">
              2% platform fee
            </h3>
            <p className="font-title text-title-md mt-2">
              Verified organisations
            </p>
            <p className="text-body-sm text-light-on-surface-variant mt-2">
              Registered NGOs, schools, and community groups
              approved before going live.
            </p>
          </div>

          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-lg">
            <h3 className="font-headline text-headline-md text-light-primary">
              3% platform fee
            </h3>
            <p className="font-title text-title-md mt-2">
              Individual campaigns
            </p>
            <p className="text-body-sm text-light-on-surface-variant mt-2">
              Launch immediately and verify your ID photo and
              phone before your first payout.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}