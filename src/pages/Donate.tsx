import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import type { Campaign } from "../campaignTypes";

export default function Donate() {
  const { id } = useParams();
  const [amount, setAmount] = useState("");
  const [donorName, setDonorName] = useState("");
  const [email, setEmail] = useState("");
  const [showReview, setShowReview] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCampaign() {
      try {
        const response = await api.get("/campaigns/");

        const item = response.data.find(
          (campaign: any) => campaign.id === Number(id),
        );

        if (item) {
          setCampaign({
            id: item.id,
            title: item.title,
            organiser: item.organiser_email,
            location: "Not specified",
            type: item.funding_model,
            category: item.category,
            raised: 0,
            goal: Number(item.goal_amount),
            donors: 0,
            detail: "Support this campaign.",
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

  async function confirmDonation() {
    setSubmitting(true);
    setError("");

    try {
      await api.post("/donations/create/", {
        campaign: Number(id),
        donor_name: donorName,
        email: email,
        amount: Number(amount),
      });

      setIsConfirmed(true);
      setShowReview(false);
    } catch (error) {
      console.error(error);
      setError("Donation failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <p className="p-6">Loading campaign...</p>;
  }

  if (!campaign) {
    return <h1>Campaign not found</h1>;
  }

  return (
    <div className="max-w-[1200px] mx-auto px-gutter-md py-section">
      {/* Donation form */}
      {!isConfirmed && (
        <>
          <h1 className="font-headline text-headline-lg">Donate Now</h1>

          <h2 className="text-headline-md mt-4">{campaign.title}</h2>

          <p className="mt-4">Support this campaign by making a donation.</p>
          {/* Donor Name */}
          <div className="mt-4">
            <label htmlFor="amount">Donator Name</label>

            <input
              id="donorName"
              type="text"
              placeholder="Enter your name"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              className="border rounded-lg p-3 w-full mt-2"
            />
          </div>
          {/* Email */}
          <div className="mt-4">
            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-lg p-3 w-full mt-2"
            />
          </div>

          {/* Donation Amount */}
          <div className="mt-4">
            <label htmlFor="amount">Donation Amount (NPR)</label>

            <input
              id="amount"
              type="number"
              min="1"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="border rounded-lg p-3 w-full mt-2"
            />
          </div>

          {/* Continue Button */}
          <button
            className="bg-light-primary text-white px-6 py-3 rounded-lg mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={
              donorName.trim() === "" ||
              email.trim() === "" ||
              Number(amount) <= 0
            }
            onClick={() => {
              setShowReview(true);
            }}
          >
            Continue
          </button>
        </>
      )}

      {/* Review Donation */}
      {showReview && (
        <div className="border rounded-lg p-5 mt-6">
          <h2 className="text-headline-md">Review Donation</h2>

          <p className="mt-3">
            <strong>Campaign:</strong> {campaign.title}
          </p>

          <p className="mt-2">
            <strong>Donor Name:</strong> {donorName}
          </p>

          <p className="mt-2">
            <strong>Email:</strong> {email}
          </p>

          <p className="mt-2">
            <strong>Amount:</strong> NPR {amount}
          </p>

          <button
            className="border rounded-lg px-6 py-2 mt-4"
            onClick={() => setShowReview(false)}
          >
            Edit Details
          </button>
          {error && <p className="text-red-600">{error}</p>}

          <button
            className="bg-light-primary text-white rounded-lg px-6 py-2 mt-4 ml-3"
            disabled={submitting}
            onClick={confirmDonation}
          >
            {submitting ? "Saving..." : "Confirm Donation"}{" "}
          </button>
        </div>
      )}

      {/* Confirmed Donation */}
      {isConfirmed && (
        <div className="border rounded-lg p-5 mt-6">
          <h2 className="text-headline-md">Donation Confirmed</h2>

          <p className="mt-3">Thank you, {donorName}!</p>

          <p className="mt-2">
            Your donation of NPR {amount} has been confirmed.
          </p>

          <p className="mt-2">Campaign: {campaign.title}</p>

          <Link
            to="/browse"
            className="inline-block bg-light-primary text-white px-6 py-3 rounded-lg mt-4"
          >
            ← Back to Campaigns
          </Link>
        </div>
      )}
    </div>
  );
}
