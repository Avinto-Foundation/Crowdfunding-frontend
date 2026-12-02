export default function App() {
  return (
    <div className="min-h-screen bg-light-surface flex items-center justify-center p-gutter-lg">
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md items-start">
        <h1 className="font-headline text-headline-lg text-light-on-surface">FundSpark</h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Theme test: this heading should be a serif font and the button terracotta.
        </p>
        <button className="px-gutter-lg py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container">
          Primary button
        </button>
        <span className="material-symbols-outlined text-[24px]">favorite</span>
      </div>
    </div>
  );
}