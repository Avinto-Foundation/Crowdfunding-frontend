import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import type { Campaign } from "../campaignTypes";
import axios from "axios";

export default function Donate() {
  const { id } = useParams();
  const [amount, setAmount] = useState("");

  const [donationType, setDonationType] = useState<"one_time" | "recurring">(
    "one_time",
  );
  const [frequency, setFrequency] = useState<"monthly" | "yearly">("monthly");

  const [donorName, setDonorName] = useState("");
  const [email, setEmail] = useState("");
  const [tipPercent, setTipPercent] = useState(0);
  const [customTip, setCustomTip] = useState(false);

  const [preview, setPreview] = useState<{
    platform_fee_percent: string;
    platform_fee_amount: string;
    donor_tip_amount: string;
    total_payable_amount: string;
  } | null>(null);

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

  const handleReview = async () => {
    if (donorName === "") {
      setError("Please enter your name");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (
      amount === "" ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      setError("Please enter a valid amount");
      return;
    }

    if (Number(amount) < 100) {
      setError("Minimum donation amount is NPR 100");
      return;
    }

    if (!donorName.trim()) {
      setError("Please enter your name");
      return;
    }

    if (!Number.isFinite(tipPercent) || tipPercent < 0 || tipPercent > 100) {
      setError("Please enter a tip between 0% and 100%");
      return;
    }

    setError("");

    if (donationType === "recurring") {
      setShowReview(true);
      return;
    }

    try {
      const response = await api.post("/donations/preview/", {
        campaign: Number(id),
        donor_name: donorName,
        email: email,
        amount: Number(amount),
        donor_tip_percent: tipPercent,
        payment_method: "khalti",
      });

      setPreview(response.data);
      setShowReview(true);
    } catch (error) {
      console.error("Unable to load donation preview:", error);
      setError("Unable to calculate donation fees. Please try again.");
    }
  };

  async function confirmDonation() {
    setSubmitting(true);
    setError("");

    try {
      // Recurring Stripe payment
      if (donationType === "recurring") {
        const recurring = await api.post("/donations/recurring/create/", {
          campaign: Number(id),
          amount: Number(amount),
          frequency: frequency,
          payment_method: "stripe",
        });

        const payment = await api.post(
          `/payments/stripe/subscription/initiate/${recurring.data.id}/`,
        );

        window.location.href = payment.data.payment_url;
        return;
      }

      const response = await api.post("/donations/create/", {
        campaign: Number(id),
        donor_name: donorName,
        email: email,
        amount: Number(amount),
        donor_tip_percent: Number(tipPercent),
        payment_method: "khalti",
      });

      const donationId = response.data.id;
      const transactionReference = response.data.transaction_reference;

      const payment = await api.post(
        `/payments/khalti/initiate/${donationId}/`,
        {
          transaction_reference: transactionReference,
        },
      );

      window.location.href = payment.data.payment_url;
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error)) {
        console.log(error.response?.data);
      }
      if (axios.isAxiosError(error) && error.response?.status === 503) {
        setError(
          donationType === "recurring"
            ? "Stripe payment service is currently unavailable. Please try again later."
            : "Khalti payment service is currently unavailable. Please try again later.",
        );
      } else {
        setError("Donation failed. Please try again.");
      }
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
      {!isConfirmed && !showReview && (
        <>
          <h1 className="font-headline text-headline-lg">Donate Now</h1>

          <h2 className="text-headline-md mt-4">{campaign.title}</h2>

          <p className="mt-4">Support this campaign by making a donation.</p>
          {/* Donor Name */}
          <div className="mt-4">
            <label htmlFor="donorName">Donator Name</label>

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

          <div className="mb-4">
            <label className="block mb-2 font-medium">Donation Type</label>

            <select
              value={donationType}
              onChange={(e) => {
                setDonationType(e.target.value as "one_time" | "recurring");
                setTipPercent(0);
                setCustomTip(false);
                setError("");
              }}
              className="w-full border rounded-lg p-3"
            >
              <option value="one_time">One-time Donation</option>
              <option value="recurring">Recurring Donation</option>
            </select>
          </div>

          {donationType === "recurring" && (
            <div className="mb-4">
              <label className="block mb-2 font-medium">
                Donation Frequency
              </label>

              <select
                value={frequency}
                onChange={(e) =>
                  setFrequency(e.target.value as "monthly" | "yearly")
                }
                className="w-full border rounded-lg p-3"
              >
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          )}

          {donationType === "recurring" && (
            <div className="mb-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
              Recurring donations are processed through Stripe.
            </div>
          )}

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

          {/* Donor Tip */}
          {donationType === "one_time" && (
            <div className="mt-4">
              <label htmlFor="tip">Optional Donor Tip</label>

              <select
                id="tip"
                value={customTip ? "custom" : tipPercent.toString()}
                onChange={(e) => {
                  const value = e.target.value;
                  setCustomTip(value === "custom");
                  setTipPercent(Number(e.target.value));
                }}
                className="border rounded-lg p-3 w-full mt-2"
              >
                <option value="0">0%</option>
                <option value="5">5%</option>
                <option value="10">10%</option>
                <option value="custom">Custom</option>
              </select>
              {customTip && (
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  placeholder="Enter custom tip %"
                  value={tipPercent}
                  onChange={(e) => setTipPercent(Number(e.target.value))}
                  className="border rounded-lg p-3 w-full mt-2"
                />
              )}
            </div>
          )}

          {/* Continue Button */}
          {error && <p className="text-red-600 mt-3">{error}</p>}
          <button
            className="bg-light-primary text-white px-6 py-3 rounded-lg mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={submitting}
            onClick={handleReview}
          >
            Continue
          </button>
        </>
      )}

      {/* Review Donation */}
      {showReview && (donationType === "recurring" || preview) && (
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

          <p className="mt-2">
            <strong>Donation Type:</strong>{" "}
            {donationType === "recurring" ? "Recurring" : "One-time"}
          </p>

          {donationType === "recurring" && (
            <p className="mt-2">
              <strong>Frequency:</strong> {frequency}
            </p>
          )}

          {donationType === "one_time" && preview && (
            <>
              <p className="mt-2">
                <strong>Donor Tip:</strong> {tipPercent}%
              </p>

              <p className="mt-2">
                <strong>Tip Amount:</strong> NPR{preview.donor_tip_amount}
              </p>

              <p className="mt-2">
                <strong>Platform Fee ({preview.platform_fee_percent}%):</strong>{" "}
                NPR {preview.platform_fee_amount}
              </p>

              <p className="mt-2">
                <strong>Total Payable Amount:</strong> NPR
                {preview.total_payable_amount}
              </p>
            </>
          )}

          {donationType === "recurring" && (
            <p className="mt-2">
              Payment will be processed through Stripe. Final charge will be
              shown at checkout.
            </p>
          )}

          <button
            className="border rounded-lg px-6 py-2 mt-4"
            onClick={() => {
              setShowReview(false);
              setError("");
            }}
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
