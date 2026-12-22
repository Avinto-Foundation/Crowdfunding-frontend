import {useEffect,useState,type ChangeEvent, type FormEvent} from "react";
import { KycRecord } from "../types";
import api, {errorText, getMyKyc } from "../api";
import { Link } from "react-router-dom";


export default function CreateCampaign() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("education");
  const [story, setStory] = useState("");
  const [fundingModel, setFundingModel] = useState("keep_what_you_raise");
  const [goalAmount, setGoalAmount] = useState("");
  const [deadline, setDeadline] = useState("");
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [kyc, setKyc] = useState<KycRecord | null>(null);
  const [loadingKyc, setLoadingKyc] = useState(true);
  const [error, setError] = useState("");
  const [submitting,setSubmitting] = useState(false);
  const [success,setSuccess] = useState("");
const [submittingReview, setSubmittingReview] = useState(false);

 const [campaignId, setCampaignId] = useState<number | null>(() => {
  const savedId = localStorage.getItem("campaignId");
  return savedId ? Number(savedId) : null;
});

  useEffect(() => {
  async function checkKyc() {
    const data = await getMyKyc();
    setKyc(data);
    setLoadingKyc(false);
  }

  checkKyc();
}, []);


if (loadingKyc) {
  return <p className="p-6">Checking your KYC status...</p>;
}

if (!kyc || kyc.status !== "approved") {
  return (
    <main className="max-w-[800px] mx-auto p-6">
      <h1 className="text-2xl font-bold">KYC Verification Required</h1>

      <p className="mt-3">
        You must have approved KYC verification before creating a campaign.
      </p>

      {kyc?.status === "pending" && (
        <p className="mt-2">Your KYC is waiting for approval.</p>
      )}

      {kyc?.status === "rejected" && (
        <p className="mt-2">
          Your KYC was rejected. Please update your KYC information.
          {kyc.rejection_reason && ` Reason: ${kyc.rejection_reason}`}
        </p>
      )}

      <Link
        to="/kyc"
        className="inline-block mt-4 bg-light-primary text-white px-6 py-3 rounded-lg"
      >
        Go to KYC Verification
      </Link>
    </main>
  );
}


  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setCoverImage(file);
  }

async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  setError("");
  setSuccess("");
  setSubmitting(true);

  const formData = new FormData();

  formData.append("title", title);
  formData.append("category", category);
  formData.append("story", story);
  formData.append("funding_model", fundingModel);
  formData.append("goal_amount", goalAmount);

  if (deadline) {
    formData.append("deadline", deadline);
  }

  if (coverImage) {
    formData.append("cover_image", coverImage);
  }

  try {
    const response = await api.post("/campaigns/", formData);

    setCampaignId(response.data.id);

    localStorage.setItem("campaignId", String(response.data.id));

    setSuccess(
      `Campaign saved successfully! Campaign ID: ${response.data.id}`
    );
  } catch (err) {
    setError(errorText(err));
  } finally {
    setSubmitting(false);
  }
}


async function handleSubmitForReview() {
  if (!campaignId) return;

  setSubmittingReview(true);
  setError("");
  setSuccess("");

  try {
    await api.post(`/campaigns/${campaignId}/submit/`);

    setSuccess("Campaign submitted successfully! Waiting for admin approval.");

    localStorage.removeItem("campaignId");
    setCampaignId(null);

  } catch (err) {
    setError(errorText(err));
  } finally {
    setSubmittingReview(false);
  }
}

  return (
    <main className="max-w-[800px] mx-auto px-gutter-md md:px-page-margin py-section">
      <h1 className="font-headline text-headline-lg text-light-on-surface">
        Create a Campaign
      </h1>

      <p className="mt-2 text-light-on-surface-variant">
        Share your story and start raising funds.
      </p>

      {error && (
  <p className="mt-4 text-red-600 font-medium">
    {error}
  </p>
)}

{success && (
  <p className="mt-4 text-green-600 font-medium">
    {success}
  </p>
)}

      <form
        onSubmit={handleSubmit}
        className="mt-8 flex flex-col gap-5 rounded-soft border border-light-outline-variant bg-light-surface-container-lowest p-6"
      >
        {/* Campaign Title */}
        <div>
          <label htmlFor="title">Campaign Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={120}
            required
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="Enter campaign title"
          />
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg p-3 mt-2"
          >
            <option value="education">Education</option>
            <option value="health">Health</option>
            <option value="disaster_relief">Disaster Relief</option>
            <option value="environment">Environment</option>
            <option value="animals">Animals</option>
            <option value="community">Community</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Campaign Story */}
        <div>
          <label htmlFor="story">Campaign Story</label>
          <textarea
            id="story"
            value={story}
            onChange={(e) => setStory(e.target.value)}
            required
            rows={6}
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="Explain why you are raising funds..."
          />
        </div>

        {/* Funding Model */}
        <div>
          <label htmlFor="fundingModel">Funding Model</label>
          <select
            id="fundingModel"
            value={fundingModel}
            onChange={(e) => setFundingModel(e.target.value)}
            className="w-full border rounded-lg p-3 mt-2"
          >
            <option value="all_or_nothing">All or Nothing</option>
            <option value="keep_what_you_raise">Keep What You Raise</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>

        {/* Goal Amount */}
        <div>
          <label htmlFor="goalAmount">Goal Amount (NPR)</label>
          <input
            id="goalAmount"
            type="number"
            min="1"
            step="0.01"
            value={goalAmount}
            onChange={(e) => setGoalAmount(e.target.value)}
            required
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="Enter target amount"
          />
        </div>

        {/* Deadline */}
        <div>
          <label htmlFor="deadline">Campaign Deadline</label>
          <input
            id="deadline"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="w-full border rounded-lg p-3 mt-2"
          />
        </div>

        {/* Cover Image */}
        <div>
          <label htmlFor="coverImage">Campaign Cover Image</label>
          <input
            id="coverImage"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border rounded-lg p-3 mt-2"
          />
          {coverImage && (
            <p className="mt-2 text-sm">
              Selected image: {coverImage.name}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="bg-light-primary text-white px-6 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? "Saving..." : "Save Campaign"}
        </button>
      </form>

      {campaignId && (
  <button
    type="button"
    onClick={handleSubmitForReview}
    disabled={submittingReview}
    className="mt-4 bg-green-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
  >
    {submittingReview ? "Submitting..." : "Submit for Review"}
  </button>
)}

    </main>
  );
}
