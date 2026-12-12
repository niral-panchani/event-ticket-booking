
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

import { getEventsAPI } from '../api/eventAPI';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);

      try {
        const response = await getEventsAPI({
          search,
          category
        });

        setEvents(response.data.events || []);
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Failed to fetch events'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [search, category]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div>
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Discover Amazing Events
        </h1>

        <p className="text-gray-600 mt-3">
          Find and book tickets for your favourite events.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search events by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Categories</option>
          <option value="Music">Music</option>
          <option value="Sports">Sports</option>
          <option value="Technology">Technology</option>
          <option value="Education">Education</option>
          <option value="Business">Business</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {loading ? (
        <p className="text-center text-gray-600 py-10">
          Loading events...
        </p>
      ) : events.length === 0 ? (
        <p className="text-center text-gray-600 py-10">
          No events found. Try another search.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event._id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              {event.image ? (
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-indigo-100 flex items-center justify-center text-indigo-600">
                  No Image Available
                </div>
              )}

              <div className="p-5">
                <span className="text-sm text-indigo-600 font-semibold">
                  {event.category}
                </span>

                <h2 className="text-xl font-bold text-gray-800 mt-2">
                  {event.title}
                </h2>

                <p className="text-gray-600 mt-2">
                  {event.location}
                </p>

                <p className="text-gray-600 mt-1">
                  {formatDate(event.date)}
                </p>

                <div className="flex justify-between items-center mt-5">
                  <span className="text-lg font-bold text-gray-800">
                    ₹{event.price}
                  </span>

                  <Link
                    to={`/events/${event._id}`}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
                  >
                    View Details
                  </Link>
                </div>

                <p className="text-sm text-gray-500 mt-3">
                  {event.availableTickets} tickets available
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
