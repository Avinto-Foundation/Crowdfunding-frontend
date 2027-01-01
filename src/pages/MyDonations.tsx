import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

type MyDonation = {
  id: number;
  campaign: number;
  campaign_title: string;
  amount: string;
  status: string;
  created_at: string;
};

export default function MyDonations() {
  const [donations, setDonations] = useState<MyDonation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDonations() {
      try {
        const response = await api.get("/donations/my/");
        setDonations(response.data);
      } catch (error) {
        console.error("Unable to load donations:", error);
        setError("Unable to load your donations.");
      } finally {
        setLoading(false);
      }
    }

    fetchDonations();
  }, []);

  if (loading) return <p className="p-6">Loading donations...</p>;

  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="max-w-[1200px] mx-auto px-gutter-md py-section">
      <h1 className="text-headline-lg">My Donations</h1>

      {donations.length === 0 && <p className="mt-4">No donations found.</p>}

      {donations.map((donation) => (
        <div key={donation.id} className="border rounded-lg p-5 mt-4">
          <h2 className="text-headline-md">{donation.campaign_title}</h2>

          <p className="mt-2">Amount: NPR {donation.amount}</p>

          <p className="mt-2">Status: {donation.status}</p>

          <p className="mt-2">
            Date: {new Date(donation.created_at).toLocaleDateString()}
          </p>

          <div className="flex gap-3 mt-4">
            <Link
              to={`/campaigns/${donation.campaign}`}
              className="inline-block px-4 py-2 bg-purple-600 text-white rounded-lg"
            >
              View Campaign
            </Link>

            {donation.status === "successful" && (
              <Link
                to={`/donations/${donation.id}/receipt`}
                className="inline-block px-4 py-2 bg-green-600 text-white rounded-lg"
              >
                View Receipt
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
