import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Home() {
  const { user, logout } = useAuth();

  return (
    <main className="min-h-screen bg-light-surface flex items-center justify-center p-gutter-lg">
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md items-start">
        <h1 className="font-headline text-headline-lg text-light-on-surface">FundSpark</h1>
        {user ? (
          <>
            <p className="font-body text-body-md text-light-on-surface">
              Hello, {user.full_name} ({user.role})
            </p>
            <button onClick={logout} className="px-gutter-lg py-2 rounded bg-light-primary text-light-on-primary font-label text-label-lg">
              Log out
            </button>
          </>
        ) : (
          <Link to="/login" className="font-label text-label-lg underline">Log in</Link>
        )}
      </div>
    </main>
  );
}