import { Outlet } from "react-router-dom"
import AdminSidebar from "../pages/AdminSidebar.jsx";

const AdminLayout = () => {
  return (
    <div>
      <AdminSidebar />
      <div className="bg-[#090f1b] min-h-screen w-full pl-[200px]">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout