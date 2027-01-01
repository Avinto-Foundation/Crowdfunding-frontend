import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api";

type Receipt = {
  id: number;
  donor_name: string;
  campaign_title: string;
  amount: string;
  transaction_reference: string;
  payment_method: string;
  status: string;
  created_at: string;
};

export default function DonationReceipt() {
  const { id } = useParams();
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReceipt() {
      try {
        const response = await api.get(`/donations/${id}/receipt/`);
        setReceipt(response.data);
      } catch {
        setError("Receipt not found or unavailable.");
      } finally {
        setLoading(false);
      }
    }

    fetchReceipt();
  }, [id]);

  if (loading) return <p className="p-6">Loading receipt...</p>;

  if (error || !receipt) {
    return <p className="p-6 text-red-600">{error}</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="border rounded-lg p-6">
        <h1 className="text-headline-lg">Donation Receipt</h1>

        <p className="mt-4">Donor: {receipt.donor_name}</p>
        <p className="mt-2">Campaign: {receipt.campaign_title}</p>
        <p className="mt-2">Amount: NPR {receipt.amount}</p>
        <p className="mt-2">Status: {receipt.status}</p>
        <p className="mt-2">Payment: {receipt.payment_method}</p>
        <p className="mt-2 break-all">
          Transaction Reference: {receipt.transaction_reference}
        </p>
        <p className="mt-2">
          Date: {new Date(receipt.created_at).toLocaleDateString()}
        </p>
      </div>

      <div className="flex gap-3 mt-4 print:hidden">
        <button
          onClick={() => window.print()}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg"
        >
          Print Receipt
        </button>

        <Link to="/my-donations" className="px-4 py-2 border rounded-lg">
          Back to My Donations
        </Link>
      </div>
    </div>
  );
}
