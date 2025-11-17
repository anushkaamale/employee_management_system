import { Link } from "react-router-dom";

function WelcomeMenu() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="bg-blue-500 text-white shadow-md">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-6 py-2">
        
        {/* LEFT — Logo */}
        <div className="flex items-center gap-2">
          <i className="fas fa-users-cog text-white text-2xl"></i>
          <span className="text-lg font-semibold">Employee Management</span>
        </div>

        {/* CENTER — Navigation Links */}
        <div className="flex-1 flex justify-center items-center gap-6">
          {!token ? (
            <>
              <Link to="/login" className="hover:text-yellow-200 transition duration-200">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-yellow-400 text-blue-800 px-3 py-1 rounded-lg hover:bg-yellow-300 transition duration-200"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/" className="hover:text-yellow-200 transition duration-200">
                Home
              </Link>
              <Link to="/about" className="hover:text-yellow-200 transition duration-200">
                About
              </Link>
              <Link to="/admin-dashboard" className="hover:text-yellow-200 transition duration-200">
                Dashboard
              </Link>
              <Link to="/attendance" className="hover:text-yellow-200 transition duration-200">
                Attendance
              </Link>
            </>
          )}
        </div>

        {/* RIGHT — Logout Button */}
        <div className="flex items-center">
          {token && (
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded transition duration-200"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default WelcomeMenu;
