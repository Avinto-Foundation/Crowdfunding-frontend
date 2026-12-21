import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import { campaigns, categories } from "../data/campaignData";
import CampaignCard from "../components/CampaignCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";


export default function Browse() {
  const [searchParams,setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";
  const [searchInput, setSearchInput] = useState(search);

  const [category,setCategory] =useState("All campaigns");

  // this function updated the url when the user clicks Search.
function handleSearch() {
  if (searchInput.trim()) {
    setSearchParams({ search: searchInput.trim() });
  } else {
    setSearchParams({});
  }
}

//this filters campaigns according to the search text and selected category.
const filteredCampaigns = campaigns.filter((campaign) => {
  const matchesCategory =
    category === "All campaigns" ||
    campaign.category === category;

  const matchesSearch =
    `${campaign.title} ${campaign.organiser} ${campaign.location} ${campaign.category}`
      .toLowerCase()
      .includes(search.toLowerCase());

  return matchesCategory && matchesSearch;
});


  return (
    <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section">
      <h1 className="font-headline text-headline-lg">
        Browse campaigns
      </h1>

<SearchBar
  search={searchInput}
  setSearch={setSearchInput}
  onSearch={handleSearch}
/>


      <p className="mt-gutter-md">
 {search
    ? `Search results for: ${search}`
    : category}      </p>

 <div className="mt-gutter-lg">
  <CategoryFilter
    categories={categories}
    category={category}
    setCategory={setCategory}
  />
</div>


<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg mt-gutter-xl">
  {filteredCampaigns.map((campaign) => (
    <CampaignCard
  key={campaign.id}
  campaign={campaign}
/>
  ))}
</div>

{filteredCampaigns.length === 0 && (
  <p className="mt-gutter-lg">
    No campaigns found.
  </p>
)}

</div>

  );
}