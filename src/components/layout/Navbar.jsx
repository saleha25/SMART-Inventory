import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user } = useAuth();

  return (
    <div className="bg-white/80 backdrop-blur-lg border-b shadow-sm px-8 py-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold text-gray-700">
        Smart Inventory System
      </h1>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500 capitalize">
          {user?.role}
        </span>

        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-1 rounded-full text-xs font-medium shadow">
          {user?.email}
        </div>
      </div>
    </div>
  );
};

export default Navbar;