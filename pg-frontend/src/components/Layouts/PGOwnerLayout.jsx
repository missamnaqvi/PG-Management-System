import { Outlet } from "react-router-dom";
import PGOwnerSidebar from "../Sidebar/PGOwnerSidebar.js";

const PGOwnerLayout = () => (
  <div className="flex">
    <PGOwnerSidebar />
    <main className="flex-grow p-6 bg-gray-100 w-[84%]">
      <Outlet />
    </main>
  </div>
);

export default PGOwnerLayout;
