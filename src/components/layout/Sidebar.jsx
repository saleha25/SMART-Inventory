import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const linkStyle = (path) =>
    `px-4 py-3 rounded-lg transition-all duration-300 ${
      location.pathname === path
        ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg"
        : "hover:bg-gray-800 hover:translate-x-1"
    }`;

  return (
    <div className="w-64 min-h-screen bg-[#0f172a] text-gray-300 p-6 shadow-xl">
      <h2 className="text-3xl font-bold text-white mb-10 tracking-wide">
        Inventory
      </h2>

      <nav className="flex flex-col gap-4 text-sm font-medium">
        <Link to="/" className={linkStyle("/")}>
          Dashboard
        </Link>

        <Link to="/products" className={linkStyle("/products")}>
          Products
        </Link>

        <Link
          to="/login"
          className="mt-10 text-red-400 hover:text-red-500 transition"
        >
          Logout
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;