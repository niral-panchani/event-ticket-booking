
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

import { getEventByIdAPI } from '../../api/eventAPI';
import API from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await getEventByIdAPI(id);
        setEvent(response.data.event);
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Failed to fetch event'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleBooking = async () => {
    if (!user) {
      toast.error('Please login to book tickets');
      navigate('/login');
      return;
    }

    setBookingLoading(true);

    try {
      await API.post('/bookings', {
        eventId: id,
        quantity: Number(quantity)
      });

      toast.success('Tickets booked successfully!');
      navigate('/my-bookings');
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Booking failed'
      );
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return <p className="text-center py-10">Loading event details...</p>;
  }

  if (!event) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-bold">Event not found</h2>
        <Link to="/" className="text-indigo-600 underline mt-4 inline-block">
          Back to Events
        </Link>
      </div>
    );
  }

  const totalPrice = event.price * quantity;

  return (
    <div className="max-w-5xl mx-auto">
      <Link to="/" className="text-indigo-600 hover:underline">
        ← Back to Events
      </Link>

      <div className="bg-white rounded-xl shadow-md overflow-hidden mt-5">
        {event.image ? (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-80 object-cover"
          />
        ) : (
          <div className="w-full h-64 bg-indigo-100 flex items-center justify-center text-indigo-600">
            No Image Available
          </div>
        )}

        <div className="p-6 md:p-8">
          <span className="text-indigo-600 font-semibold">
            {event.category}
          </span>

          <h1 className="text-3xl font-bold text-gray-800 mt-2">
            {event.title}
          </h1>

          <p className="text-gray-600 mt-4 leading-relaxed">
            {event.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-500 text-sm">Location</p>
              <p className="font-semibold text-gray-800 mt-1">
                {event.location}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-500 text-sm">Event Date</p>
              <p className="font-semibold text-gray-800 mt-1">
                {new Date(event.date).toLocaleString('en-IN')}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-500 text-sm">Ticket Price</p>
              <p className="font-semibold text-gray-800 mt-1">
                ₹{event.price}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-500 text-sm">Available Tickets</p>
              <p className="font-semibold text-gray-800 mt-1">
                {event.availableTickets}
              </p>
            </div>
          </div>

          <div className="border-t mt-8 pt-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Book Your Tickets
            </h2>

            {event.availableTickets > 0 ? (
              <>
                <label className="block text-gray-700 mb-2">
                  Select Quantity
                </label>

                <input
                  type="number"
                  min="1"
                  max={event.availableTickets}
                  value={quantity}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (value === '') {
                      setQuantity('');
                      return;
                    }

                    setQuantity(
                      Math.min(
                        event.availableTickets,
                        Math.max(1, Number(value))
                      )
                    );
                  }}
                  onBlur={() => {
                    if (!quantity || quantity < 1) {
                      setQuantity(1);
                    }
                  }}
                  className="w-full md:w-40 border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mt-6">
                  <p className="text-xl font-bold text-gray-800">
                    Total: ₹{totalPrice}
                  </p>

                  <button
                    onClick={handleBooking}
                    disabled={bookingLoading || !quantity}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                  >
                    {bookingLoading ? 'Booking...' : 'Book Tickets'}
                  </button>
                </div>
              </>
            ) : (
              <p className="text-red-600 font-semibold">
                Sorry, all tickets are sold out.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
