
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getAllBookingsAPI } from '../../api/adminAPI';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await getAllBookingsAPI();
        setBookings(response.data.bookings || []);
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Failed to fetch bookings'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const formatDate = (date) => {
    if (!date) return 'N/A';

    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  if (loading) {
    return <p className="text-center mt-10">Loading bookings...</p>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Bookings
        </h1>
        <p className="text-gray-500 mt-2">
          View all ticket bookings made by users.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        {bookings.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-700">
              No bookings yet
            </h2>
            <p className="text-gray-500 mt-2">
              Bookings will appear here when users reserve tickets.
            </p>
          </div>
        ) : (
          <table className="w-full text-left min-w-[850px]">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Event</th>
                <th className="p-4">Event Date</th>
                <th className="p-4">Tickets</th>
                <th className="p-4">Total Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Booked On</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id} className="border-t">
                  <td className="p-4">
                    <p className="font-medium text-gray-800">
                      {booking.user?.name || 'Unknown'}
                    </p>
                    <p className="text-sm text-gray-500">
                      {booking.user?.email || 'N/A'}
                    </p>
                  </td>

                  <td className="p-4 font-medium text-gray-800">
                    {booking.event?.title || 'Event unavailable'}
                  </td>

                  <td className="p-4 text-gray-600">
                    {formatDate(booking.event?.date)}
                  </td>

                  <td className="p-4 text-gray-600">
                    {booking.quantity}
                  </td>

                  <td className="p-4 text-gray-600">
                    ₹{booking.totalPrice}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        booking.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  <td className="p-4 text-gray-600">
                    {formatDate(booking.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminBookings;
