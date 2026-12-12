
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  CalendarDays,
  Ticket,
  Users,
  IndianRupee,
  PlusCircle,
  List,
  ClipboardList
} from 'lucide-react';

import { getAdminStatsAPI } from '../../api/adminAPI';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEvents: 0,
    totalBookings: 0,
    totalTicketsBooked: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getAdminStatsAPI();
        setStats(response.data);
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Failed to load dashboard'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Total Events',
      value: stats.totalEvents,
      icon: CalendarDays,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'Total Bookings',
      value: stats.totalBookings,
      icon: ClipboardList,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Tickets Booked',
      value: stats.totalTicketsBooked,
      icon: Ticket,
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  const managementLinks = [
    {
      title: 'Manage Events',
      description: 'View, edit, and delete existing events.',
      link: '/admin/events',
      icon: List
    },
    {
      title: 'Create Event',
      description: 'Add a new event to the platform.',
      link: '/admin/events/create',
      icon: PlusCircle
    },
    {
      title: 'Manage Bookings',
      description: 'View customer bookings and ticket details.',
      link: '/admin/bookings',
      icon: ClipboardList
    }
  ];

  if (loading) {
    return <p className="text-center mt-10">Loading dashboard...</p>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-gray-500 mt-2">
          Overview of your event booking platform.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white p-6 rounded-xl shadow-sm border"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm">{card.title}</p>
                  <h2 className="text-3xl font-bold text-gray-800 mt-2">
                    {card.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon size={25} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Management Links */}
      <h2 className="text-xl font-bold text-gray-800 mb-5">
        Quick Management
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {managementLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              to={item.link}
              className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md hover:border-blue-300 transition"
            >
              <Icon size={30} className="text-blue-600 mb-4" />

              <h3 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                {item.description}
              </p>

              <span className="inline-block text-blue-600 font-medium mt-4">
                Open →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default AdminDashboard;
