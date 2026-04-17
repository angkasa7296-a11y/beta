import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function MainLayout() {
  return (
    <div className="flex h-auto min-h-screen w-full flex-col bg-background font-body text-on-surface overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
