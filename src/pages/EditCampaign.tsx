import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import api, { errorText } from "../api";

type Campaign = {
  title: string;
  category: string;
  story: string;
  funding_model: string;
  goal_amount: string;
  deadline: string | null;
  status: string;
  is_locked: boolean;
};

export default function EditCampaign() {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [story, setStory] = useState("");
  const [fundingModel, setFundingModel] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [deadline, setDeadline] = useState("");
  const [coverImage, setCoverImage] = useState<File | null>(null);

  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadCampaign() {
      try {
        const response = await api.get(`/campaigns/${id}/`);
        const data = response.data;

        setCampaign(data);
        setTitle(data.title);
        setCategory(data.category);
        setStory(data.story);
        setFundingModel(data.funding_model);
        setGoalAmount(String(data.goal_amount));
        setDeadline(data.deadline || "");
      } catch (err) {
        setError(errorText(err));
      } finally {
        setLoading(false);
      }
    }

    loadCampaign();
  }, [id]);

  async function handleSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");
    setSaved(false);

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
      await api.patch(`/campaigns/${id}/`, formData);
      setSuccess("Campaign updated successfully!");
      setSaved(true);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleSubmitForReview() {
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await api.post(`/campaigns/${id}/submit/`);
      setSuccess("Campaign submitted for review!");
      setCampaign((previous) =>
        previous ? { ...previous, status: "pending" } : null,
      );
      setSaved(false);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <p className="p-6">Loading campaign...</p>;

  if (!campaign) {
    return <p className="p-6">{error || "Campaign not found."}</p>;
  }

  if (campaign.is_locked || !["draft", "rejected"].includes(campaign.status)) {
    return (
      <main className="p-6">
        <p>This campaign cannot be edited.</p>
        {success && <p className="text-green-600">{success}</p>}
        <Link to="/my-campaigns" className="text-light-primary">
          Back to My Campaigns
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-[800px] mx-auto px-gutter-md py-section">
      <h1 className="font-headline text-headline-lg">Edit Campaign</h1>

      {error && <p className="mt-4 text-red-600">{error}</p>}
      {success && <p className="mt-4 text-green-600">{success}</p>}

      <form
        onSubmit={handleSave}
        onChange={() => {
          setSaved(false);
          setSuccess("");
        }}
        className="mt-8 flex flex-col gap-5 rounded-soft border p-6"
      >
        <div>
          <label htmlFor="title">Campaign Title</label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={120}
            required
            className="w-full border rounded-lg p-3 mt-2"
          />
        </div>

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

        <div>
          <label htmlFor="story">Campaign Story</label>
          <textarea
            id="story"
            value={story}
            onChange={(e) => setStory(e.target.value)}
            required
            rows={6}
            className="w-full border rounded-lg p-3 mt-2"
          />
        </div>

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
          />
        </div>

        <div>
          <label htmlFor="deadline">Campaign Deadline</label>
          <input
            id="deadline"
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="w-full border rounded-lg p-3 mt-2"
          />
        </div>

        <div>
          <label htmlFor="coverImage">Change Cover Image</label>
          <input
            id="coverImage"
            type="file"
            accept="image/*"
            onChange={(e) => setCoverImage(e.target.files?.[0] ?? null)}
            className="w-full border rounded-lg p-3 mt-2"
          />
        </div>

        <button
          type="submit"
          disabled={saving || submitting}
          className="bg-light-primary text-white px-6 py-3 rounded-lg disabled:opacity-50"
        >
          {saving ? "Saving..." : "Update Campaign"}
        </button>
      </form>

      {saved && (
        <button
          type="button"
          onClick={handleSubmitForReview}
          disabled={submitting}
          className="mt-4 bg-green-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Submit for Review"}
        </button>
      )}

      <Link to="/my-campaigns" className="inline-block mt-4 text-light-primary">
        Back to My Campaigns
      </Link>
    </main>
  );
}
