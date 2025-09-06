// components/Sidebar/PGOwnerSidebar.js
import { Link, NavLink } from "react-router-dom";
import {
  Home,
  Users,
  FileText,
  Settings,
  Plus,
  CircleDollarSign,
} from "lucide-react";

const PGOwnerSidebar = () => (
  <div className="w-[16%] bg-black text-white min-h-screen p-6">
    <nav className="space-y-4">
      <Link
        to="/pg_owner/dashboard"
        className="flex items-center p-3 hover:bg-gray-700 rounded"
      >
        <Home className="mr-2" /> Dashboard
      </Link>
      <Link
        to="/pg_owner/add-property"
        className="flex items-center p-3 hover:bg-gray-700 rounded"
      >
        <Plus className="mr-2" /> Add Property
      </Link>
      <Link
        to="/pg_owner/residents"
        className="flex items-center p-3 hover:bg-gray-700 rounded"
      >
        <Users className="mr-2" /> Residents
      </Link>
      <NavLink
        to="/pg_owner/fees"
        className="flex items-center p-3 hover:bg-gray-700 rounded"
      >
        <CircleDollarSign className="mr-2" />
        Fees
      </NavLink>
      <Link
        to="/pg_owner/reports"
        className="flex items-center p-3 hover:bg-gray-700 rounded"
      >
        <FileText className="mr-2" /> Reports
      </Link>
      <Link
        to="/pg_owner/settings"
        className="flex items-center p-3 hover:bg-gray-700 rounded"
      >
        <Settings className="mr-2" /> Settings
      </Link>
    </nav>
  </div>
);

export default PGOwnerSidebar;
