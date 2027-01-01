import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Kyc from "./pages/Kyc";
import CampaignDetails from "./pages/CampaignDetails";
import Donate from "./pages/Donate";
import CreateCampaign from "./pages/CreateCampaign";
import MyCampaigns from "./pages/MyCampaigns";
import EditCampaign from "./pages/EditCampaign";
import MyDonations from "./pages/MyDonations";
import DonationReceipt from "./pages/DonationReceipt";

function ComingSoon({ title }: { title: string }) {
  return (
    <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section">
      <h1 className="font-headline text-headline-lg text-light-on-surface">
        {title}
      </h1>
      <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-md">
        Coming soon.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* No navbar/footer */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      {/* With navbar + footer */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/donate/:id" element={<Donate />} />
        <Route path="/campaigns/:id" element={<CampaignDetails />} />
        <Route
          path="/create-campaign"
          element={
            <ProtectedRoute roles={["individual", "organisation"]}>
              <CreateCampaign />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-campaigns"
          element={
            <ProtectedRoute roles={["individual", "organisation"]}>
              <MyCampaigns />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-campaign/:id"
          element={
            <ProtectedRoute roles={["individual", "organisation"]}>
              <EditCampaign />
            </ProtectedRoute>
          }
        />

        {/* Verify account — individuals and organisations only */}
        <Route
          path="/kyc"
          element={
            <ProtectedRoute roles={["individual", "organisation"]}>
              <Kyc />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-donations"
          element={
            <ProtectedRoute>
              <MyDonations />
            </ProtectedRoute>
          }
        />

        <Route
          path="/donations/:id/receipt"
          element={
            <ProtectedRoute>
              <DonationReceipt />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<ComingSoon title="Page" />} />
      </Route>
    </Routes>
  );
}
