import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <div className="print:hidden">
        <Navbar />
      </div>
      <main className="flex-1">
        <Outlet />
      </main>
      <div className="print:hidden">
        <Footer />
      </div>{" "}
    </div>
  );
}
