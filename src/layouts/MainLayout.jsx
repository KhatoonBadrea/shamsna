import { Outlet } from "react-router";
import Navbar from "./Navbar";
// import Footer from "./Footer";

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F8F2]">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      {/* <Footer /> */}
    </div>
  );
}

export default MainLayout;