import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";


// Make initials from a full name (e.g. "Sabina Giri" → "SG")
function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [accountOpen, setAccountOpen] = useState(false);

const isOrganiser =
  user?.role === "individual" || user?.role === "organisation";

  const navLink = "whitespace-nowrap text-sm font-medium text-light-on-surface-variant hover:text-light-primary transition-colors";

   function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-xl">
<Link
  to="/"
  className="flex items-center h-16 w-52 overflow-hidden"
>
  <img
    src="/fundspark-logo.png"
    alt="FundSpark"
    className="h-full w-full object-cover scale-110"
  />
</Link>        
  <nav className="hidden md:flex items-center gap-gutter-lg">
            <Link to="/browse" className={navLink}>Browse campaigns</Link>
            {user && user.role !== "donor" &&
             <Link to="/kyc" className={navLink}>
                        Verify account</Link>}
                        
            <Link to="/fees" className={navLink}>How fees work</Link>
              {user && (
  <Link to="/my-donations" className={navLink}>
    My donations
  </Link>
)}

{isOrganiser && (
  <Link to="/my-campaigns" className={navLink}>
    My campaigns
  </Link>
)}
          </nav>
       
       
       
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:inline text-sm">
                
              </span>

              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-variant font-semibold">
                {getInitials(user.full_name)}
              </span>

              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded border border-light-outline-variant whitespace-nowrap"
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded border border-light-outline-variant"
            >
              Log in
            </Link>
          )}

          {(!user || isOrganiser) && (
            <Link
              to={user ? "/create-campaign" : "/signup"}
              className="whitespace-nowrap px-4 py-2 rounded bg-light-primary text-light-on-primary"
            >
              Start a campaign
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}