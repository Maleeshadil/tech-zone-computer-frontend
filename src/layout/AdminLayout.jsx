import { Outlet } from "react-router-dom";
import AdminSidebar from "../pages/AdminSidebar.jsx";
import AdminTopBar from "../components/AdminTopBar.jsx";

const AdminLayout = () => {
  return (
    <div className="flex">
      <AdminSidebar />
      <div className="w-full lg:w-[calc(100%-250px)] min-h-screen lg:ml-[250px] bg-[#050a16] p-4">
        <AdminTopBar />
        <Outlet />
      </div>
    </div>
  );
};
{
  /*bg-[#090f1b] */
}

export default AdminLayout