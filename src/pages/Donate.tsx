import { useState } from "react";
import { useParams } from "react-router-dom";
import { campaigns } from "../data/campaignData";



export default function Donate() {
  const { id } = useParams();
  const[amount,setAmount] = useState(0);

  const campaign = campaigns.find(
    (item) => item.id === Number(id)
  );

  if (!campaign) {
    return (
    <h1>Campaign not found</h1>
  );
}

  return (
    <div className="max-w-[1200px] mx-auto px-gutter-md py-section">
      <h1 className="font-headline text-headline-lg">
        Donate Now
      </h1>

       <h2 className="text-headline-md mt-4">
        {campaign.title}
      </h2>

      <p className="mt-4">
        Support this campaign by making a donation.
      </p>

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

  <button
  className="bg-light-primary text-white px-6 py-3 rounded-lg mt-4"
  disabled={Number(amount) <= 0}
    onClick={() => alert(`Donation amount: NPR ${amount}`)}

>
  Continue
</button>

  </div>
    </div>
  );
}