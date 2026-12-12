
import { Link, useNavigate } from 'react-router-dom';
import { Ticket, LayoutDashboard, CalendarDays, ClipboardList, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Ticket className="text-blue-600" size={28} />
          <span className="text-xl font-bold text-gray-800">
            EventBook
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-gray-600 hover:text-blue-600"
          >
            Events
          </Link>

          {user?.role === 'admin' ? (
            <>
              <Link
                to="/admin"
                className="flex items-center gap-1 text-gray-600 hover:text-blue-600"
              >
                <LayoutDashboard size={17} />
                Dashboard
              </Link>

              <Link
                to="/admin/events"
                className="flex items-center gap-1 text-gray-600 hover:text-blue-600"
              >
                <CalendarDays size={17} />
                Events
              </Link>

              <Link
                to="/admin/bookings"
                className="flex items-center gap-1 text-gray-600 hover:text-blue-600"
              >
                <ClipboardList size={17} />
                Bookings
              </Link>
            </>
          ) : user ? (
            <Link
              to="/my-bookings"
              className="text-gray-600 hover:text-blue-600"
            >
              My Bookings
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-600 hover:text-blue-600"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600 hidden sm:block">
                {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-red-600 hover:text-red-700"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
