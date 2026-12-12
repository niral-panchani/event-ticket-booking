
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import {
  getMyBookingsAPI,
  cancelBookingAPI
} from '../../api/bookingAPI';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = async () => {
    try {
      const response = await getMyBookingsAPI();
      setBookings(response.data.bookings || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to fetch bookings'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    );

    if (!confirmed) return;

    setCancellingId(bookingId);

    try {
      await cancelBookingAPI(bookingId);

      toast.success('Booking cancelled successfully!');

      await fetchBookings();
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to cancel booking'
      );
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return <p className="text-center py-10">Loading bookings...</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        My Bookings
      </h1>

      <p className="text-gray-600 mb-8">
        Manage your event ticket bookings.
      </p>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <h2 className="text-xl font-semibold text-gray-800">
            No bookings found
          </h2>

          <p className="text-gray-600 mt-2">
            You haven't booked any events yet.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <div className="flex flex-col md:flex-row gap-5">
                {booking.event?.image ? (
                  <img
                    src={booking.event.image}
                    alt={booking.event.title}
                    className="w-full md:w-48 h-40 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-full md:w-48 h-40 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                    No Image
                  </div>
                )}

                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800">
                    {booking.event?.title || 'Event unavailable'}
                  </h2>

                  <p className="text-gray-600 mt-2">
                    {booking.event?.location}
                  </p>

                  {booking.event?.date && (
                    <p className="text-gray-600 mt-1">
                      Event Date:{' '}
                      {new Date(booking.event.date).toLocaleString('en-IN')}
                    </p>
                  )}

                  <p className="text-gray-600 mt-2">
                    Tickets: {booking.quantity}
                  </p>

                  <p className="font-bold text-gray-800 mt-2">
                    Total: ₹{booking.totalPrice}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold w-fit ${
                        booking.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {booking.status.toUpperCase()}
                    </span>

                    {booking.status === 'confirmed' && (
                      <button
                        onClick={() => handleCancel(booking._id)}
                        disabled={cancellingId === booking._id}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 disabled:opacity-50"
                      >
                        {cancellingId === booking._id
                          ? 'Cancelling...'
                          : 'Cancel Booking'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
