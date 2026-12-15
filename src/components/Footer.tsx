export default function Footer() {
  return (
    <footer className="bg-light-secondary text-light-on-secondary py-gutter-lg">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
        <p className="font-body text-body-sm text-light-surface-container-high">
          © 2026 FundSpark · Transparent crowdfunding in NPR via eSewa and Stripe.
        </p>
        <p className="font-body text-body-sm text-light-surface-container">
          7-day first payout hold · Optional 0% default donor tip
        </p>
      </div>
    </footer>
  );
}