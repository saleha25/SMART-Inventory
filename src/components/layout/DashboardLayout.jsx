import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-10">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;